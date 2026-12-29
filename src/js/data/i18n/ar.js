// العربية (ar). One of the three languages of the site: see src/js/i18n.js.
// `strings` has the same keys in every language (site.test.js checks it);
// {n}, {title} and the like are filled in by t(). Text in a key that the
// build puts into HTML (those with tags, such as hero.title) is trusted markup.
// `transformers` is [title, description] per id; `formats` the error of a
// transformer that validates its input; `inputLabels` and `categories` are
// keyed by the English text of msg.js; `faq` is [question, answer] per id of
// faq.js.
const ar = {
  "lang": "ar",
  "dir": "rtl",
  "name": "العربية",
  "strings": {
    "meta.title": "String Transformer — حوّل النص إلى أي صيغة",
    "meta.description": "أداة مجانية لتحويل النصوص: camelCase و snake_case و kebab-case و Base64 والنظام الست عشري وترميز الروابط وشيفرة مورس و SHA-256 و ROT13 وأكثر من 50 صيغة أخرى. تعمل داخل متصفحك وبدون اتصال.",
    "meta.social": "حوّل النص إلى camelCase و Base64 والنظام الست عشري وشيفرة مورس و SHA-256 وأكثر من 50 صيغة أخرى، فورًا وبدون اتصال.",
    "meta.ld": "أداة مجانية لتحويل النصوص بين camelCase و snake_case و Base64 والنظام الست عشري وشيفرة مورس و SHA-256 وأكثر من 50 صيغة أخرى.",
    "skip": "انتقل إلى المحوّل",
    "brand.aria": "String Transformer، العودة إلى الأعلى",
    "nav.site": "الموقع",
    "nav.formats": "الصيغ",
    "nav.help": "مساعدة",
    "nav.all": "كل الصيغ ({n}) ←",
    "mega.camel.d": "أسماء للمتغيرات",
    "mega.snake.d": "كلمات تفصلها شرطات سفلية",
    "mega.base64": "ترميز Base64",
    "mega.base64.d": "النص بصيغة Base64",
    "mega.url": "ترميز الروابط",
    "mega.url.d": "نص صالح داخل رابط",
    "mega.morse": "نص إلى مورس",
    "mega.morse.d": "نقاط وشرطات",
    "mega.sha.d": "بصمة لنصّك",
    "mega.jwt": "فك ترميز JWT",
    "mega.jwt.d": "اقرأ ما يحمله الرمز",
    "mega.dedupe": "حذف المكرر",
    "mega.dedupe.d": "أبقِ كل سطر مرة واحدة",
    "install.app": "ثبّت التطبيق",
    "lang.label": "اللغة",
    "lang.prefix": "اللغة: ",
    "hero.title": "حوّل نصّك إلى <em>أي صيغة</em>",
    "hero.counter": "<strong>{n}</strong> محوّلًا في <strong>{g}</strong> مجموعات. كل شيء يعمل داخل متصفحك: لا يُرفع أي شيء مما تكتبه.",
    "tool.pick": "اختيار المحوّل",
    "tool.input.ph": "اكتب نصّك أو الصقه…",
    "tool.input.eg": "مثال: {example}",
    "menu.prefix": "اختر خيارًا",
    "tool.open": "افتح ملفًا",
    "tool.download": "تنزيل",
    "file.remove": "أزل الملف",
    "file.tooBig": "هذا الملف كبير جدًا (الحد الأقصى 1 ميغابايت).",
    "file.notText": "هذا الملف ليس نصًّا، لذا لا يمكن تحويله.",
    "file.drop": "أفلت الملف هنا",
    "tool.output.ph": "تظهر النتيجة هنا أثناء الكتابة",
    "tool.swap": "اعكس",
    "tool.clear": "امسح",
    "tool.copy": "انسخ النتيجة",
    "formats.title": "كل <em>الصيغ ({n})</em>",
    "formats.sub": "اختر واحدة وستُحمَّل في المحوّل أعلاه.",
    "formats.searchLabel": "تصفية الصيغ",
    "formats.search.ph": "ابحث: base64، hash، snake…",
    "formats.filters": "التصفية حسب المجموعة",
    "about.title": "لماذا String Transformer",
    "about.lead": "أداة صغيرة ومجانية بفكرة بسيطة: تحويل النص لا ينبغي أن يعني تسليمه لأحد. كل شيء يحدث داخل متصفحك، على جهازك.",
    "about.private.t": "خصوصية حقيقية",
    "about.private.p": "نصّك لا يغادر جهازك. بلا حسابات، وبلا خوادم لنا، ولا يُحفظ شيء.",
    "about.free.t": "مجاني ومفتوح",
    "about.free.p": "بلا إعلانات، وبلا تسجيل، وبلا حدود. الشيفرة مرخّصة برخصة MIT و<a href=\"https://github.com/nandomunoz/string-transformer\">موجودة على GitHub</a>.",
    "about.offline.t": "يعمل بدون اتصال",
    "about.offline.p": "بعد الزيارة الأولى يواصل العمل بلا إنترنت. ثبّته وافتحه مثل أي تطبيق آخر.",
    "foot.tagline": "محوّلات نصوص تعمل داخل متصفحك. نصّك لا يغادر جهازك.",
    "foot.privacy": "الخصوصية",
    "foot.privacyUrl": "https://nandomunoz.com/ar/privacy/",
    "foot.formats": "الصيغ",
    "foot.help": "مساعدة",
    "foot.all": "كل الصيغ",
    "foot.why": "لماذا String Transformer",
    "tab.aria": "الرئيسية",
    "tab.home": "الرئيسية",
    "tab.formats": "الصيغ",
    "tab.help": "مساعدة",
    "tab.install": "تثبيت",
    "out": "الناتج",
    "chars.one": "حرف واحد",
    "chars.other": "عدد الأحرف: {n}",
    "swap.title": "انتقل إلى {title} وانقل النتيجة إلى خانة الإدخال",
    "detect.looks": "يبدو أن هذا {label}.",
    "detect.switch": "انتقل إلى {title}",
    "copy.done": "تم النسخ",
    "copy.failed": "تعذّر النسخ",
    "menu.placeholder": "ابحث عن محوّل…",
    "menu.label": "ابحث عن محوّل",
    "menu.cancel": "إلغاء",
    "menu.list": "المحوّلات",
    "menu.empty": "لا يوجد محوّل يطابق بحثك.",
    "dir.all": "الكل",
    "dir.none": "لا توجد صيغة مطابقة. جرّب كلمة أخرى أو اختر «الكل».",
    "dir.found.one": "صيغة واحدة",
    "dir.found.other": "عدد الصيغ: {n}",
    "dir.more": "عرض المزيد",
    "mode.label": "وضع الألوان: {current}. انتقل إلى {next}",
    "mode.light": "فاتح",
    "mode.dark": "داكن",
    "mode.high-contrast": "تباين عالٍ",
    "install.installed": "تم التثبيت. افتحه من شريط التطبيقات أو من الشاشة الرئيسية.",
    "install.already": "التطبيق مثبّت بالفعل: أنت تستخدمه الآن.",
    "install.installing": "جارٍ التثبيت…",
    "install.later": "لا بأس. يمكنك تثبيته لاحقًا من هنا.",
    "install.ios": "على iPhone أو iPad: اضغط «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».",
    "install.firefox": "فايرفوكس على الحاسوب لا يثبّت تطبيقات الويب. افتح هذه الصفحة في Chrome أو Edge لتثبيته.",
    "install.safari": "في Safari على Mac: «ملف» ثم «إضافة إلى Dock».",
    "install.generic": "استخدم أيقونة التثبيت في شريط العنوان، أو قائمة المتصفح، لتثبيت التطبيق.",
    "help.title": "مساعدة",
    "help.metaTitle": "مساعدة — String Transformer",
    "help.metaDescription": "إجابات عن الأسئلة المعتادة حول String Transformer: الخصوصية، والعمل بدون اتصال، وعكس التحويل، والتجزئة، وسطر الأوامر.",
    "help.sub": "إجابات عن الأسئلة المعتادة. ابحث عن كلمة أو افتح السؤال الذي تحتاجه.",
    "help.skip": "انتقل إلى الأسئلة",
    "help.searchLabel": "ابحث في الأسئلة",
    "help.search.ph": "ابحث: بدون اتصال، كلمة مرور، تراجع…",
    "help.none": "لا يوجد سؤال مطابق. جرّب كلمة أخرى، أو <a href=\"https://github.com/nandomunoz/string-transformer/issues\">اسأل على GitHub</a>.",
    "help.back": "→ العودة إلى المحوّل",
    "help.found.one": "سؤال واحد",
    "help.found.other": "عدد الأسئلة: {n}",
    "seo.title": "{title} — محوّل مجاني على الإنترنت",
    "seo.metaDescription": "{description}. مجاني وفوري ويعمل بدون اتصال: نصّك لا يغادر متصفحك.",
    "seo.sub": "{description}. اكتب نصّك أو الصقه في الأداة أدناه لتحويله فورًا.",
    "seo.example": "مثال",
    "seo.input": "الإدخال",
    "seo.output": "الناتج",
    "seo.faq": "الأسئلة الشائعة",
    "seo.related": "محوّلات ذات صلة",
    "seo.q.reversible": "هل يمكن عكس {title}؟",
    "seo.a.oneWay": "ليس مباشرة: هذا التحويل باتجاه واحد، لذلك لا يمكن دائمًا استرجاع النص الأصلي من الناتج وحده.",
    "seo.a.self": "نعم: طبّق {title} مرة أخرى على الناتج وستحصل على النص الأصلي.",
    "seo.a.opposite": "نعم: استخدم «{opposite}» لتحويل الناتج إلى النص الأصلي من جديد.",
    "seo.q.utf8": "هل يتعامل جيدًا مع الحروف المشكّلة والرموز التعبيرية؟",
    "seo.a.utf8": "نعم. يرمّز ويفك ترميز بايتات UTF-8 الحقيقية، لذلك تعمل حروف مثل á و ñ و € والرموز التعبيرية والعربية جيدًا، لا ASCII فقط.",
    "seo.q.private": "هل يُرفع نصّي إلى أي مكان؟",
    "seo.a.private": "لا. كل شيء يعمل محليًا في متصفحك بلغة JavaScript: لا شيء مما تكتبه يغادر جهازك.",
    "egg.aria": "هيا... ولّد كلمة مرور آمنة",
    "egg.title": "🔐 مولّد كلمات مرور آمنة",
    "egg.intro": "تُولَّد على جهازك باستخدام <code>crypto.getRandomValues()</code> ولا تغادر متصفحك.",
    "egg.close": "إغلاق",
    "egg.output": "كلمة المرور المولّدة",
    "egg.copy": "انسخ",
    "egg.length": "الطول:",
    "egg.lower": "أحرف صغيرة (a-z)",
    "egg.upper": "أحرف كبيرة (A-Z)",
    "egg.numbers": "أرقام (0-9)",
    "egg.symbols": "رموز (!@#$...)",
    "egg.extended": "رموز إضافية (€£¥...)",
    "egg.similar": "استبعاد المتشابهة (l 1 I o O 0)",
    "egg.ambiguous": "استبعاد الملتبسة ({ } [ ] ( ) ...)",
    "egg.every": "تضمين كل الأنواع المختارة",
    "egg.generate": "🎲 ولّد غيرها",
    "egg.weak": "ضعيفة",
    "egg.fair": "مقبولة",
    "egg.strong": "قوية",
    "egg.veryStrong": "قوية جدًا",
    "egg.meta": "{strength} · نحو {bits} بت من العشوائية · {size} حرفًا ممكنًا",
    "egg.crack": "🛡️ تقدير الكسر بالتجربة: {time} ⓘ",
    "egg.assumes": "بافتراض {label}"
  },
  "transformers": {
    "trim": [
      "حذف الفراغات الطرفية",
      "يحذف الفراغات من بداية النص ونهايته"
    ],
    "lowerCase": [
      "أحرف صغيرة",
      "يحوّل كل الأحرف إلى أحرف صغيرة"
    ],
    "upperCase": [
      "أحرف كبيرة",
      "يحوّل كل الأحرف إلى أحرف كبيرة"
    ],
    "camelCase": [
      "CAMEL CASE",
      "يحوّل النص إلى camelCase"
    ],
    "pascalCase": [
      "PASCAL CASE",
      "يحوّل النص إلى PascalCase"
    ],
    "snakeCase": [
      "SNAKE CASE",
      "يحوّل النص إلى snake_case"
    ],
    "screamingSnakeCase": [
      "SCREAMING SNAKE CASE",
      "يحوّل النص إلى SCREAMING_SNAKE_CASE"
    ],
    "camelSnakeCase": [
      "CAMEL SNAKE CASE",
      "يحوّل النص إلى camel_Snake_Case"
    ],
    "kebabCase": [
      "KEBAB CASE",
      "يحوّل النص إلى kebab-case"
    ],
    "screamingKebabCase": [
      "SCREAMING KEBAB CASE",
      "يحوّل النص إلى SCREAMING-KEBAB-CASE"
    ],
    "trainCase": [
      "TRAIN CASE",
      "يحوّل النص إلى Train-Case"
    ],
    "spongebobCase": [
      "SPONGEBOB CASE",
      "يحوّل النص إلى SpOnGeBoB case"
    ],
    "titleCase": [
      "TITLE CASE",
      "يحوّل النص إلى Title Case"
    ],
    "sentenceCase": [
      "SENTENCE CASE",
      "يحوّل النص إلى Sentence case"
    ],
    "dotCase": [
      "DOT CASE",
      "يحوّل النص إلى dot.case"
    ],
    "pathCase": [
      "PATH CASE",
      "يحوّل النص إلى path/case"
    ],
    "randomCase": [
      "RANDOM CASE",
      "يحوّل النص إلى rAnDoM CaSe"
    ],
    "binary2Utf8": [
      "ثنائي إلى نص",
      "يحوّل الشيفرة الثنائية إلى نص UTF-8"
    ],
    "utf82binary": [
      "نص إلى ثنائي",
      "يحوّل نص UTF-8 إلى شيفرة ثنائية"
    ],
    "base64ToASCII": [
      "فك ترميز BASE64",
      "يفك ترميز سلسلة Base64 ويعيد النص"
    ],
    "ASCIIToBase64": [
      "ترميز BASE64",
      "يرمّز النص بصيغة Base64"
    ],
    "base64UrlEncode": [
      "ترميز BASE64 الآمن للروابط",
      "يرمّز النص بصيغة Base64 الآمنة للروابط (بلا + أو / أو حشو)"
    ],
    "base64UrlDecode": [
      "فك ترميز BASE64 الآمن للروابط",
      "يفك ترميز سلسلة Base64 الآمنة للروابط ويعيد النص"
    ],
    "urlEncode": [
      "ترميز الروابط",
      "يرمّز النص ليُستخدم بأمان داخل رابط"
    ],
    "urlDecode": [
      "فك ترميز الروابط",
      "يفك ترميز سلسلة مرمّزة للروابط (بعلامة %)"
    ],
    "hexEncode": [
      "نص إلى ست عشري",
      "يحوّل النص إلى قيم بايتات بالنظام الست عشري"
    ],
    "hexDecode": [
      "ست عشري إلى نص",
      "يحوّل قيم البايتات بالنظام الست عشري إلى نص من جديد"
    ],
    "unicodeEscape": [
      "تهريب UNICODE",
      "يكتب الأحرف غير ASCII على شكل تسلسلات \\uXXXX"
    ],
    "unicodeUnescape": [
      "إلغاء تهريب UNICODE",
      "يحوّل تسلسلات \\uXXXX إلى أحرف من جديد"
    ],
    "jsonEscape": [
      "تهريب JSON",
      "يهرّب النص ليُستخدم بأمان داخل سلسلة JSON"
    ],
    "jsonUnescape": [
      "إلغاء تهريب JSON",
      "يزيل التهريب من سلسلة JSON"
    ],
    "slugify": [
      "SLUG",
      "يحوّل النص إلى صيغة slug صالحة للروابط"
    ],
    "escapeHtml2String": [
      "كيانات HTML إلى نص",
      "يحوّل كيانات HTML إلى نص عادي"
    ],
    "escapeString2Html": [
      "نص إلى كيانات HTML",
      "يحوّل النص العادي إلى كيانات HTML"
    ],
    "text2Morse": [
      "نص إلى مورس",
      "يحوّل النص إلى شيفرة مورس"
    ],
    "morse2Text": [
      "مورس إلى نص",
      "يحوّل شيفرة مورس إلى نص"
    ],
    "rot13": [
      "ROT13",
      "يدوّر الأحرف 13 موضعًا (طبّقه مرتين للتراجع)"
    ],
    "atbash": [
      "ATBASH",
      "يعكس الأبجدية: A<->Z و B<->Y... (طبّقه مرتين للتراجع)"
    ],
    "rot47": [
      "ROT47",
      "يدوّر أحرف ASCII المطبوعة 47 موضعًا (طبّقه مرتين للتراجع)"
    ],
    "textToNato": [
      "نص إلى أبجدية الناتو",
      "يحوّل النص إلى أبجدية الناتو الصوتية"
    ],
    "natoToText": [
      "أبجدية الناتو إلى نص",
      "يحوّل كلمات أبجدية الناتو الصوتية إلى نص من جديد"
    ],
    "textToLeet": [
      "LEETSPEAK",
      "يحوّل النص إلى l33t5p34k"
    ],
    "smallCaps": [
      "أحرف كبيرة صغيرة الحجم",
      "يحوّل النص إلى أحرف كبيرة صغيرة الحجم (small caps)"
    ],
    "fullwidthText": [
      "عرض كامل",
      "يحوّل النص إلى أحرف كاملة العرض (أسلوب vaporwave)"
    ],
    "zalgoText": [
      "ZALGO",
      "يضيف علامات مركّبة بتأثير مشوَّش (عشوائي ولا يمكن التراجع عنه)"
    ],
    "sha1": [
      "تجزئة SHA-1",
      "يحسب تجزئة SHA-1 للنص (ست عشري)"
    ],
    "sha256": [
      "تجزئة SHA-256",
      "يحسب تجزئة SHA-256 للنص (ست عشري)"
    ],
    "sha512": [
      "تجزئة SHA-512",
      "يحسب تجزئة SHA-512 للنص (ست عشري)"
    ],
    "jwtDecode": [
      "فك ترميز JWT",
      "يفك ترميز محتوى JWT (دون التحقق من التوقيع)"
    ],
    "countStats": [
      "إحصاءات النص",
      "يعدّ الأحرف والكلمات والأسطر وبايتات UTF-8"
    ],
    "removeExtraSpaces": [
      "حذف الفراغات الزائدة",
      "يختصر الفراغات وعلامات الجدولة المتكررة إلى واحدة في كل سطر"
    ],
    "removeEmptyLines": [
      "حذف الأسطر الفارغة",
      "يحذف الأسطر الفارغة من النص"
    ],
    "sortLines": [
      "ترتيب الأسطر (A-Z)",
      "يرتّب الأسطر أبجديًا"
    ],
    "sortLinesDesc": [
      "ترتيب الأسطر (Z-A)",
      "يرتّب الأسطر بترتيب أبجدي معكوس"
    ],
    "dedupeLines": [
      "حذف الأسطر المكررة",
      "يحذف الأسطر المكررة ويُبقي أول ظهور لها"
    ],
    "reverseLines": [
      "عكس ترتيب الأسطر",
      "يعكس ترتيب الأسطر"
    ],
    "reverseText": [
      "عكس النص",
      "يعكس أحرف النص"
    ],
    "upsideDownText": [
      "نص مقلوب",
      "يقلب النص رأسًا على عقب"
    ]
  },
  "formats": {
    "binary2Utf8": "هذا لا يبدو شيفرة ثنائية. مثال: 01001000 01101001",
    "base64ToASCII": "هذا لا يبدو Base64 صالحًا",
    "base64UrlDecode": "هذا لا يبدو Base64 آمنًا للروابط وصالحًا",
    "urlDecode": "هذه لا تبدو سلسلة مرمّزة للروابط صالحة",
    "hexDecode": "هذا لا يبدو ست عشريًا صالحًا. مثال: 48 69",
    "jsonUnescape": "هذه لا تبدو سلسلة JSON مهرَّبة صالحة",
    "morse2Text": "هذه لا تبدو شيفرة مورس. مثال: .- ==> A",
    "jwtDecode": "هذا لا يبدو JWT صالحًا"
  },
  "inputLabels": {
    "Input: Type your text": "الإدخال: اكتب نصّك",
    "Input: Type your binary code": "الإدخال: اكتب الشيفرة الثنائية",
    "Input: Type your Base64 code": "الإدخال: اكتب شيفرة Base64",
    "Input: Type your Base64 URL-safe code": "الإدخال: اكتب Base64 الآمن للروابط",
    "Input: Type your URL encoded text": "الإدخال: اكتب النص المرمّز للروابط",
    "Input: Type your hex code": "الإدخال: اكتب الشيفرة الست عشرية",
    "Input: Type your escaped text": "الإدخال: اكتب النص المهرَّب",
    "Input: Type your JSON-escaped text": "الإدخال: اكتب نص JSON المهرَّب",
    "Input: Type your HTML code": "الإدخال: اكتب شيفرة HTML",
    "Input: Type your Morse code": "الإدخال: اكتب شيفرة مورس",
    "Input: Type NATO words (Alfa Bravo...)": "الإدخال: اكتب كلمات الناتو (Alfa Bravo...)",
    "Input: Paste your JWT": "الإدخال: الصق JWT",
    "Input: Type your multi-line text": "الإدخال: اكتب نصًّا متعدد الأسطر"
  },
  "categories": {
    "Basic": "أساسي",
    "Naming Conventions": "أنماط التسمية",
    "Encoding": "الترميز",
    "Ciphers & Codes": "الشيفرات والرموز",
    "Fun": "تسلية",
    "Hashing": "التجزئة",
    "Dev Tools": "أدوات المطوّرين",
    "Text Tools": "أدوات النص"
  },
  "detect": {
    "jwtDecode": "رمز JWT",
    "binary2Utf8": "شيفرة ثنائية",
    "morse2Text": "شيفرة مورس",
    "base64ToASCII": "Base64",
    "hexDecode": "نظام ست عشري",
    "urlDecode": "سلسلة مرمّزة للروابط"
  },
  "faq": {
    "privacy": [
      "هل يُرفع نصّي إلى أي مكان؟",
      "لا. كل التحويلات تجري داخل متصفحك بلغة JavaScript. لا يُرسل أي شيء مما تكتبه إلى خادم، ولا يُسجَّل ولا يُحفظ، لذلك يمكنك استخدامه بأمان مع الرموز والمفاتيح والمسودات."
    ],
    "offline": [
      "هل يعمل بدون اتصال؟",
      "نعم. بعد زيارتك الأولى يُحفظ التطبيق في الذاكرة المؤقتة ويواصل العمل بلا اتصال. يمكنك أيضًا تثبيته من زر «ثبّت التطبيق» وفتحه مثل أي تطبيق آخر."
    ],
    "utf8": [
      "هل يتعامل مع الحروف المشكّلة والرموز التعبيرية والأبجديات الأخرى؟",
      "نعم. أدوات الترميز وفك الترميز تعمل على بايتات UTF-8 الحقيقية، لذلك تُحوَّل حروف مثل á و ñ و € والرموز التعبيرية والعربية بشكل صحيح، لا ASCII فقط."
    ],
    "swap": [
      "كيف أعيد تحويل النتيجة؟",
      "استخدم زر «اعكس». ينتقل إلى المحوّل المعاكس، مثل فك ترميز Base64 بعد ترميز Base64، وينقل النتيجة إلى خانة الإدخال."
    ],
    "detect": [
      "هل يعرف صيغة نصّي؟",
      "في كثير من الأحيان، نعم. إذا بدا ما تكتبه مثل Base64 أو ست عشري أو JWT أو شيفرة مورس، يقترح المحوّل الأداة المناسبة بنقرة واحدة."
    ],
    "hashes": [
      "هل يمكنني استخدام SHA-256 وبقية دوال التجزئة لكلمات المرور؟",
      "لا. SHA-1 و SHA-256 و SHA-512 دوال تحقق سريعة: تصلح لمقارنة الملفات أو النصوص، لا لحفظ كلمات المرور. لذلك استخدم دالة تجزئة بطيئة لكلمات المرور مثل Argon2 أو bcrypt."
    ],
    "price": [
      "هل هو مجاني؟ وهل هناك حد؟",
      "هو مجاني، بلا تسجيل وبلا حد لكمية النص التي تحوّلها. الشيفرة مرخّصة برخصة MIT وموجودة على GitHub."
    ],
    "cli": [
      "هل توجد نسخة لسطر الأوامر؟",
      "نعم. يتضمن المستودع أداة لسطر الأوامر: شغّل node bin/cli.js مع الصيغة ونصّك، أو مرّر النص عبر الإدخال القياسي. استخدم ‎--list لعرض كل الصيغ."
    ]
  }
};

export default ar;
