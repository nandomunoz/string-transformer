// Putting a language into the hand-written markup of index.html, at build
// time. index.html is written in English and marks what is text:
//
//   <h1 data-i18n="hero.title">Convert your text…</h1>
//   <input data-i18n-attr="placeholder:tool.input.ph" placeholder="Type…" />
//
// applyI18n() swaps the content of the first and the attributes of the second
// for the strings of a language (src/js/data/i18n/). The keys stay in the
// output; nothing reads them at run time. Pure functions, no dependencies:
// site.test.js uses them too, to check that index.html and en.js say the same.

// An element with data-i18n never holds another element of its own tag, so
// the first closing tag after it is its own.
const CONTENT = /<([a-z][a-z0-9]*)\b([^>]*?)\sdata-i18n="([^"]+)"([^>]*)>([\s\S]*?)<\/\1>/g;
const ATTRS = /<[a-z][^>]*?\sdata-i18n-attr="([^"]+)"[^>]*>/g;

const pairs = (spec) => spec.split(";").map((pair) => pair.trim().split(":"));

/**
 * @param {string} html markup from index.html
 * @param {(key: string, vars?: object) => string} t the language's strings
 * @param {object} vars values for the {placeholders}, e.g. { n: 58, g: 8 }
 */
export function applyI18n(html, t, vars = {}) {
  return html
    .replace(ATTRS, (tag, spec) =>
      pairs(spec).reduce((result, [name, key]) => {
        const attribute = new RegExp(`(\\s${name}=")[^"]*(")`);
        if (!attribute.test(result)) throw new Error(`data-i18n-attr names ${name}, missing in ${tag}`);
        return result.replace(attribute, (match, open, close) => open + t(key, vars) + close);
      }, tag)
    )
    .replace(
      CONTENT,
      (match, tag, before, key, after) =>
        `<${tag}${before} data-i18n="${key}"${after}>${t(key, vars)}</${tag}>`
    );
}

/** Every marked text of the markup: [{ key, text }], attributes included. */
export function readI18n(html) {
  const found = [...html.matchAll(CONTENT)].map((match) => ({ key: match[3], text: match[5] }));
  for (const [tag, spec] of html.matchAll(ATTRS)) {
    pairs(spec).forEach(([name, key]) => {
      const value = tag.match(new RegExp(`\\s${name}="([^"]*)"`));
      found.push({ key, text: value ? value[1] : null });
    });
  }
  return found;
}

const GLOBE =
  '<svg class="luz-lang-switch__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5s1.2-6.1 3.5-8.5Z"/></svg>';

/**
 * LUZ's <luz-lang-switch>: a button that opens a native popover with one link
 * per language, each to this same page in that language. No script.
 * @param {object} options
 * @param {string} options.current code of the page's language
 * @param {(key: string) => string} options.t the page's strings
 * @param {{ code: string, name: string, dir: string, href: string }[]} options.languages
 */
export function renderLangSwitch({ current, t, languages }) {
  const name = languages.find((language) => language.code === current).name;
  const links = languages
    .map(
      ({ code, name: label, dir, href }) =>
        `      <li><a class="luz-lang-switch__link" href="${href}" hreflang="${code}" lang="${code}" dir="${dir}"${
          code === current ? ' aria-current="page"' : ""
        }>${label}</a></li>`
    )
    .join("\n");
  return `<luz-lang-switch>
  <button class="luz-lang-switch__button" type="button" popovertarget="langMenu">${GLOBE}<span class="sr-only">${t("lang.prefix")}</span><span class="luz-lang-switch__name">${name}</span><span class="luz-lang-switch__code" aria-hidden="true">${current.toUpperCase()}</span></button>
  <nav class="luz-lang-switch__menu" id="langMenu" popover aria-labelledby="langTitle">
    <p class="luz-lang-switch__title" id="langTitle">${t("lang.label")}</p>
    <ul class="luz-lang-switch__list">
${links}
    </ul>
  </nav>
</luz-lang-switch>`;
}
