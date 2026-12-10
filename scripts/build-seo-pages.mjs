#!/usr/bin/env node
// Generates every page of the site that is not hand-written, in each language:
//
//   /                  index.html, hand-written in English (not generated)
//   /es/  /ar/         the home page in Spanish and Arabic, made from index.html
//   <lang>/help/       the help page
//   <lang>/t/<slug>/   one crawlable landing page per transformer
//
// plus sitemap.xml and robots.txt. English lives at the site root; every other
// language under its own directory. Each language is a page of its own, with
// its own address, as LUZ's <luz-lang-switch> expects.
//
// Why landing pages: a single-page app with an in-JS menu has nothing for
// search engines to index per keyword ("camel case converter", "base64 decode
// online"...). This script produces real, unique HTML per transformer while
// reusing the exact same app shell/JS/CSS, so every page is also a working tool.
//
// Nothing of the app's markup is duplicated here: the form, the header, the
// footer and the head's bootstrap script are extracted from index.html between
// their <!-- st:... --> markers, and put into a language with applyI18n().
//
// Vanilla Node only, no dependencies, no bundler.
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { transformers, strTo } from "../src/js/core.js";
import msg from "../src/js/data/msg.js";
import { findOppositeId } from "../src/js/data/opposites.js";
import { base64UrlEncode } from "../src/js/modules/encoding.js";
import { escapeHtml2String } from "../src/js/modules/converters.js";
import { toWords } from "../src/js/modules/text.js";
import { LANGUAGES, DEFAULT_LANG, createI18n } from "../src/js/i18n.js";
import { applyI18n, renderLangSwitch } from "./localise.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.join(__dirname, "..");

// Relative paths (not a hardcoded absolute prefix) so the generated pages work
// under any subpath/domain and can be tested with a plain static server.
const BASE_URL = "https://nandomunoz.github.io/string-transformer/";
const DEFAULT_SAMPLE = "Hello World";
const LANG_CODES = Object.keys(LANGUAGES);

const esc = (str) => escapeHtml2String(String(str));

const idToSlug = (id) =>
  toWords(id)
    .join("-")
    .toLowerCase();

/** The directory of a language under the site root: "" for English, "es/". */
const langDir = (code) => (code === DEFAULT_LANG ? "" : `${code}/`);

/**
 * Where a page is and how it reaches the rest of the site.
 * @param {string} code language of the page
 * @param {string} pagePath its path inside the language: "", "help/", "t/camel-case/"
 */
function pageContext(code, pagePath) {
  const depth = pagePath.split("/").filter(Boolean).length;
  // To the home page of this language, and to the root of the site (assets).
  const toLangRoot = "../".repeat(depth);
  const toSiteRoot = toLangRoot + (code === DEFAULT_LANG ? "" : "../");
  const languages = LANG_CODES.map((other) => ({
    code: other,
    name: LANGUAGES[other].name,
    dir: LANGUAGES[other].dir,
    href: `${toSiteRoot}${langDir(other)}${pagePath}` || "./",
    url: `${BASE_URL}${langDir(other)}${pagePath}`,
  }));
  return { code, pagePath, toLangRoot, toSiteRoot, languages, url: `${BASE_URL}${langDir(code)}${pagePath}` };
}

/** <html>: language, direction, theme, and where this page is in each language
 *  (the bootstrap script in <head> reads data-langs to follow the browser's). */
const htmlTag = (ctx) =>
  `<html lang="${ctx.code}" dir="${LANGUAGES[ctx.code].dir}" data-theme="granate" data-langs="${ctx.languages
    .map((language) => `${language.code}:${language.href}`)
    .join(" ")}">`;

const alternateLinks = (ctx) =>
  [
    ...ctx.languages.map(
      (language) => `    <link rel="alternate" hreflang="${language.code}" href="${language.url}" />`
    ),
    `    <link rel="alternate" hreflang="x-default" href="${ctx.languages[0].url}" />`,
  ].join("\n");

