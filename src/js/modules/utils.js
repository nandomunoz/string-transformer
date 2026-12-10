import { i18n } from "../i18n.js";

const FEEDBACK_MS = 2000;

const copyValue = ({ btn, outputCopy }) => {
  if (!btn || !outputCopy) return;

  const originalLabel = btn.textContent;
  let feedbackTimeoutId;

  // A tick drawn in SVG before the word, for the moment the copy worked.
  const tick = () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "btn-tick");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "m5 12.5 4.5 4.5L19 7.5");
    svg.append(path);
    return svg;
  };

  const showFeedback = (label, ok) => {
    clearTimeout(feedbackTimeoutId);
    btn.replaceChildren(...(ok ? [tick()] : []), label);
    feedbackTimeoutId = setTimeout(() => {
      btn.textContent = originalLabel;
    }, FEEDBACK_MS);
  };

  const copyToClipboard = (event) => {
    event.preventDefault();
    const outputValue = outputCopy.value;
    if (!outputValue) return;

    navigator.clipboard
      .writeText(outputValue)
      .then(() => showFeedback(i18n.t("copy.done"), true))
      .catch((err) => {
        console.error("Error clipboard: ", err);
        showFeedback(i18n.t("copy.failed"), false);
      });
  };

  btn.addEventListener("click", copyToClipboard);
};

const resetInput = ({ btn, inputReset, outputReset }) => {
  if (!btn || !inputReset || !outputReset) return;

  const reset = (event) => {
    event.preventDefault();
    inputReset.value = "";
    outputReset.value = "";
    inputReset.dispatchEvent(new Event("input"));
    inputReset.focus();
  };

  btn.addEventListener("click", reset);
};

const debounce = (fn, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

export { copyValue, resetInput, debounce };
