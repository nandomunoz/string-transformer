# String Transformer — Guía para agentes

Herramienta web estática (GitHub Pages) que transforma strings entre 58
formatos: naming conventions, encoding, cifrados, hashes, dev tools y
utilidades de texto multilínea.

Demo: https://nandomunoz.github.io/string-transformer/

## Regla de oro

**Todo en vanilla JS, siempre.** Sin frameworks, sin TypeScript, sin
dependencias de runtime. ES modules nativos en el navegador. Node solo se usa
para tooling (tests con `node --test`, el generador de páginas SEO, el CLI) —
siempre sin dependencias externas. El gestor de paquetes es **pnpm** (fijado
con `packageManager` en `package.json`); no uses `npm` ni `yarn`. El sistema de diseño es **LUZ**
(luzds.com, `@luz-ds/tokens`), vendorizado localmente en
`src/css/vendor/luz/`, no por CDN, con un tema propio encima
(`src/css/theme-granate.css`, ver [DESIGN.md](DESIGN.md)). No hay otro
framework ni sistema de diseño CSS.

## Comandos

- Servir en local: `pnpm serve` (`pnpm dlx serve .`)
- Tests: `pnpm test` (`node --test`, 96 tests en ficheros `*.test.js`
  co-localizados junto a cada módulo)
- Generar páginas: `pnpm build:seo` (regenera `t/`, `help/`, `es/`, `ar/`,
  `sitemap.xml` y `robots.txt`; se commitean, ver Convenciones)
- CLI: `node bin/cli.js <mode> "texto"` o `pnpm dlx string-transformer <mode> "texto"`

## Arquitectura

- `index.html` → `index.js` → `src/js/app/app.js` (toda la lógica de UI/DOM) +
  registro del service worker (`sw.js`, PWA offline)
- `src/js/core.js` — registro central: combina todos los módulos de
  transformers en un objeto `transformers` y expone
  `strTo({ mode, str, transformers })`, que:
  - hace `trim()` del input una vez antes de transformar
  - es **async** (algunos transformers como los hashes usan `crypto.subtle`)
  - siempre resuelve `{ ok, value, error }`, nunca lanza — un transformer
    inválido lanza `FormatError` (`src/js/modules/errors.js`) y `strTo` lo
    convierte en `{ ok:false, error: mensaje }`
- `src/js/modules/` — transformers puros por categoría:
  - `basic.js`, `naming.js` (sobre el normalizador `text.js#toWords`),
    `converters.js` (binario/Base64/Morse/HTML entities, todo unicode-safe
    con `TextEncoder`/`TextDecoder`), `encoding.js` (URL/hex/Base64
    URL-safe/Unicode escape/JSON escape/slugify), `hashing.js` (SHA-1/256/512,
    async), `dev.js` (JWT decode, text stats), `ciphers.js` (ROT13, Atbash,
    ROT47, NATO, leetspeak, small caps, fullwidth, zalgo), `textTools.js`
    (utilidades multilínea), `fun.js` (reverse, upside down)
  - `text.js` — `toWords(str)`: entiende espacios, `-`, `_` y límites de
    mayúsculas/acrónimos (`XMLParser` → `["XML", "Parser"]`); base de todos
    los naming conventions
  - `checker.js` — validadores de formato (isBinary, isBase64, isMorse)
  - `detect.js` — auto-detección de formato del input (sugiere modo)
  - `commandMenu.js` — combobox accesible (buscador + categorías + teclado)
    que reemplaza el `<select>` original
  - `utils.js` — helpers de DOM (copiar con feedback, reset, debounce)
  - `passwordGenerator.js` — generador de contraseñas (rejection sampling con
    `crypto.getRandomValues`, entropía real) + `easterEgg.js` — botón oculto en
    el footer (funciona con click y con tap) que abre un `<dialog>` nativo con
    ese generador. Se auto-monta desde `index.js`, no toca `index.html` ni el
    generador de páginas SEO, así aparece en todas las páginas sin duplicar HTML.
- `src/js/data/msg.js` — **fuente única de verdad de la UI**: cada transformer
  tiene `{ title, description, inputLabel, outputLabel, category, format? }`.
  `category` alimenta el menú nuevo y la agrupación de "relacionados" en las
  páginas SEO. `format` es el mensaje de error cuando el transformer valida el
  input (solo lo tienen los que pueden fallar: decodificadores, JWT, etc.)
- `src/js/data/dictionary.js` — mapas de caracteres (morse, upside-down, NATO,
  small caps)
- `src/js/data/opposites.js` — pares de transformers que se invierten entre sí
  (usado por el botón Swap ⇄); los cifrados auto-inversos como ROT13 se listan
  como par de sí mismos
- `scripts/build-seo-pages.mjs` — genera una landing page real por transformer
  (`t/<slug>/`) con ejemplo calculado en build (ejecuta el transformer de
  verdad, no texto inventado), FAQ, JSON-LD, `sitemap.xml` y
  `robots.txt`. Node vanilla, sin dependencias. **No duplica el marcado de la
  app**: lo extrae de `index.html` entre los marcadores `<!-- st:app -->` /
  `<!-- /st:app -->` (y `st:theme-bootstrap`). Si cambias el formulario, cámbialo
  solo en `index.html` y vuelve a generar; si borras un marcador, el build falla.