async function getSample(id) {
  if (id === "jwtDecode") {
    const header = base64UrlEncode(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = base64UrlEncode(
      JSON.stringify({ sub: "1234567890", name: "Ada Lovelace" })
    );
    return `${header}.${payload}.signature`;
  }

  const oppositeId = findOppositeId(id);
  if (oppositeId && oppositeId !== id) {
    const directTry = await strTo({ mode: id, str: DEFAULT_SAMPLE, transformers });
    if (!directTry.ok) {
      const encoded = await strTo({ mode: oppositeId, str: DEFAULT_SAMPLE, transformers });
      if (encoded.ok) return encoded.value;
    }
  }
  return DEFAULT_SAMPLE;
}

function buildFaq({ id, entry, oppositeId, i18n }) {
  const { t } = i18n;
  const reversibility =
    oppositeId == null
      ? t("seo.a.oneWay")
      : oppositeId === id
      ? t("seo.a.self", { title: entry.title })
      : t("seo.a.opposite", { opposite: (i18n.msg[oppositeId] || {}).title || oppositeId });

  return [
    { q: t("seo.q.reversible", { title: entry.title.toLowerCase() }), a: reversibility },
    { q: t("seo.q.utf8"), a: t("seo.a.utf8") },
    { q: t("seo.q.private"), a: t("seo.a.private") },
  ];
}

// LUZ's <luz-faq>: one native <details> per question, each answer with its own
// id (a running number, or the question's own id on the help page).
function renderFaqHtml(faqs, indent) {
  const pad = " ".repeat(indent);
  const items = faqs
    .map(
      (faq, index) => `${pad}  <details class="luz-faq__item">
${pad}    <summary class="luz-faq__question">${esc(faq.q)}</summary>
${pad}    <div class="luz-faq__answer" id="faq-${faq.id ?? index + 1}">
${pad}      <p>${esc(faq.a)}</p>
${pad}    </div>
${pad}  </details>`
    )
    .join("\n");
  return `${pad}<luz-faq>
${items}
${pad}</luz-faq>`;
}

const faqJsonLd = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
});

function renderRelatedLinks({ id, entry, pagesById, i18n }) {
  const related = Object.values(pagesById)
    .filter((page) => msg[page.id].category === msg[id].category && page.id !== id)
    .slice(0, 6);
  if (related.length === 0) return "";
  const items = related
    .map(
      (page) =>
        `                <li><a href="../${page.slug}/">${esc(i18n.msg[page.id].title)}</a></li>`
    )
    .join("\n");
  return `            <div>
              <h2>${esc(i18n.t("seo.related"))}</h2>
              <ul class="st-seo-links">
${items}
              </ul>
            </div>`;
}

/**
 * Pulls a marked block out of index.html. The app shell (form, theme
 * bootstrap) lives in exactly one place — the real page — instead of being
 * copy-pasted here, which is how the two used to drift apart.
 * @param {string} html contents of index.html
 * @param {string} name marker name, e.g. "app" for <!-- st:app -->
 * @returns {string}
 */
function extractMarkedBlock(html, name) {
  const open = `<!-- st:${name} -->`;
  const close = `<!-- /st:${name} -->`;
  const start = html.indexOf(open);
  const end = html.indexOf(close);
  if (start === -1 || end === -1) {
    throw new Error(`index.html is missing the ${open} ... ${close} markers`);
  }
  return html.slice(start + open.length, end).trim();
}

/** Swaps what is between a pair of markers, keeping the markers. */
function replaceMarkedBlock(html, name, content) {
  const open = `<!-- st:${name} -->`;
  const close = `<!-- /st:${name} -->`;
  const start = html.indexOf(open);
  const end = html.indexOf(close);
  if (start === -1 || end === -1) throw new Error(`missing the ${open} ... ${close} markers`);
  return html.slice(0, start + open.length) + content + html.slice(end);
}

/** Re-indents an extracted block so the generated HTML stays readable. */
function indentBlock(block, spaces) {
  const pad = " ".repeat(spaces);
  return block
    .split("\n")
    .map((line) => (line.trim() === "" ? line : pad + line))
    .join("\n");
}

/**
 * The header and footer are written once, in index.html, with links relative
 * to the home page ("help/", "#features"). A generated page lives a level or
 * two deeper, so every relative link gets the page's way back to the home page
 * of its language put in front of it. Absolute URLs are left alone.
 * @param {string} html a block extracted from index.html
 * @param {string} prefix path from the page to its language's home, e.g. "../../"
 */
