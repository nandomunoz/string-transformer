// The languages of the site. Each language is a page of its own (/ for
// English, /es/ and /ar/), written by scripts/build-seo-pages.mjs; the text
// that JavaScript paints (the picker, the format cards, counters, toasts) comes
// from here, in the language the page declares in <html lang>.
//
// Nothing here chooses a language for the reader: they pick it with LUZ's
// <luz-lang-switch>, which is a list of links to the same page in each one.
import msg from "./data/msg.js";
import faq from "./data/faq.js";
import en from "./data/i18n/en.js";
import es from "./data/i18n/es.js";
import ar from "./data/i18n/ar.js";

// In the order the language switch lists them, the same on every page.
export const LANGUAGES = { en, es, ar };
export const DEFAULT_LANG = "en";

const fill = (text, vars) =>
  text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match));

/**
 * Everything a page needs in one language.
 * @param {string} code "en", "es" or "ar"; anything else is English
 */
export function createI18n(code) {
  const dict = Object.hasOwn(LANGUAGES, code) ? LANGUAGES[code] : en;

  /** A string by key, with its {placeholders} filled. Falls back to English. */
  const t = (key, vars = {}) => fill(dict.strings[key] ?? en.strings[key] ?? key, vars);
  /** The ".one" or ".other" form of a key, for a count. */
  const tn = (key, n, vars = {}) => t(`${key}.${n === 1 ? "one" : "other"}`, { n, ...vars });
  /** The name of a group. msg.js keeps the English one as the key to group by. */
  const category = (name) => dict.categories?.[name] ?? name;

  // msg.js in this language: same ids, same shape, same English `category`.
  const localMsg = {};
  Object.entries(msg).forEach(([id, entry]) => {
    const translated = dict.transformers?.[id];
    localMsg[id] = !translated
      ? entry
      : {
          ...entry,
          title: translated[0],
          description: translated[1],
          inputLabel: dict.inputLabels?.[entry.inputLabel] ?? entry.inputLabel,
          outputLabel: `${t("out")}: ${translated[0]}`,
          ...(entry.format ? { format: dict.formats?.[id] ?? entry.format } : {}),
        };
  });

  const localFaq = faq.map((item) => {
    const translated = dict.faq?.[item.id];
    return translated ? { id: item.id, q: translated[0], a: translated[1] } : item;
  });

  /** What detect.js guessed, named in this language ("Morse code"). */
  const detectLabel = (guess) => dict.detect?.[guess.id] ?? guess.label;

  return {
    lang: dict.lang,
    dir: dict.dir,
    name: dict.name,
    t,
    tn,
    category,
    msg: localMsg,
    faq: localFaq,
    detectLabel,
  };
}

// The page's own language (English under Node, where there is no page).
export const i18n = createI18n(
  typeof document === "undefined" ? DEFAULT_LANG : document.documentElement.lang
);
