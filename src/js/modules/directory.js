// The "All formats" directory on the home page: a card per transformer, each
// linking to its deep link (#id). Built from the same registry and msg.js as
// the picker, so it can never list a transformer that does not exist or miss
// a new one. Links are plain anchors; app.js turns a click into "load this
// transformer and bring the tool into view".
//
// Two filters narrow it and work together: the group buttons (#dirFilters) and
// the search box (#dirSearch), which matches the title, the id, the
// description and the group name, so "encoding" shows the whole group.

const ALL = "All";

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
    tag.textContent = category;
    const title = document.createElement("h3");
    title.textContent = entry.title;
    const description = document.createElement("p");
    description.textContent = entry.description || "";

    link.append(tag, title, description);
    item.appendChild(link);
    fragment.appendChild(item);

    const haystack = [entry.title, id, entry.description || "", category].join(" ").toLowerCase();
    return { item, category, haystack };
  });

  container.replaceChildren(fragment);
  // The cards arrive in a short cascade, once (site.css).
  container.classList.add("is-entering");

  let activeCategory = ALL;

  function applyFilter() {
    const needle = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let total = 0;

    cards.forEach(({ item, category, haystack }) => {
      const match =
        (activeCategory === ALL || category === activeCategory) &&
        (needle === "" || haystack.includes(needle));
      item.hidden = !match;
      if (match) total += 1;
    });

    if (needle === "" && activeCategory === ALL) {
      status.textContent = "";
    } else if (total === 0) {
      status.textContent = "No format matches. Try another word or pick All.";
    } else {
      status.textContent = `${total} ${total === 1 ? "format" : "formats"} found`;
    }
  }

  if (filters) {
    const buttons = [ALL, ...categories].map((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pill";
      button.textContent = category;
      button.setAttribute("aria-pressed", String(category === activeCategory));
      button.addEventListener("click", () => {
        activeCategory = category;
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
    applyFilter();
  });
}

export { createDirectory };