- `bin/cli.js` — CLI (`string-transformer <mode> "texto"`, soporta stdin y `--list`)

## Cómo añadir un transformer

1. Función pura `(str) => string | Promise<string>` en el módulo de su
   categoría (o uno nuevo, añadiéndolo al spread de `core.js`). Si el input
   puede ser inválido, valida y lanza `new FormatError(msg.<id>.format)` — no
   devuelvas el mensaje de error como si fuera el resultado.
2. Entrada con el **mismo id** en `src/js/data/msg.js`, incluyendo `category`
   — el menú se genera solo desde el registro y hace `msg[id].title`, así que
   sin esa entrada el menú rompe (hay un test que lo comprueba: `core.test.js`).
3. Si tiene transformación inversa, registrar el par en `src/js/data/opposites.js`.
4. Test en un `*.test.js` co-localizado junto al módulo (round-trip si aplica,
   caso UTF-8, string vacío, y el `FormatError` si corresponde).
5. `pnpm build:seo` generará su página automáticamente en el próximo build.

## CSS / UI

El aspecto (carácter, piezas, letra, espacios, movimiento) está descrito en
[DESIGN.md](DESIGN.md). Léelo antes de tocar el CSS. Sigue la estética de
On-Device AI (limpio y tranquilo), con una paleta granate: una acción principal por pantalla.

- **LUZ es el único sistema de diseño.** `src/css/vendor/luz/luz-tokens.css`
  (copia vendorizada de `@luz-ds/tokens`, con `fonts/serif/` y sus licencias) se
  enlaza con un `<link>` antes de `style.css`. Para actualizarlo, copia de nuevo
  el CSS y las fuentes desde el repo de LUZ; no lo edites a mano.
- **El tema es nuestro: "granate"** (`src/css/theme-granate.css`), hecho a partir de
  la plantilla de LUZ (`@luz-ds/core/themes/_template.css`). LUZ no trae temas
  de marca: cada proyecto escribe el suyo, y solo cambia tokens semánticos
  `--luz-*`. **Es el único fichero donde puede haber un hex o un nombre de
  fuente.** Tras tocarlo, pásalo por el comprobador de contraste de LUZ:
  `node <repo de LUZ>/packages/tokens/bin/luz-tokens.js check-contrast src/css/theme-granate.css`.
- Los componentes de LUZ se vendorizan igual, uno por fichero, y se enlazan
  junto a los tokens (hoy: `faq.css`, `<luz-faq>` para la página de ayuda y las
  landings, y `lang-switch.css`, `<luz-lang-switch>` para el idioma). Si LUZ ya tiene el componente, úsalo en vez de escribir uno.
- Entrada única: `style.css` → `src/css/app.css`, que importa el resto:
  `theme-granate.css` (el tema, siempre el primero), `tokens.css` (alias `--st-*`
  sobre los tokens `--luz-*`; en la capa de la app nunca escribas un hex ni un
  nombre de fuente, apunta a un alias), `base.css` (reset, tipografía, botones),
  `site.css` (cabecera, menú Formats, hero, rejilla de formatos, las tres
  razones, pie, barra inferior), `command-menu.css`, `seo.css` y `dialog.css`.
  `app.css` contiene la herramienta (`.tool`, paneles, acciones).
- Tema y modo: `<html data-theme="granate" data-mode="light|dark|high-contrast">`.
  Los escribe el script `st:theme-bootstrap` antes del primer frame y después
  `src/js/modules/site.js`, que guarda el modo en `localStorage` (`st-theme`).
  Sin nada guardado se sigue al sistema (oscuro o más contraste). En la
  cabecera hay **un solo botón** para los tres modos: cada clic pasa de claro a
  oscuro, a contraste alto y vuelta, y su icono enseña el modo en uso.
- Forma: radio de 4 px como máximo, bordes finos de 1 px y sombras suaves
  (`--st-shadow`, `--st-shadow-hover`, `--st-shadow-pop`). Nada de píldoras.
- **Un solo botón principal por pantalla** (`.btn`: "Copy result"). Lo demás es
  secundario (`.btn--ghost`). El selector de transformer es un campo, no un
  botón relleno, para no competir con él.
