// Español (es). One of the three languages of the site: see src/js/i18n.js.
// `strings` has the same keys in every language (site.test.js checks it);
// {n}, {title} and the like are filled in by t(). Text in a key that the
// build puts into HTML (those with tags, such as hero.title) is trusted markup.
// `transformers` is [title, description] per id; `formats` the error of a
// transformer that validates its input; `inputLabels` and `categories` are
// keyed by the English text of msg.js; `faq` is [question, answer] per id of
// faq.js.
const es = {
  "lang": "es",
  "dir": "ltr",
  "name": "Español",
  "strings": {
    "meta.title": "String Transformer — Convierte texto a cualquier formato",
    "meta.description": "Herramienta gratuita para transformar texto: camelCase, snake_case, kebab-case, Base64, hexadecimal, codificación de URL, código Morse, SHA-256, ROT13 y más de 50 formatos. Funciona en tu navegador y sin conexión.",
    "meta.social": "Transforma texto a camelCase, Base64, hexadecimal, código Morse, SHA-256 y más de 50 formatos, al instante y sin conexión.",
    "meta.ld": "Herramienta gratuita para transformar texto entre camelCase, snake_case, Base64, hexadecimal, código Morse, SHA-256 y más de 50 formatos.",
    "skip": "Saltar al conversor",
    "brand.aria": "String Transformer, volver arriba",
    "nav.site": "Sitio",
    "nav.formats": "Formatos",
    "nav.help": "Ayuda",
    "nav.all": "Los {n} →",
    "mega.camel.d": "Nombres para variables",
    "mega.snake.d": "Palabras unidas con guiones bajos",
    "mega.base64": "Codificar en Base64",
    "mega.base64.d": "El texto en Base64",
    "mega.url": "Codificar URL",
    "mega.url.d": "Texto que cabe en un enlace",
    "mega.morse": "Texto a Morse",
    "mega.morse.d": "Puntos y rayas",
    "mega.sha.d": "La huella de tu texto",
    "mega.jwt": "Decodificar JWT",
    "mega.jwt.d": "Lee lo que lleva un token",
    "mega.dedupe": "Quitar duplicados",
    "mega.dedupe.d": "Deja cada línea una vez",
    "install.app": "Instalar app",
    "lang.label": "Idioma",
    "lang.prefix": "Idioma: ",
    "hero.title": "Convierte tu texto a <em>cualquier formato</em>",
    "hero.counter": "<strong>{n}</strong> transformadores en <strong>{g}</strong> grupos. Todo funciona en tu navegador: nada de lo que escribes se sube.",
    "tool.pick": "Selector de transformador",
    "tool.input.ph": "Escribe o pega tu texto…",
    "tool.input.eg": "Por ejemplo: {example}",
    "menu.prefix": "Elige una opción",
    "tool.open": "Abrir archivo",
    "tool.download": "Descargar",
    "file.remove": "Quitar el archivo",
    "file.tooBig": "Ese archivo es demasiado grande (el límite es 1 MB).",
    "file.notText": "Ese archivo no es de texto, así que no se puede transformar.",
    "file.drop": "Suelta el archivo aquí",
    "tool.output.ph": "El resultado aparece aquí mientras escribes",
    "tool.swap": "Invertir",
    "tool.clear": "Borrar",
    "tool.copy": "Copiar resultado",
    "formats.title": "Los <em>{n} formatos</em>",
    "formats.sub": "Elige uno y se carga en el conversor de arriba.",
    "formats.searchLabel": "Filtrar los formatos",
    "formats.search.ph": "Buscar: base64, hash, snake…",
    "formats.filters": "Filtrar por grupo",
    "about.title": "Por qué String Transformer",
    "about.lead": "Una herramienta pequeña y gratuita con una idea sencilla: convertir un texto no debería obligarte a dárselo a nadie. Todo ocurre en tu navegador, en tu propio dispositivo.",
    "about.private.t": "Privado de verdad",
    "about.private.p": "Tu texto no sale de tu dispositivo. Sin cuentas, sin servidores nuestros y sin guardar nada.",
    "about.free.t": "Gratis y abierto",
    "about.free.p": "Sin anuncios, sin registro y sin límites. El código tiene licencia MIT y <a href=\"https://github.com/nandomunoz/string-transformer\">está en GitHub</a>.",
    "about.offline.t": "Funciona sin conexión",
    "about.offline.p": "Después de la primera visita sigue funcionando sin internet. Instálalo y ábrelo como cualquier otra app.",
    "foot.tagline": "Conversores de texto que funcionan en tu navegador. Tu texto no sale de tu dispositivo.",
    "foot.privacy": "Privacidad",
    "foot.privacyUrl": "https://nandomunoz.com/privacidad/",
    "foot.formats": "Formatos",
    "foot.help": "Ayuda",
    "foot.all": "Todos los formatos",
    "foot.why": "Por qué String Transformer",
    "tab.aria": "Principal",
    "tab.home": "Inicio",
    "tab.formats": "Formatos",
    "tab.help": "Ayuda",
    "tab.install": "Instalar",
    "out": "Salida",
    "chars.one": "{n} carácter",
    "chars.other": "{n} caracteres",
    "swap.title": "Cambiar a {title} y pasar el resultado a la entrada",
    "detect.looks": "Esto parece {label}.",
    "detect.switch": "Cambiar a {title}",
    "copy.done": "Copiado",
    "copy.failed": "No se pudo copiar",
    "menu.placeholder": "Busca un transformador…",
    "menu.label": "Busca un transformador",
    "menu.cancel": "Cancelar",
    "menu.list": "Transformadores",
    "menu.empty": "Ningún transformador coincide con tu búsqueda.",
    "dir.all": "Todos",
    "dir.none": "Ningún formato coincide. Prueba otra palabra o elige Todos.",
    "dir.found.one": "{n} formato encontrado",
    "dir.found.other": "{n} formatos encontrados",
    "dir.more": "Ver más",
    "mode.label": "Modo de color: {current}. Cambiar a {next}",
    "mode.light": "claro",
    "mode.dark": "oscuro",
    "mode.high-contrast": "contraste alto",
    "install.installed": "Instalada. Ábrela desde tu dock o tu pantalla de inicio.",
    "install.already": "Ya está instalada: estás usando la app.",
    "install.installing": "Instalando…",
    "install.later": "Sin problema. Puedes instalarla más tarde desde aquí.",
    "install.ios": "En iPhone o iPad: toca Compartir y luego Añadir a pantalla de inicio.",
    "install.firefox": "Firefox de escritorio no puede instalar apps web. Abre esta página en Chrome o Edge para instalarla.",
    "install.safari": "En Safari para Mac: Archivo y luego Añadir al Dock.",
    "install.generic": "Usa el icono de instalar de la barra de direcciones, o el menú del navegador, para instalar la app.",
    "help.title": "Ayuda",
    "help.metaTitle": "Ayuda — String Transformer",
    "help.metaDescription": "Respuestas a las dudas habituales sobre String Transformer: privacidad, uso sin conexión, cómo deshacer una conversión, hashes y línea de comandos.",
    "help.sub": "Respuestas a las dudas habituales. Busca una palabra o abre la que necesites.",
    "help.skip": "Saltar a las preguntas",
    "help.searchLabel": "Buscar en las preguntas",
    "help.search.ph": "Buscar: sin conexión, contraseña, deshacer…",
    "help.none": "Ninguna pregunta coincide. Prueba otra palabra o <a href=\"https://github.com/nandomunoz/string-transformer/issues\">pregunta en GitHub</a>.",
    "help.back": "← Volver al conversor",
    "help.found.one": "{n} pregunta encontrada",
    "help.found.other": "{n} preguntas encontradas",
    "seo.title": "{title} — Conversor online gratis",
    "seo.metaDescription": "{description}. Gratis, al instante y sin conexión: tu texto no sale de tu navegador.",
    "seo.sub": "{description}. Escribe o pega tu texto en la herramienta de abajo para convertirlo al instante.",
    "seo.example": "Ejemplo",
    "seo.input": "Entrada",
    "seo.output": "Salida",
    "seo.faq": "Preguntas frecuentes",
    "seo.related": "Transformadores relacionados",
    "seo.q.reversible": "¿Se puede deshacer {title}?",
    "seo.a.oneWay": "No directamente: esta transformación solo va en un sentido, así que no siempre se puede recuperar el texto original a partir del resultado.",
    "seo.a.self": "Sí: aplica {title} otra vez sobre el resultado y recuperas el texto original.",
    "seo.a.opposite": "Sí: usa «{opposite}» para convertir el resultado de nuevo en el texto original.",
    "seo.q.utf8": "¿Funciona bien con tildes y emoji?",
    "seo.a.utf8": "Sí. Codifica y decodifica bytes UTF-8 reales, así que caracteres como á, ñ, € y los emoji funcionan bien, no solo el ASCII.",
    "seo.q.private": "¿Mi texto se sube a algún sitio?",
    "seo.a.private": "No. Todo funciona en tu navegador, en JavaScript: nada de lo que escribes sale de tu dispositivo.",
    "egg.aria": "Psst... genera una contraseña segura",
    "egg.title": "🔐 Generador de contraseñas seguras",
    "egg.intro": "Se genera en tu equipo con <code>crypto.getRandomValues()</code> y no sale de tu navegador.",
    "egg.close": "Cerrar",
    "egg.output": "Contraseña generada",
    "egg.copy": "Copiar",
    "egg.length": "Longitud:",
    "egg.lower": "Minúsculas (a-z)",
    "egg.upper": "Mayúsculas (A-Z)",
    "egg.numbers": "Números (0-9)",
    "egg.symbols": "Símbolos (!@#$...)",
    "egg.extended": "Símbolos extendidos (€£¥...)",
    "egg.similar": "Sin parecidos (l 1 I o O 0)",
    "egg.ambiguous": "Sin ambiguos ({ } [ ] ( ) ...)",
    "egg.every": "Incluir todos los tipos elegidos",
    "egg.generate": "🎲 Generar otra",
    "egg.weak": "Débil",
    "egg.fair": "Aceptable",
    "egg.strong": "Fuerte",
    "egg.veryStrong": "Muy fuerte",
    "egg.meta": "{strength} · ~{bits} bits de entropía · {size} caracteres posibles",
    "egg.crack": "🛡️ Estimación por fuerza bruta: {time} ⓘ",
    "egg.assumes": "Supone {label}"
  },
  "transformers": {
    "trim": [
      "RECORTAR ESPACIOS",
      "Quita los espacios del principio y del final"
    ],
    "lowerCase": [
      "MINÚSCULAS",
      "Convierte todos los caracteres a minúsculas"
    ],
    "upperCase": [
      "MAYÚSCULAS",
      "Convierte todos los caracteres a mayúsculas"
    ],
    "camelCase": [
      "CAMEL CASE",
      "Convierte el texto a camelCase"
    ],
    "pascalCase": [
      "PASCAL CASE",
      "Convierte el texto a PascalCase"
    ],
    "snakeCase": [
      "SNAKE CASE",
      "Convierte el texto a snake_case"
    ],
    "screamingSnakeCase": [
      "SCREAMING SNAKE CASE",
      "Convierte el texto a SCREAMING_SNAKE_CASE"
    ],
    "camelSnakeCase": [
      "CAMEL SNAKE CASE",
      "Convierte el texto a camel_Snake_Case"
    ],
    "kebabCase": [
      "KEBAB CASE",
      "Convierte el texto a kebab-case"
    ],
    "screamingKebabCase": [
      "SCREAMING KEBAB CASE",
      "Convierte el texto a SCREAMING-KEBAB-CASE"
    ],
    "trainCase": [
      "TRAIN CASE",
      "Convierte el texto a Train-Case"
    ],
    "spongebobCase": [
      "SPONGEBOB CASE",
      "Convierte el texto a SpOnGeBoB case"
    ],
    "titleCase": [
      "TITLE CASE",
      "Convierte el texto a Title Case"
    ],
    "sentenceCase": [
      "SENTENCE CASE",
      "Convierte el texto a Sentence case"
    ],
    "dotCase": [
      "DOT CASE",
      "Convierte el texto a dot.case"
    ],
    "pathCase": [
      "PATH CASE",
      "Convierte el texto a path/case"
    ],
    "randomCase": [
      "RANDOM CASE",
      "Convierte el texto a rAnDoM CaSe"
    ],
    "binary2Utf8": [
      "BINARIO A TEXTO",
      "Convierte código binario a texto UTF-8"
    ],
    "utf82binary": [
      "TEXTO A BINARIO",
      "Convierte texto UTF-8 a código binario"
    ],
    "base64ToASCII": [
      "DECODIFICAR BASE64",
      "Decodifica una cadena Base64 y devuelve el texto"
    ],
    "ASCIIToBase64": [
      "CODIFICAR EN BASE64",
      "Codifica el texto en Base64"
    ],
    "base64UrlEncode": [
      "CODIFICAR EN BASE64 PARA URL",
      "Codifica el texto en Base64 seguro para URL (sin +, / ni relleno)"
    ],
    "base64UrlDecode": [
      "DECODIFICAR BASE64 PARA URL",
      "Decodifica una cadena Base64 segura para URL y devuelve el texto"
    ],
    "urlEncode": [
      "CODIFICAR URL",
      "Codifica el texto para usarlo dentro de una URL"
    ],
    "urlDecode": [
      "DECODIFICAR URL",
      "Decodifica una cadena codificada para URL (con %)"
    ],
    "hexEncode": [
      "TEXTO A HEXADECIMAL",
      "Convierte el texto a valores de bytes en hexadecimal"
    ],
    "hexDecode": [
      "HEXADECIMAL A TEXTO",
      "Convierte valores de bytes en hexadecimal de nuevo en texto"
    ],
    "unicodeEscape": [
      "ESCAPAR UNICODE",
      "Escapa los caracteres no ASCII como secuencias \\uXXXX"
    ],
    "unicodeUnescape": [
      "DESESCAPAR UNICODE",
      "Convierte las secuencias \\uXXXX de nuevo en caracteres"
    ],
    "jsonEscape": [
      "ESCAPAR JSON",
      "Escapa el texto para usarlo dentro de una cadena JSON"
    ],
    "jsonUnescape": [
      "DESESCAPAR JSON",
      "Quita el escapado de una cadena JSON"
    ],
    "slugify": [
      "SLUG",
      "Convierte el texto en un slug válido para una URL"
    ],
    "escapeHtml2String": [
      "ENTIDADES HTML A TEXTO",
      "Convierte las entidades HTML en texto normal"
    ],
    "escapeString2Html": [
      "TEXTO A ENTIDADES HTML",
      "Convierte texto normal en entidades HTML"
    ],
    "text2Morse": [
      "TEXTO A MORSE",
      "Convierte el texto a código Morse"
    ],
    "morse2Text": [
      "MORSE A TEXTO",
      "Convierte código Morse a texto"
    ],
    "rot13": [
      "ROT13",
      "Rota las letras 13 posiciones (aplícalo dos veces para deshacerlo)"
    ],
    "atbash": [
      "ATBASH",
      "Invierte el alfabeto: A<->Z, B<->Y... (aplícalo dos veces para deshacerlo)"
    ],
    "rot47": [
      "ROT47",
      "Rota los caracteres ASCII imprimibles 47 posiciones (aplícalo dos veces para deshacerlo)"
    ],
    "textToNato": [
      "TEXTO A ALFABETO OTAN",
      "Convierte el texto al alfabeto fonético de la OTAN"
    ],
    "natoToText": [
      "ALFABETO OTAN A TEXTO",
      "Convierte palabras del alfabeto fonético de la OTAN de nuevo en texto"
    ],
    "textToLeet": [
      "LEETSPEAK",
      "Convierte el texto a l33t5p34k"
    ],
    "smallCaps": [
      "VERSALITAS",
      "Convierte el texto a versalitas"
    ],
    "fullwidthText": [
      "ANCHO COMPLETO",
      "Convierte el texto a caracteres de ancho completo (estilo vaporwave)"
    ],
    "zalgoText": [
      "ZALGO",
      "Añade marcas combinadas con efecto glitch (aleatorio y sin vuelta atrás)"
    ],
    "sha1": [
      "HASH SHA-1",
      "Calcula el hash SHA-1 del texto (hexadecimal)"
    ],
    "sha256": [
      "HASH SHA-256",
      "Calcula el hash SHA-256 del texto (hexadecimal)"
    ],
    "sha512": [
      "HASH SHA-512",
      "Calcula el hash SHA-512 del texto (hexadecimal)"
    ],
    "jwtDecode": [
      "DECODIFICAR JWT",
      "Decodifica el contenido de un JWT (sin verificar la firma)"
    ],
    "countStats": [
      "ESTADÍSTICAS DEL TEXTO",
      "Cuenta caracteres, palabras, líneas y bytes UTF-8"
    ],
    "removeExtraSpaces": [
      "QUITAR ESPACIOS SOBRANTES",
      "Reduce los espacios y tabuladores repetidos a uno por línea"
    ],
    "removeEmptyLines": [
      "QUITAR LÍNEAS VACÍAS",
      "Quita las líneas en blanco del texto"
    ],
    "sortLines": [
      "ORDENAR LÍNEAS (A-Z)",
      "Ordena las líneas alfabéticamente"
    ],
    "sortLinesDesc": [
      "ORDENAR LÍNEAS (Z-A)",
      "Ordena las líneas en orden alfabético inverso"
    ],
    "dedupeLines": [
      "QUITAR LÍNEAS DUPLICADAS",
      "Quita las líneas repetidas y deja la primera"
    ],
    "reverseLines": [
      "INVERTIR EL ORDEN DE LAS LÍNEAS",
      "Invierte el orden de las líneas"
    ],
    "reverseText": [
      "INVERTIR TEXTO",
      "Invierte los caracteres del texto"
    ],
    "upsideDownText": [
      "TEXTO BOCA ABAJO",
      "Pone el texto boca abajo"
    ]
  },
  "formats": {
    "binary2Utf8": "Esto no parece binario. Ejemplo: 01001000 01101001",
    "base64ToASCII": "Esto no parece Base64 válido",
    "base64UrlDecode": "Esto no parece Base64 seguro para URL válido",
    "urlDecode": "Esto no parece una cadena codificada para URL válida",
    "hexDecode": "Esto no parece hexadecimal válido. Ejemplo: 48 69",
    "jsonUnescape": "Esto no parece una cadena JSON escapada válida",
    "morse2Text": "Esto no parece código Morse. Ejemplo: .- ==> A",
    "jwtDecode": "Esto no parece un JWT válido"
  },
  "inputLabels": {
    "Input: Type your text": "Entrada: escribe tu texto",
    "Input: Type your binary code": "Entrada: escribe tu código binario",
    "Input: Type your Base64 code": "Entrada: escribe tu código Base64",
    "Input: Type your Base64 URL-safe code": "Entrada: escribe tu Base64 seguro para URL",
    "Input: Type your URL encoded text": "Entrada: escribe tu texto codificado para URL",
    "Input: Type your hex code": "Entrada: escribe tu código hexadecimal",
    "Input: Type your escaped text": "Entrada: escribe tu texto escapado",
    "Input: Type your JSON-escaped text": "Entrada: escribe tu texto escapado en JSON",
    "Input: Type your HTML code": "Entrada: escribe tu código HTML",
    "Input: Type your Morse code": "Entrada: escribe tu código Morse",
    "Input: Type NATO words (Alfa Bravo...)": "Entrada: escribe palabras OTAN (Alfa Bravo...)",
    "Input: Paste your JWT": "Entrada: pega tu JWT",
    "Input: Type your multi-line text": "Entrada: escribe tu texto de varias líneas"
  },
  "categories": {
    "Basic": "Básico",
    "Naming Conventions": "Convenciones de nombres",
    "Encoding": "Codificación",
    "Ciphers & Codes": "Cifrados y códigos",
    "Fun": "Diversión",
    "Hashing": "Hashes",
    "Dev Tools": "Para desarrolladores",
    "Text Tools": "Herramientas de texto"
  },
  "detect": {
    "jwtDecode": "un JWT",
    "binary2Utf8": "código binario",
    "morse2Text": "código Morse",
    "base64ToASCII": "Base64",
    "hexDecode": "hexadecimal",
    "urlDecode": "una cadena codificada para URL"
  },
  "faq": {
    "privacy": [
      "¿Mi texto se sube a algún sitio?",
      "No. Todas las conversiones se hacen en tu navegador, en JavaScript. Nada de lo que escribes se envía a un servidor, ni se registra ni se guarda, así que puedes usarlo con tokens, claves y borradores."
    ],
    "offline": [
      "¿Funciona sin conexión?",
      "Sí. Después de tu primera visita la app queda guardada en caché y sigue funcionando sin conexión. También puedes instalarla con el botón Instalar app y abrirla como cualquier otra app."
    ],
    "utf8": [
      "¿Funciona con tildes, emoji y otros alfabetos?",
      "Sí. Los codificadores y decodificadores trabajan con bytes UTF-8 reales, así que caracteres como á, ñ, € y los emoji se convierten bien, no solo el ASCII."
    ],
    "swap": [
      "¿Cómo vuelvo a convertir el resultado?",
      "Usa el botón Invertir. Cambia al transformador contrario, por ejemplo decodificar Base64 después de codificar en Base64, y pasa el resultado a la entrada."
    ],
    "detect": [
      "¿Sabe en qué formato está mi texto?",
      "Muchas veces, sí. Si lo que escribes parece Base64, hexadecimal, un JWT o código Morse, el conversor te propone el transformador adecuado con un clic."
    ],
    "hashes": [
      "¿Puedo usar SHA-256 y los demás hashes para contraseñas?",
      "No. SHA-1, SHA-256 y SHA-512 son sumas de comprobación rápidas: sirven para comparar archivos o textos, pero no para guardar contraseñas. Para eso usa un hash lento de contraseñas, como Argon2 o bcrypt."
    ],
    "price": [
      "¿Es gratis? ¿Hay algún límite?",
      "Es gratis, sin registro y sin límite en la cantidad de texto que conviertes. El código tiene licencia MIT y está en GitHub."
    ],
    "cli": [
      "¿Hay una versión de línea de comandos?",
      "Sí. El repositorio incluye un CLI: ejecuta node bin/cli.js con un formato y tu texto, o pásale el texto por la entrada estándar. Con --list ves todos los formatos."
    ]
  }
};

export default es;
