// The questions of the help page (help/index.html), the single source of its
// HTML and of its FAQPage JSON-LD: scripts/build-seo-pages.mjs renders both.
// Plain text only. Never change an id: links to an answer (help/#faq-<id>) use it.
const faq = [
  {
    id: "privacy",
    q: "Is my text uploaded anywhere?",
    a: "No. Every conversion runs in your browser, in plain JavaScript. Nothing you type is sent to a server, logged or stored, so it is safe for tokens, keys and drafts.",
  },
  {
    id: "offline",
    q: "Does it work offline?",
    a: "Yes. After your first visit the app is cached, so it keeps working without a connection. You can also install it from the Install app button and open it like any other app.",
  },
  {
    id: "utf8",
    q: "Does it handle accents, emoji and other alphabets?",
    a: "Yes. Encoders and decoders work on real UTF-8 bytes, so characters like á, ñ, € and emoji convert correctly, not just plain ASCII.",
  },
  {
    id: "swap",
    q: "How do I convert the result back?",
    a: "Use the Swap button. It switches to the opposite transformer, for example Base64 decode after Base64 encode, and moves the result into the input.",
  },
  {
    id: "detect",
    q: "Can it tell which format my text is in?",
    a: "Often, yes. If your input looks like Base64, hex, a JWT or Morse code, the converter suggests the matching transformer with one click.",
  },
  {
    id: "hashes",
    q: "Can I use SHA-256 and the other hashes for passwords?",
    a: "No. SHA-1, SHA-256 and SHA-512 are fast checksums, fine for comparing files or text but not for storing passwords. Use a slow password hash such as Argon2 or bcrypt for that.",
  },
  {
    id: "price",
    q: "Is it free? Is there a limit?",
    a: "It is free, with no sign-up and no limit on how much text you convert. The code is MIT licensed and lives on GitHub.",
  },
  {
    id: "cli",
    q: "Is there a command-line version?",
    a: "Yes. The repository includes a CLI: run node bin/cli.js with a format and your text, or pipe text in. Run it with --list to see every format.",
  },
];

export default faq;