function rebaseLinks(html, prefix) {
  // Only <a> links: `<use href="#i-mark">` points at an icon on the same page.
  return html.replace(/(<a\b[^>]*?\shref=")([^"]*)"/g, (match, open, href) =>
    /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href) ? match : `${open}${prefix}${href}"`
  );
}

/**
 * The header or the footer of index.html, for one generated page: in its
 * language, with its links rebased and its own language switch.
 */
function chrome(block, { ctx, i18n, vars, current }) {
  let html = rebaseLinks(applyI18n(block, i18n.t, vars), ctx.toLangRoot);
  if (html.includes("<!-- st:lang -->")) {
    html = replaceMarkedBlock(
      html,
      "lang",
      `\n${indentBlock(renderLangSwitch({ current: ctx.code, t: i18n.t, languages: ctx.languages }), 6)}\n      `
    );
  }
  // The page's own link in the header and the bottom bar is marked as current.
  if (current) {
    html = html.replaceAll(`href="${ctx.toLangRoot}${current}"`, 'href="./" aria-current="page"');
  }
  return html;
}

/** <head> of a generated page, up to and including the bootstrap script. */
function renderHead({ ctx, shell, title, description }) {
  const root = ctx.toSiteRoot;
  return `<!DOCTYPE html>
${htmlTag(ctx)}
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="color-scheme" content="dark light" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${ctx.url}" />
${alternateLinks(ctx)}
    <meta name="theme-color" content="#3d0b17" media="(prefers-color-scheme: dark)" />
    <meta name="theme-color" content="#5b1022" media="(prefers-color-scheme: light)" />
    <link rel="icon" type="image/svg+xml" href="${root}favicon.svg" />
    <link rel="manifest" href="${root}manifest.json" />

    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${ctx.url}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />

    <link rel="stylesheet" href="${root}src/css/vendor/luz/luz-tokens.css" />
    <link rel="stylesheet" href="${root}src/css/vendor/luz/lang-switch.css" />
    <link rel="stylesheet" href="${root}src/css/vendor/luz/faq.css" />
    <link rel="stylesheet" href="${root}style.css" />
${indentBlock(shell.bootstrap, 4)}`;
}

function renderTransformerPage({ id, slug, sample, output, pagesById, shell, i18n, vars }) {
  const { t } = i18n;
  const ctx = pageContext(i18n.lang, `t/${slug}/`);
  const entry = i18n.msg[id];
  const faqs = buildFaq({ id, entry, oppositeId: findOppositeId(id), i18n });
  const pageTitle = t("seo.title", { title: entry.title });
  const metaDescription = t("seo.metaDescription", { description: entry.description });
  const jsonLd = JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "SoftwareApplication",
          name: `${entry.title} — String Transformer`,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          url: ctx.url,
          inLanguage: ctx.code,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          description: entry.description,
        },
        faqJsonLd(faqs),
      ],
    },
    null,
    2
  );

  return `${renderHead({ ctx, shell, title: `${pageTitle} | String Transformer`, description: metaDescription })}
    <script>
      if (!location.hash) location.hash = "#${id}";
    </script>
    <script type="module" src="${ctx.toSiteRoot}index.js"></script>
    <script type="application/ld+json">
${jsonLd}
    </script>
  </head>
  <body>
    <a class="st-skip-link" href="#input">${esc(t("skip"))}</a>
${indentBlock(chrome(shell.header, { ctx, i18n, vars }), 4)}
    <main id="main">
      <section class="hero hero--page" id="top" aria-labelledby="hero-title">
        <div class="wrap">
          <p class="label">${esc(i18n.category(entry.category) || "Transformer")}</p>
          <h1 id="hero-title">${esc(pageTitle)}</h1>
          <p class="sub">${esc(t("seo.sub", { description: entry.description }))}</p>
${indentBlock(applyI18n(shell.app, t, vars), 10)}
        </div>
      </section>
      <section class="sec">
        <div class="wrap">
          <article class="st-seo-content">
            <div>
              <h2>${esc(t("seo.example"))}</h2>
              <div class="st-table-scroll">
                <table>
                  <thead>
                    <tr><th scope="col">${esc(t("seo.input"))}</th><th scope="col">${esc(t("seo.output"))}</th></tr>
                  </thead>
                  <tbody>
                    <tr><td><code dir="ltr">${esc(sample)}</code></td><td><code dir="ltr">${esc(output)}</code></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <h2>${esc(t("seo.faq"))}</h2>
${renderFaqHtml(faqs, 14)}
            </div>
${renderRelatedLinks({ id, entry, pagesById, i18n })}
          </article>
        </div>
      </section>
    </main>
${indentBlock(chrome(shell.footer, { ctx, i18n, vars }), 4)}
  </body>
</html>
`;
}

