// The help page (help/index.html): a search box over the questions. The page
// is complete without this script (every answer is in the HTML, in a native
// <details>); this only narrows the list as you type. It ignores case and
// accents, and every word you type has to appear in the question or its answer.

import { i18n } from "../i18n.js";

const normalise = (text) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export function initHelp() {
  const input = document.querySelector("#helpSearch");
  const list = document.querySelector("#helpList");
  if (!input || !list) return;

  const status = document.querySelector("#helpStatus") ?? { textContent: "" };
  const empty = document.querySelector("#helpEmpty");
  const items = [...list.querySelectorAll(".luz-faq__item")].map((element) => ({
    element,
    text: normalise(element.textContent),
  }));

  // A link to an answer (help/#faq-offline) arrives with it open.
  const openFromHash = () => {
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const details = target?.closest("details");
    if (details) details.open = true;
  };
  openFromHash();
  window.addEventListener("hashchange", openFromHash);

  input.addEventListener("input", () => {
    const words = normalise(input.value).split(/\s+/).filter(Boolean);
    let total = 0;

    items.forEach(({ element, text }) => {
      const match = words.every((word) => text.includes(word));
      element.hidden = !match;
      if (match) total += 1;
    });

    list.hidden = total === 0;
    if (empty) empty.hidden = total !== 0;
    status.textContent =
      words.length === 0 || total === 0
        ? ""
        : i18n.tn("help.found", total);
  });
}
