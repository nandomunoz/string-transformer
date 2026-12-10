# DESIGN.md · Cómo se ve String Transformer

Este archivo describe el aspecto de la web. Léelo antes de tocar el CSS o de
añadir una pieza nueva. Las normas técnicas están en [AGENTS.md](AGENTS.md).

La estética y la filosofía siguen las de On-Device AI: **sencillez**. Si una
pantalla nueva no parece de la misma familia que la portada, está mal. Ante la
duda, copia una pieza que ya exista en vez de inventar otra.

El sistema de diseño es [LUZ](https://luzds.com). Los colores, la letra y las
sombras salen de nuestro tema de LUZ, `src/css/theme-granate.css`.

## Carácter

- **Granate, limpio y tranquilo.** Fondo rosado muy claro, tarjetas blancas,
  cabecera granate oscuro y un único color de acción (rojo vino). El rojo de
  error es más anaranjado (ladrillo), para no confundirlo con el de marca.
- **Recto.** Esquinas de 4 px como máximo, bordes finos de 1 px, sombras
  suaves. Nada de píldoras ni círculos.
- **Letra grande y redondeada.** Textos cortos, títulos con mucho peso.
- **Verde, ámbar y rojo solo para estados** (listo, aviso, error). Nunca como
  decoración.
- **Una acción principal por pantalla:** "Copy result". Todo lo demás es
  secundario.

## Variables

Todo color sale de un token `--luz-*` del tema, a través de su alias `--st-*`
de `src/css/tokens.css`. No escribas colores fijos fuera de `theme-granate.css`.
El tema tiene tres modos: claro, oscuro y contraste alto (`data-mode`).

| Para qué | Alias |
|---|---|
| Fondo de la página | `--st-paper` |
| Tarjetas, campos y ventanas | `--st-white`, `--st-field` |
| Fondo apagado (resultado, tarjetas de "Why") | `--st-paper-2` |
| Texto / secundario / suave | `--st-ink` / `--st-ink-2` / `--st-ink-3` |
| Líneas / borde de campos | `--st-line` / `--st-line-strong` |
| Acción (relleno, con texto blanco) | `--st-blue`, `--st-blue-hover` |
| Acento como texto o enlace | `--st-blue-lo` (nunca `--st-blue`) |
| Fondo tintado de acento | `--st-blue-soft` |
| Cabecera | `--st-dark`, `--st-on-dark` |
| Error | `--st-danger`, `--st-danger-soft` |
| Radio | `--st-radius` (4 px) |
| Sombras | `--st-shadow` (reposo), `--st-shadow-hover` (elevado), `--st-shadow-pop` (menús y ventanas) |
| Alturas de control | `--st-control-sm` (40 px), `--st-control` (48 px), `--st-control-lg` (56 px) |

Si cambias un color del tema, pásalo por el comprobador de contraste de LUZ
(el comando está en AGENTS.md). Hoy pasa las 1425 parejas en los tres modos.

## Letra

Familia redondeada del sistema (`ui-rounded`, con respaldo en `system-ui`). No
se carga ninguna fuente. Los dos cuadros de texto de la herramienta usan la
monoespaciada, porque contienen cadenas que hay que comparar letra a letra.

| Uso | Tamaño | Peso |
|---|---|---|
| Título de portada (h1) | 2rem → 2.75rem (768 px) → 3.25rem (960 px) | 800, espaciado −0.02em |
| Título de sección (h2) | 1.375rem–1.75rem | 700 |
| Título de tarjeta | 1.125rem | 700 |
| Texto base | 1rem (16 px), interlineado 1.5 | 400 |
| Secundario | 0.9375rem | 400–600 |
| Etiquetas y notas | 0.8125rem–0.875rem (nunca menos de 13 px) | 600–700 |

## Espacios y rejilla

- Contenedor: `.wrap` (1280 px, el mismo ancho que la cabecera, para que la
  herramienta quede alineada con el logo) y `.wrap--narrow`
  (760 px), con 1rem a cada lado en todos los anchos.
- Entre tarjetas, 0.75–1rem. Entre secciones, 3.5rem.
- Relleno de tarjeta: 1.25rem en móvil, 1.5rem desde 768 px.
- **Puntos de corte:** 48em / 768 px (desaparece la barra inferior, aparece el
  menú de arriba, rejillas a 2 columnas) y 60em / 960 px (rejillas a 3
  columnas). Se diseña primero a 360 px.

## Piezas

- **Botón (`.btn`)**: principal (relleno granate, **solo uno por pantalla**),
  secundario (`.btn--ghost`: blanco con borde fino, al pasar el ratón marca el
  borde) y pequeño (`.btn--small`). Al pulsar se hunde un poco. Texto: un verbo
  concreto ("Copy result", "Clear"), nunca "OK" ni "Submit".
- **Tarjeta (`.tool`, `.tool-card`, `.about-item`)**: fondo blanco, borde de
  1 px, radio de 4 px y sombra suave. Si se puede pulsar, al pasar el ratón sube
  2 px, pasa a `--st-shadow-hover` y marca el borde.
- **Campos**: borde `--st-line-strong`, radio de 4 px, texto de 1rem. Al
  enfocar, borde granate y anillo.
- **Filtros (`.pill`)**: botones con `aria-pressed`; el activo va relleno de
  granate. En móvil se desplazan en horizontal, sin barra visible.
- **Etiqueta (`.tag`)**: el grupo de cada formato, pequeña y neutra.
- **Ventana**: `<dialog>` nativo (`dialog.css`). No crees otra.

## Navegación

- **Ordenador (desde 768 px):** barra granate fija de 64 px con el logo a
  un lado y, **centrados en la barra**, **Formats ▾** (desplegable con los más
  usados) y **Help** (página aparte). La página en uso lleva un subrayado rosa
  claro de 2 px. Al otro lado, tres botones de icono, sin ninguno relleno: instalar, el idioma
  (`<luz-lang-switch>`: un globo y el código, EN · ES · AR) y el botón de modo (un solo botón: claro → oscuro →
  contraste alto; el icono enseña el modo en uso).
- **Móvil:** arriba (56 px) solo el logo, el globo del idioma y el botón de modo. Abajo, barra fija
  con **Home · Formats · Help · Install**, con icono y texto. La acción de la
  herramienta se queda pegada justo encima mientras se escribe.

## Movimiento

Corto y con sentido: 0.2 s para respuestas al ratón o al dedo. Las tarjetas de
formatos entran en cascada (45 ms entre una y otra, hasta 8) una sola vez. Nada
depende de una animación para funcionar, y con movimiento reducido no hay.

## Antes de dar algo por terminado

1. ¿Se parece a la portada?
2. ¿Hay un solo botón principal?
3. ¿Usa las piezas de arriba, sin clases nuevas que hagan lo mismo?
4. ¿Todos los colores son alias `--st-*` y se ve bien en oscuro y en contraste alto?
5. ¿Funciona a 360 px, con teclado y con el movimiento reducido?
