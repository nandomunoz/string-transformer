import { strTo, transformers } from "../core.js";
import { i18n } from "../i18n.js";
import { findOppositeId } from "../data/opposites.js";
import { copyValue, resetInput, debounce } from "../modules/utils.js";
import { createCommandMenu } from "../modules/commandMenu.js";
import { createDirectory } from "../modules/directory.js";
import { detectFormat } from "../modules/detect.js";
import { getExample } from "../modules/sample.js";
import { fileProblem, looksBinary, formatSize, downloadName } from "../modules/file.js";

// Titles, labels and messages in the page's language (src/js/i18n.js).
const { t, tn, msg } = i18n;

const form = document.querySelector("#formApp");
const inputLabel = form?.querySelector("label[for=input]");
const inputTextarea = form?.querySelector("#input");
const outputLabel = form?.querySelector("label[for=output]");
const outputTextarea = form?.querySelector("#output");
const copyOutputBtn = form?.querySelector("#copyOutputBtn");
const resetInputBtn = form?.querySelector("#resetInputBtn");
const swapBtn = form?.querySelector("#swapBtn");
const formatAlert = form?.querySelector("#formatAlert");
const formatSuggestion = form?.querySelector("#formatSuggestion");
const actionsBar = form?.querySelector(".st-actions");
const inputCount = form?.querySelector("#inputCount");
const outputCount = form?.querySelector("#outputCount");
const menuContainer = document.querySelector("#stMenu");
const openFileBtn = form?.querySelector("#openFileBtn");
const fileInput = form?.querySelector("#fileInput");
const fileInfo = form?.querySelector("#fileInfo");
const fileRemoveBtn = form?.querySelector("#fileRemoveBtn");
const fileAlert = form?.querySelector("#fileAlert");
const downloadBtn = form?.querySelector("#downloadBtn");

const transformerStatus = {
  set: (value = null) => (window.transformerId = value),
  get: () => window.transformerId,
};

// A malformed escape (e.g. "#%E0%A4%A") makes decodeURIComponent throw a
// URIError; treat it as no id instead of letting it break the app.
const decodeHashId = (hash) => {
  try {
    return decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    return null;
  }
};

// Own keys only: inherited names such as "constructor" are not transformers.
const isTransformerId = (id) => id != null && Object.hasOwn(transformers, id);

const idFromHash = () => {
  const id = decodeHashId(window.location.hash);
  return isTransformerId(id) ? id : null;
};

const setHash = (id) => {
  if (window.location.hash === `#${id}`) return;
  history.replaceState(null, "", `#${id}`);
};

// Transformers are async (hashes await crypto.subtle), so a fast one started
// later can resolve before a slow one started earlier and the stale result
// would win. Every run takes a ticket; only the newest one may paint.
let runToken = 0;

const executeConverter = async ({ mode, str, transformers, outputTextarea }) => {
  const token = (runToken += 1);
  const result = await strTo({ mode, str, transformers });
  if (token !== runToken) return result;

  outputTextarea.value = result.ok ? result.value : "";
  // The transformer throws its message in English; show the page's language.
  updateFormatAlert(result.error ? msg[mode]?.format || result.error : result.error);
  updateCharCounts();
  return result;
};

const updateFormatAlert = (error) => {
  if (!formatAlert) return;
  formatAlert.textContent = error || "";
  formatAlert.hidden = !error;
};

const updateCharCounts = () => {
  if (inputCount && inputTextarea) {
    inputCount.textContent = tn("chars", inputTextarea.value.length);
  }
  if (outputCount && outputTextarea) {
    outputCount.textContent = tn("chars", outputTextarea.value.length);
  }
  // Nothing to save until there is a result.
  if (downloadBtn && outputTextarea) downloadBtn.hidden = !outputTextarea.value;
};

const updateSwapButton = (transformerId) => {
  if (!swapBtn) return;
  const oppositeId = findOppositeId(transformerId);
  // It keeps its place between the two fields; with no way back it is disabled.
  swapBtn.disabled = !oppositeId;
  swapBtn.dataset.oppositeId = oppositeId || "";
  if (oppositeId) {
    const oppositeTitle = (msg[oppositeId] || {}).title || oppositeId;
    swapBtn.title = t("swap.title", { title: oppositeTitle });
  } else {
    swapBtn.removeAttribute("title");
  }
};