- La **cabecera** (barra granate + iconos SVG) y el **pie** se escriben una
  sola vez en `index.html`, entre `<!-- st:header -->` / `<!-- st:footer -->`, con
  enlaces a anclas de la home (`#camelCase`, `#features`, `#formats`) y a la
  página de ayuda (`help/`). La barra mide como la de On-Device AI: 1280 px de
  ancho máximo, 56 px de alto (64 px desde `48em`), el menú centrado en la
  barra y la página en uso subrayada (`aria-current="page"`). La
  **barra inferior del móvil** (`.tabbar`: Home · Formats · Help · Install) va
  dentro del bloque `st:footer`, así llega también a las landings. El generador
  SEO extrae ambos bloques y antepone el camino a la raíz (`rebaseLinks`).
  **La herramienta es una sola página**: el directorio de formatos es la sección
  `#formats` de la home (`src/js/modules/directory.js` pinta una tarjeta por
  transformer y los filtros por grupo desde el registro; enseña 12 y un botón
  "Show more" añade otras 12) y un clic en `#<id>`
  carga ese transformer y lleva a la herramienta (handler delegado en `app.js`).
  Las páginas `t/<slug>/` son solo landings SEO que salen del sitemap; la
  interfaz nunca enlaza a ellas salvo los relacionados de cada landing.
  La **ayuda** es una página aparte (`help/`, generada desde
  `src/js/data/faq.js`, con buscador en `src/js/modules/help.js`).
  `site.test.js` comprueba que los enlaces de `index.html` son anclas válidas y
  que los contadores (58 / 8) coinciden con el registro.
- **Contenedor**: `.wrap` mide 1280 px como máximo, igual que la cabecera
  (alineados con el logo), y
  `.wrap--narrow` 760 px, los dos con 1rem a cada lado (`--st-gutter`).
- **Idiomas: inglés (por defecto, en la raíz), español (`es/`) y árabe (`ar/`,
  de derecha a izquierda).** Una página por idioma, con su URL y sus `hreflang`.
  - Los textos viven en `src/js/data/i18n/{en,es,ar}.js` (mismas claves en los
    tres; hay tests que lo comprueban). `src/js/i18n.js` da `i18n` (`t`, `tn`,
    `msg`, `faq`…) según el `<html lang>` de la página; el JS nunca escribe un
    texto visible a mano.
  - `index.html` se escribe en inglés y marca cada texto con `data-i18n="clave"`
    (o `data-i18n-attr="atributo:clave"`). El generador lo traduce con
    `scripts/localise.mjs` y escribe `es/index.html` y `ar/index.html`. Si
    cambias un texto de `index.html`, cámbialo también en `en.js` (un test lo
    compara) y tradúcelo en `es.js` y `ar.js`.
  - El selector es `<luz-lang-switch>`, entre `<!-- st:lang -->`. Guarda la
    elección en `localStorage` (`st-lang`). Sin elección guardada, el script
    `st:theme-bootstrap` lleva a la página del idioma del navegador
    (`navigator.languages`) si existe; si no, se queda en la que se abrió.
  - Para el árabe usa siempre propiedades lógicas (`inline-start`,
    `text-align: start`); nada de `left`/`right` salvo para centrar.
- El service worker no se registra en `localhost` (y se borra si lo había),
  para que al desarrollar siempre se vea el último cambio.
- `src/js/modules/site.js` (`initSite`): modo de color, menú Formats y botones
  Install, para toda página con cabecera, tenga o no la herramienta.
- Mobile-first. El layout de los dos paneles usa **container queries** sobre
  `.st-panels-frame` (no media queries), para que la misma tarjeta funcione
  embebida en las páginas SEO. El breakpoint de los patrones específicos de
  móvil es `48em`: por debajo hay barra inferior y no hay menú arriba. Está
  duplicado en `site.css`, `tokens.css` (`--st-tabbar-h`), `app.css`,
  `command-menu.css` y `commandMenu.js` (`OVERLAY_QUERY`) — si cambias uno,
  cambia los demás.
- Patrones móviles: barra de acciones fija justo encima de la barra inferior
  (`.st-actions` con `is-pinned`, que app.js activa vía `IntersectionObserver`
  solo cuando el formulario está en pantalla), selector de transformer como
  overlay a pantalla completa, `env(safe-area-inset-*)` en los bordes y `100svh`
  en el body.
- Nada de fuentes ni CSS por CDN. La letra es la redondeada del sistema (no se
  carga ninguna). Cualquier input debe ser >= 16px de `font-size` o iOS Safari
  hace zoom al enfocarlo.
- Todo el movimiento va dentro de `prefers-reduced-motion: no-preference` o usa
  las duraciones de LUZ, que ese ajuste pone a cero.

## Convenciones

- Transformers: funciones puras string → string (o Promise<string>), sin
  tocar el DOM, sin estado.
- El input llega ya con `trim()` aplicado (lo hace `strTo` en `core.js`); no
  volver a trimear dentro del transformer.
- Errores de formato: siempre `FormatError`, nunca un string de error como
  valor de retorno normal.
- Estado de la app: el transformer activo vive en `window.transformerId` vía
  el wrapper `transformerStatus` de `app.js`; se sincroniza con el hash de la
  URL (deep links, reutilizado por las páginas SEO).
- `t/`, `help/`, `es/`, `ar/`, `sitemap.xml`, `robots.txt` son build output — no se editan a mano, se
  regeneran con `pnpm build:seo`. **Sí se commitean**: GitHub Pages sirve
  directamente de la rama y no hay workflow de CI que los genere, así que sin
  ellos las 58 landing pages no existen en producción. Si algún día se añade
  CI de build, entonces sí conviene ignorarlos.

## Plan de mejora

El plan por fases (qué se hizo, qué se descartó a propósito y qué queda) está
en `ROADMAP.md`.