/**
 * The help page (<lang>/help/index.html): the questions of src/js/data/faq.js
 * as one <luz-faq>, with a search box that src/js/modules/help.js wires. It
 * shares the header and footer of index.html and has no tool.
 */
function renderHelpPage({ shell, i18n, vars }) {
  const { t } = i18n;
  const ctx = pageContext(i18n.lang, "help/");
  const faqs = i18n.faq;
  const jsonLd = JSON.stringify({ "@context": "https://schema.org", inLanguage: ctx.code, ...faqJsonLd(faqs) }, null, 2);
  const current = "help/";

  return `${renderHead({ ctx, shell, title: t("help.metaTitle"), description: t("help.metaDescription") })}
    <script type="module" src="${ctx.toSiteRoot}index.js"></script>
    <script type="application/ld+json">
${jsonLd}
    </script>
  </head>
  <body>
    <a class="st-skip-link" href="#helpSearch">${esc(t("help.skip"))}</a>
${indentBlock(chrome(shell.header, { ctx, i18n, vars, current }), 4)}
    <main id="main">
      <section class="hero hero--page" id="top" aria-labelledby="hero-title">
        <div class="wrap">
          <h1 id="hero-title">${esc(t("help.title"))}</h1>
          <p class="sub">${esc(t("help.sub"))}</p>
        </div>
      </section>
      <section class="sec">
        <div class="wrap wrap--narrow">
          <div class="dir-search">
            <label class="sr-only" for="helpSearch">${esc(t("help.searchLabel"))}</label>
            <input
              id="helpSearch"
              type="search"
              placeholder="${esc(t("help.search.ph"))}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              aria-controls="helpList"
            />
          </div>
          <p class="dir-status" id="helpStatus" role="status" aria-live="polite"></p>
          <div class="help-card" id="helpList">
${renderFaqHtml(faqs, 12)}
          </div>
          <p class="help-empty" id="helpEmpty" hidden>${t("help.none")}</p>
          <p class="help-back"><a href="${ctx.toLangRoot}">${esc(t("help.back"))}</a></p>
        </div>
      </section>
    </main>
${indentBlock(chrome(shell.footer, { ctx, i18n, vars, current }), 4)}
  </body>
</html>
`;
}

/**
 * The home page in another language: index.html itself, with its text, its
 * head and its paths changed. English is index.html as it is written.
 */