const updateFormatSuggestion = (inputValue, transformerId) => {
  if (!formatSuggestion) return;
  const guess = detectFormat(inputValue);
  if (!guess || guess.id === transformerId) {
    formatSuggestion.hidden = true;
    formatSuggestion.textContent = "";
    return;
  }
  formatSuggestion.hidden = false;
  formatSuggestion.textContent = "";
  const text = document.createElement("span");
  text.textContent = t("detect.looks", { label: i18n.detectLabel(guess) });
  const switchBtn = document.createElement("button");
  switchBtn.type = "button";
  switchBtn.className = "outline";
  switchBtn.textContent = t("detect.switch", { title: msg[guess.id].title });
  switchBtn.addEventListener("click", () => selectTransformer(guess.id));
  formatSuggestion.append(text, switchBtn);
};

// The two fields show an example of the chosen transformer while they are
// empty: an input it accepts and what it gives back.
const updatePlaceholders = async (transformerId) => {
  const { sample, output } = await getExample(transformerId);
  // Another transformer may have been chosen while this one was computed.
  if (transformerStatus.get() !== transformerId) return;
  inputTextarea.placeholder = t("tool.input.eg", { example: sample });
  outputTextarea.placeholder = output || t("tool.output.ph");
};

const updateFormMessage = ({ transformerId, inputLabel, outputLabel }) => {
  const entry = msg[transformerId] || msg.defaultConverter;
  inputLabel.textContent = entry.inputLabel;
  outputLabel.textContent = entry.outputLabel;
};

const updateForm = async ({ inputValue }) => {
  const transformerId = transformerStatus.get();
  if (
    !transformerId ||
    !form ||
    !inputTextarea ||
    !outputTextarea ||
    !inputLabel ||
    !outputLabel
  )
    return;

  updateFormMessage({ transformerId, inputLabel, outputLabel });
  updateSwapButton(transformerId);
  updateFormatSuggestion(inputValue, transformerId);
  if (inputTextarea.dataset.exampleOf !== transformerId) {
    inputTextarea.dataset.exampleOf = transformerId;
    updatePlaceholders(transformerId);
  }

  await executeConverter({
    mode: transformerId,
    str: inputValue,
    transformers,
    outputTextarea,
  });
};

const selectTransformer = (id) => {
  transformerStatus.set(id);
  menu?.setActive(id);
  setHash(id);
  updateForm({ inputValue: inputTextarea?.value ?? "" });
};

const swapDirection = () => {
  const oppositeId = swapBtn?.dataset.oppositeId;
  if (!oppositeId || !inputTextarea || !outputTextarea) return;
  inputTextarea.value = outputTextarea.value;
  selectTransformer(oppositeId);
};

// --- Files: open a text file as the input, save the result as one -----------

let openedFileName = null;

const showFile = (file) => {
  openedFileName = file ? file.name : null;
  if (!fileInfo) return;
  fileInfo.hidden = !file;
  fileInfo.querySelector(".st-file-name").textContent = file
    ? `${file.name} · ${formatSize(file.size)}`
    : "";
};

const showFileAlert = (key) => {
  if (!fileAlert) return;
  fileAlert.textContent = key ? t(key) : "";
  fileAlert.hidden = !key;
};

// The file never leaves the browser: it is read here and put in the field.
const openFile = async (file) => {
  if (!file || !inputTextarea) return;
  showFileAlert(null);
  if (fileProblem(file) === "tooBig") return showFileAlert("file.tooBig");
  const text = await file.text();
  if (looksBinary(text)) return showFileAlert("file.notText");
  inputTextarea.value = text;
  showFile(file);
  updateForm({ inputValue: text });
};

