// Guards for the hand-written parts of index.html: the counters and the menu
// and footer links are typed by hand, so these tests keep them in step with
// the transformer registry.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";

import { transformers } from "./src/js/core.js";
import msg from "./src/js/data/msg.js";
import faq from "./src/js/data/faq.js";
import { LANGUAGES, DEFAULT_LANG, createI18n } from "./src/js/i18n.js";
import { readI18n, renderLangSwitch } from "./scripts/localise.mjs";

const html = await readFile(new URL("./index.html", import.meta.url), "utf8");
const ids = Object.keys(transformers);
const groups = new Set(ids.map((id) => msg[id].category));

test("the counters match the registry", () => {
  const counter = html.match(
    /<p class="counter"[^>]*><strong>(\d+)<\/strong> transformers in <strong>(\d+)<\/strong> groups/
  );
  assert.ok(counter, "counter line not found");
  assert.equal(Number(counter[1]), ids.length);
  assert.equal(Number(counter[2]), groups.size);
});

test("the home links only to its own sections, to the help page and to itself in each language", () => {
  const body = html.slice(html.indexOf("<body>"));
  const internal = [...body.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)]
    .map((m) => m[1])
    .filter((href) => !/^[a-z][a-z0-9+.-]*:/i.test(href));
  assert.ok(internal.length > 0);
  internal.forEach((href) =>
    assert.match(href, /^(#|help\/$|\.\/$|(es|ar)\/$)/, `link to another page: ${href}`)
  );
});

test("every in-page link is a section of the page or a real transformer id", () => {
  const sectionIds = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const linked = [...html.matchAll(/<a\b[^>]*\shref="#([^"]+)"/g)].map((m) => m[1]);
  assert.ok(linked.length > 0);
  linked.forEach((anchor) =>
    assert.ok(
      sectionIds.has(anchor) || transformers[anchor],
      `#${anchor} is neither a section nor a transformer`
    )
  );
});

test("the directory section exists and counts the same transformers", () => {
  assert.match(html, /id="directory"/);
  assert.match(html, /<label[^>]*for="dirSearch"/);
  assert.match(html, /id="dirSearch"/);
  assert.match(html, /id="dirFilters"/);
  assert.match(html, new RegExp(`All <em>${ids.length} formats</em>`));
  assert.match(html, new RegExp(`All ${ids.length} \u2192`));
});

test("one theme, three modes: the page names the granate theme and one button switches the mode", () => {
  assert.match(html, /<html lang="en" dir="ltr" data-theme="granate" data-langs="[^"]+">/);
  assert.match(html, /id="themeToggleBtn"/);
  for (const icon of ["icon-sun", "icon-moon", "icon-contrast"]) {
    assert.match(html, new RegExp(`<svg class="${icon}"`), `${icon} missing from the mode button`);
  }
  assert.doesNotMatch(html, /id="contrastToggleBtn"/);
});

test("the phone's bottom bar travels with the footer to every generated page", () => {
  const footer = html.slice(html.indexOf("<!-- st:footer -->"), html.indexOf("<!-- /st:footer -->"));
  assert.match(footer, /<nav class="tabbar"/);
});

test("help is a page of its own: the home links to it and keeps no FAQ", () => {
  assert.match(html, /<a href="help\/"[^>]*>Help<\/a>/);
  assert.doesNotMatch(html, /luz-faq/);
  assert.doesNotMatch(html, /"FAQPage"/);
});

test("the questions of the help page are well formed and their ids unique", () => {
  assert.ok(faq.length > 0);
  faq.forEach((item) => {
    assert.match(item.id, /^[a-z0-9-]+$/, `bad id: ${item.id}`);
    assert.ok(item.q.trim().endsWith("?"), `not a question: ${item.q}`);
    assert.ok(item.a.trim().length > 0, `no answer: ${item.id}`);
    assert.doesNotMatch(item.q + item.a, /[<>]/, `markup in the text of ${item.id}`);
  });
  assert.equal(new Set(faq.map((item) => item.id)).size, faq.length);
});

test("LUZ is the only design system: no Pico left in the app", async () => {
  const files = ["index.html", "sw.js", "style.css", "scripts/build-seo-pages.mjs"];
  for (const dir of ["src/css", "src/js/modules", "src/js/app"]) {
    for (const name of await readdir(new URL(`./${dir}/`, import.meta.url))) {
      if (/\.(css|js)$/.test(name)) files.push(`${dir}/${name}`);
    }
  }
  for (const file of files) {
    const text = await readFile(new URL(`./${file}`, import.meta.url), "utf8");
    assert.doesNotMatch(text, /pico/i, `${file} still mentions Pico`);
  }
});

// --- Languages ---------------------------------------------------------------

const codes = Object.keys(LANGUAGES);
const english = LANGUAGES[DEFAULT_LANG];
const translated = codes.filter((code) => code !== DEFAULT_LANG);
const placeholders = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

test("index.html is written in English: every marked text says what en.js says", () => {
  const { t } = createI18n(DEFAULT_LANG);
  const vars = { n: ids.length, g: groups.size };
  const squash = (text) => text.replace(/\s+/g, " ").trim();
  const marked = readI18n(html);
  assert.ok(marked.length > 40, "index.html lost its data-i18n marks");
  marked.forEach(({ key, text }) => {
    assert.ok(Object.hasOwn(english.strings, key), `index.html marks "${key}", which en.js does not have`);
    assert.equal(squash(text ?? ""), squash(t(key, vars)), `"${key}" differs between index.html and en.js`);
  });
});

test("every language has the same strings, with the same placeholders", () => {
  const keys = Object.keys(english.strings).sort();
  translated.forEach((code) => {
    const { strings } = LANGUAGES[code];
    assert.deepEqual(Object.keys(strings).sort(), keys, `${code}.js and en.js have different keys`);
    keys.forEach((key) => {
      assert.ok(strings[key].trim().length > 0, `${code}: "${key}" is empty`);
      // A translation may drop one (Arabic writes "one character" with no
      // digit) but never invent one the English text does not fill.
      const known = placeholders(english.strings[key]);
      placeholders(strings[key]).forEach((name) =>
        assert.ok(known.includes(name), `${code}: "${key}" uses {${name}}, which the English text does not have`)
      );
    });
  });
});

test("every language translates every transformer, group, label, error and question", () => {
  const inputLabels = new Set(ids.map((id) => msg[id].inputLabel));
  const withFormat = ids.filter((id) => msg[id].format);
  translated.forEach((code) => {
    const dict = LANGUAGES[code];
    assert.deepEqual(Object.keys(dict.transformers).sort(), [...ids].sort(), `${code}: transformers`);
    ids.forEach((id) => {
      const [title, description] = dict.transformers[id];
      assert.ok(title && description, `${code}: ${id} needs a title and a description`);
    });
    assert.deepEqual(Object.keys(dict.categories).sort(), [...groups].sort(), `${code}: groups`);
    assert.deepEqual(Object.keys(dict.inputLabels).sort(), [...inputLabels].sort(), `${code}: input labels`);
    assert.deepEqual(Object.keys(dict.formats).sort(), [...withFormat].sort(), `${code}: format errors`);
    assert.deepEqual(Object.keys(dict.faq).sort(), faq.map((item) => item.id).sort(), `${code}: help questions`);
    assert.match(dict.dir, /^(ltr|rtl)$/);
  });
});

test("a page's texts come in its language, and an unknown language is English", () => {
  const spanish = createI18n("es");
  assert.equal(spanish.msg.camelCase.category, msg.camelCase.category, "groups keep their English key");
  assert.notEqual(spanish.msg.lowerCase.title, msg.lowerCase.title);
  assert.equal(spanish.tn("chars", 1), "1 carácter");
  assert.equal(spanish.tn("chars", 3), "3 caracteres");
  assert.equal(createI18n("ar").dir, "rtl");
  assert.equal(createI18n("xx").lang, DEFAULT_LANG);
  assert.equal(createI18n("constructor").lang, DEFAULT_LANG);
});

test("the home page carries LUZ's language switch, with a link per language", () => {
  const block = html.slice(html.indexOf("<!-- st:lang -->"), html.indexOf("<!-- /st:lang -->"));
  const expected = renderLangSwitch({
    current: DEFAULT_LANG,
    t: createI18n(DEFAULT_LANG).t,
    languages: codes.map((code) => ({
      code,
      name: LANGUAGES[code].name,
      dir: LANGUAGES[code].dir,
      href: code === DEFAULT_LANG ? "./" : `${code}/`,
    })),
  });
  const squash = (text) => text.replace(/\s+/g, " ").trim();
  assert.equal(squash(block.replace("<!-- st:lang -->", "")), squash(expected));
  assert.match(
    html,
    new RegExp(`data-langs="${codes.map((code) => `${code}:${code === DEFAULT_LANG ? "\\./" : `${code}/`}`).join(" ")}"`)
  );
  codes.forEach((code) => assert.match(html, new RegExp(`<link rel="alternate" hreflang="${code}"`)));
});