function renderHomePage({ indexHtml, i18n, vars }) {
  const { t } = i18n;
  const ctx = pageContext(i18n.lang, "");
  const english = createI18n(DEFAULT_LANG).t;
  const swap = (html, from, to, what) => {
    if (!html.includes(from)) throw new Error(`index.html: ${what} not found, the home page cannot be translated`);
    return html.replaceAll(from, to);
  };
  const meta = (html, attribute, value) => {
    const pattern = new RegExp(`(<meta\\s+${attribute}\\s+content=")[^"]*(")`, "g");
    if (!pattern.test(html)) throw new Error(`index.html: <meta ${attribute}> not found`);
    return html.replace(pattern, (match, open, close) => open + esc(value) + close);
  };

  let html = applyI18n(indexHtml, t, vars);
  html = html.replace(/<html\b[^>]*>/, htmlTag(ctx));
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(t("meta.title"))}</title>`);
  html = meta(html, 'name="description"', t("meta.description"));
  html = meta(html, 'property="og:title"', t("meta.title"));
  html = meta(html, 'name="twitter:title"', t("meta.title"));
  html = meta(html, 'property="og:description"', t("meta.social"));
  html = meta(html, 'name="twitter:description"', t("meta.social"));
  html = meta(html, 'property="og:url"', ctx.url);
  html = swap(html, `<link rel="canonical" href="${BASE_URL}" />`, `<link rel="canonical" href="${ctx.url}" />`, "the canonical link");
  // JSON-LD: the description and the address of this language's page.
  html = swap(html, JSON.stringify(english("meta.ld")), JSON.stringify(t("meta.ld")), "the JSON-LD description");
  html = swap(html, `"url": "${BASE_URL}"`, `"url": "${ctx.url}",\n        "inLanguage": "${ctx.code}"`, "the JSON-LD url");
  // Stylesheets, scripts, the icon and the manifest live at the site root.
  html = html.replace(
    /(<link\b[^>]*?\shref="|<script\b[^>]*?\ssrc=")(?![a-z][a-z0-9+.-]*:|\/|#)/gi,
    (match, open) => open + ctx.toSiteRoot
  );
  return replaceMarkedBlock(
    html,
    "lang",
    `\n${indentBlock(renderLangSwitch({ current: ctx.code, t, languages: ctx.languages }), 10)}\n          `
  );
}

function renderSitemap(urls) {
  const entries = urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function renderRobots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${BASE_URL}sitemap.xml\n`;
}

async function writePage(relativePath, html) {
  const file = path.join(ROOT_DIR, relativePath, "index.html");
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html, "utf8");
}

async function main() {
  const indexHtml = await readFile(path.join(ROOT_DIR, "index.html"), "utf8");
  const shell = {
    app: extractMarkedBlock(indexHtml, "app"),
    bootstrap: extractMarkedBlock(indexHtml, "theme-bootstrap"),
    header: extractMarkedBlock(indexHtml, "header"),
    footer: extractMarkedBlock(indexHtml, "footer"),
  };

  // Everything this script writes, so a removed page or language leaves nothing behind.
  const generated = ["t", "help", ...LANG_CODES.filter((code) => code !== DEFAULT_LANG)];
  await Promise.all(
    generated.map((dir) => rm(path.join(ROOT_DIR, dir), { recursive: true, force: true }))
  );

  const ids = Object.keys(transformers);
  const groups = new Set(ids.map((id) => msg[id].category));
  // The figures the hand-written text of index.html carries ({n} formats, {g} groups).
  const vars = { n: ids.length, g: groups.size };

  const pagesById = {};
  ids.forEach((id) => {
    pagesById[id] = { id, slug: idToSlug(id) };
  });

  // The example of each landing page is computed once: it is the same in every language.
  const samples = {};
  for (const id of ids) {
    const sample = await getSample(id);
    const result = await strTo({ mode: id, str: sample, transformers });
    samples[id] = { sample, output: result.ok ? result.value : "" };
  }

  const urls = [];
  for (const code of LANG_CODES) {
    const i18n = createI18n(code);
    const dir = langDir(code);

    if (code !== DEFAULT_LANG) {
      await writePage(dir, renderHomePage({ indexHtml, i18n, vars }));
    }
    urls.push(`${BASE_URL}${dir}`);

    await writePage(`${dir}help`, renderHelpPage({ shell, i18n, vars }));
    urls.push(`${BASE_URL}${dir}help/`);

    for (const id of ids) {
      const { slug } = pagesById[id];
      await writePage(
        `${dir}t/${slug}`,
        renderTransformerPage({ id, slug, ...samples[id], pagesById, shell, i18n, vars })
      );
      urls.push(`${BASE_URL}${dir}t/${slug}/`);
    }
  }

  await writeFile(path.join(ROOT_DIR, "sitemap.xml"), renderSitemap(urls), "utf8");
  await writeFile(path.join(ROOT_DIR, "robots.txt"), renderRobots(), "utf8");

  console.log(
    `Generated ${LANG_CODES.length} languages (${LANG_CODES.join(", ")}): ${ids.length} transformer pages and a help page each, ${LANG_CODES.length - 1} translated home pages, sitemap.xml and robots.txt`
  );
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
