// The "All formats" directory on the home page: a card per transformer, each
// linking to its deep link (#id). Built from the same registry and msg.js as
// the picker, so it can never list a transformer that does not exist or miss
// a new one. Links are plain anchors; app.js turns a click into "load this
// transformer and bring the tool into view".
//
// Two filters narrow it and work together: the group buttons (#dirFilters) and
// the search box (#dirSearch), which matches the title, the id, the
// description and the group name, so "encoding" shows the whole group.

import { i18n } from "../i18n.js";

// The filter that shows every group. Groups are keyed by their English name
// (msg.js); only what is painted is translated.
const ALL = "All";
// How many cards show at first, and how many more each "Show more" adds.
const PAGE_SIZE = 12;

function createDirectory({ container, transformers, msg }) {
  if (!container) return;

  const searchInput = document.querySelector("#dirSearch");
  const filters = document.querySelector("#dirFilters");
  const status = document.querySelector("#dirStatus") ?? { textContent: "" };

  const categories = [];
  const fragment = document.createDocumentFragment();
  // One record per card, so filtering never has to query the DOM again.
  const cards = Object.keys(transformers).map((id) => {
    const entry = msg[id] || msg.defaultConverter;
    const category = entry.category || "Other";
    if (!categories.includes(category)) categories.push(category);

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "tool-card";
    link.href = `#${encodeURIComponent(id)}`;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = i18n.category(category);
    const title = document.createElement("h3");
    title.textContent = entry.title;
    const description = document.createElement("p");
    description.textContent = entry.description || "";

    link.append(tag, title, description);
    item.appendChild(link);
    fragment.appendChild(item);

    const haystack = [entry.title, id, entry.description || "", category, i18n.category(category)]
      .join(" ")
      .toLowerCase();
    return { item, category, haystack };
  });

  container.replaceChildren(fragment);
  // The cards arrive in a short cascade, once (site.css).
  container.classList.add("is-entering");

  let activeCategory = ALL;
  // How many of the matching cards are on show; a new filter starts over.
  let limit = PAGE_SIZE;

  // "Show more": only there while some matching cards are still folded away.
  const more = document.createElement("button");
  more.type = "button";
  more.className = "btn btn--ghost tools-more";
  more.textContent = i18n.t("dir.more");
  more.hidden = true;
  container.after(more);

  function applyFilter() {
    const needle = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let total = 0;

    cards.forEach(({ item, category, haystack }) => {
      const match =
        (activeCategory === ALL || category === activeCategory) &&
        (needle === "" || haystack.includes(needle));
      if (match) total += 1;
      item.hidden = !match || total > limit;
    });

    more.hidden = total <= limit;

    if (needle === "" && activeCategory === ALL) {
      status.textContent = "";
    } else if (total === 0) {
      status.textContent = i18n.t("dir.none");
    } else {
      status.textContent = i18n.tn("dir.found", total);
    }
  }

  if (filters) {
    const buttons = [ALL, ...categories].map((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pill";
      button.textContent = category === ALL ? i18n.t("dir.all") : i18n.category(category);
      button.setAttribute("aria-pressed", String(category === activeCategory));
      button.addEventListener("click", () => {
        activeCategory = category;
        limit = PAGE_SIZE;
        buttons.forEach((other) =>
          other.setAttribute("aria-pressed", String(other === button))
        );
        container.classList.remove("is-entering");
        applyFilter();
      });
      return button;
    });
    filters.replaceChildren(...buttons);
  }

  searchInput?.addEventListener("input", () => {
    container.classList.remove("is-entering");
    limit = PAGE_SIZE;
    applyFilter();
  });

  more.addEventListener("click", () => {
    const firstNew = cards.filter(({ item }) => !item.hidden).length;
    limit += PAGE_SIZE;
    container.classList.remove("is-entering");
    applyFilter();
    // Keyboard and screen-reader users land on the first card that appeared.
    cards.filter(({ item }) => !item.hidden)[firstNew]?.item.querySelector("a")?.focus();
  });

  applyFilter();
}

export { createDirectory };