const downloadResult = () => {
  if (!outputTextarea?.value) return;
  const url = URL.createObjectURL(new Blob([outputTextarea.value], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = downloadName(openedFileName, transformerStatus.get());
  link.click();
  URL.revokeObjectURL(url);
};

const initFiles = () => {
  if (!fileInput || !inputTextarea) return;
  const panel = inputTextarea.closest(".st-panel");
  const field = inputTextarea.closest(".st-field");
  if (field) field.dataset.drop = t("file.drop");

  openFileBtn?.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    openFile(fileInput.files?.[0]);
    // The same file can be chosen again after it is removed.
    fileInput.value = "";
  });
  fileRemoveBtn?.addEventListener("click", () => {
    showFile(null);
    inputTextarea.value = "";
    inputTextarea.dispatchEvent(new Event("input"));
    inputTextarea.focus();
  });
  downloadBtn?.addEventListener("click", downloadResult);

  // Dropping a file on the input opens it. Dragged text is left to the browser.
  const hasFile = (event) => [...(event.dataTransfer?.types || [])].includes("Files");
  panel?.addEventListener("dragover", (event) => {
    if (!hasFile(event)) return;
    event.preventDefault();
    panel.classList.add("is-dragover");
  });
  panel?.addEventListener("dragleave", (event) => {
    if (!panel.contains(event.relatedTarget)) panel.classList.remove("is-dragover");
  });
  panel?.addEventListener("drop", (event) => {
    if (!hasFile(event)) return;
    event.preventDefault();
    panel.classList.remove("is-dragover");
    openFile(event.dataTransfer.files[0]);
  });

  // Emptying the field (Clear, or by hand) lets go of the file too.
  inputTextarea.addEventListener("input", () => {
    if (inputTextarea.value) return;
    showFile(null);
    showFileAlert(null);
  });
};

// On phones the action bar is pinned to the bottom of the screen (thumb zone).
// The SEO landing pages put a long article above the tool, so pin it only while
// the tool is actually on screen instead of floating it over the prose.
const initPinnedActions = () => {
  if (!actionsBar || !form) return;
  if (typeof IntersectionObserver !== "function") {
    // No observer: pinning it always is the safe fallback, since the home page
    // (where the form fills the viewport) is the common case.
    actionsBar.classList.add("is-pinned");
    return;
  }
  const observer = new IntersectionObserver(
    ([entry]) => actionsBar.classList.toggle("is-pinned", entry.isIntersecting),
    // rootMargin only accepts px or %: rem throws a SyntaxError and takes the
    // rest of app() down with it.
    { rootMargin: "0px 0px -48px 0px" }
  );
  observer.observe(form);
};

const initEvents = () => {
  const submitForm = (event) => {
    event.preventDefault();
    updateForm({ inputValue: inputTextarea?.value ?? "" });
  };

  const debouncedUpdate = debounce((value) => updateForm({ inputValue: value }), 150);

  copyValue({ btn: copyOutputBtn, outputCopy: outputTextarea });
  resetInput({ btn: resetInputBtn, inputReset: inputTextarea, outputReset: outputTextarea });

  swapBtn?.addEventListener("click", swapDirection);
  form?.addEventListener("submit", submitForm);
  inputTextarea?.addEventListener("input", (event) => debouncedUpdate(event.target.value));
};

let menu;

function app() {
  menu = createCommandMenu({
    container: menuContainer,
    transformers,
    msg,
    onSelect: (id) => selectTransformer(id),
  });

  createDirectory({
    container: document.querySelector("#directory"),
    transformers,
    msg,
  });

  const initialId = idFromHash() || Object.keys(transformers)[0];
  transformerStatus.set(initialId);
  menu?.setActive(initialId);
  updateForm({ inputValue: inputTextarea?.value ?? "" });
  initEvents();
  initFiles();
  initPinnedActions();

  // A link to a transformer (#id) loads it and brings the tool into view. This
  // is done on click, not on hashchange, because clicking the link of the
  // transformer that is already loaded changes no hash and fires no event.
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    if (!link) return;
    const id = decodeHashId(link.hash);
    if (!isTransformerId(id)) return;
    event.preventDefault();
    selectTransformer(id);
    form?.scrollIntoView({ block: "center" });
    inputTextarea?.focus({ preventScroll: true });
  });

  window.addEventListener("hashchange", () => {
    const id = idFromHash();
    if (id && id !== transformerStatus.get()) selectTransformer(id);
  });
}

export default app;
