// Site chrome behaviour shared by every page (home, generated landing pages,
// the hub): the colour mode, the Formats menu and the Install buttons. It
// touches only the header/footer markup, never the tool, so a page without the
// form (the hub) still gets a working header.

import { i18n } from "../i18n.js";

const { t } = i18n;

const THEME_STORAGE_KEY = "st-theme";
const TOAST_MS = 6000;

// --- Theme -----------------------------------------------------------------

// The theme is always "granate" (src/css/theme-granate.css); what changes is its
// mode, which LUZ reads from data-mode: light, dark or high-contrast.
const THEME_NAME = "granate";
const MODES = ["light", "dark", "high-contrast"];
const currentMode = () => document.documentElement.dataset.mode;

const systemMode = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const readStoredMode = () => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return MODES.includes(stored) ? stored : null;
  } catch {
    // Private mode / storage disabled: fall back to the system preference.
    return null;
  }
};

const storeMode = (mode) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Nothing to do: the mode still applies for this session.
  }
};

// The mode a click moves to: light, dark, high contrast, and round again.
const nextMode = (mode) => MODES[(MODES.indexOf(mode) + 1) % MODES.length];

function initTheme() {
  const button = document.querySelector("#themeToggleBtn");

  const apply = (mode) => {
    document.documentElement.dataset.theme = THEME_NAME;
    document.documentElement.dataset.mode = mode;
    // One button for the three modes: its icon shows the mode in use (CSS)
    // and its name says both where you are and what a click does.
    const label = t("mode.label", {
      current: t(`mode.${mode}`),
      next: t(`mode.${nextMode(mode)}`),
    });
    button?.setAttribute("aria-label", label);
    button?.setAttribute("title", label);
  };

  // The inline bootstrap in <head> already painted the right mode; this only
  // takes ownership of it.
  const initial = readStoredMode() || currentMode();
  apply(MODES.includes(initial) ? initial : systemMode());

  button?.addEventListener("click", () => {
    const next = nextMode(currentMode());
    apply(next);
    storeMode(next);
  });
}

// --- Language ----------------------------------------------------------------

// The switch is LUZ's <luz-lang-switch>: links, no script. This only remembers
// which one was followed, so the bootstrap in <head> keeps to it on the next
// visit instead of following the browser's language again.
const LANG_STORAGE_KEY = "st-lang";

function initLanguage() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest?.(".luz-lang-switch__link");
    if (!link?.hreflang) return;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, link.hreflang);
    } catch {
      // Nothing to do: the link still goes to that language.
    }
  });
}

// --- Formats menu ----------------------------------------------------------

// The menu is a native <details>, so it opens with no script; this only closes
// it on an outside click or Escape.
function initMegaMenu() {
  const mega = document.querySelector(".mega");
  if (!mega) return;

  document.addEventListener("click", (event) => {
    if (!mega.open) return;
    // Outside the menu, or on one of its links (they stay on this page).
    if (!mega.contains(event.target) || event.target.closest(".mega-panel a")) {
      mega.open = false;
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mega.open) {
      mega.open = false;
      mega.querySelector("summary")?.focus();
    }
  });
}

// --- Install as an app -------------------------------------------------------

let toastTimeoutId;

const say = (message) => {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("p");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.hidden = false;
  toast.textContent = message;
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    toast.hidden = true;
  }, TOAST_MS);
};

// Chrome and Edge fire beforeinstallprompt once the manifest and the service
// worker qualify; elsewhere the buttons explain how to install by hand.
function initInstall() {
  const buttons = document.querySelectorAll("[data-install]");
  if (buttons.length === 0) return;

  let deferred = null;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferred = event;
  });
  window.addEventListener("appinstalled", () =>
    say(t("install.installed"))
  );

  const ua = navigator.userAgent;
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isFirefox = /Firefox\//.test(ua);
  const isSafari = /Safari\//.test(ua) && !/Chrome|Chromium|Edg\//.test(ua);
  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;

  buttons.forEach((button) => {
    button.addEventListener("click", async () => {
      if (isStandalone()) return say(t("install.already"));
      if (deferred) {
        deferred.prompt();
        const { outcome } = await deferred.userChoice;
        deferred = null;
        return say(
          outcome === "accepted"
            ? t("install.installing")
            : t("install.later")
        );
      }
      if (isIOS) return say(t("install.ios"));
      if (isFirefox)
        return say(t("install.firefox"));
      if (isSafari) return say(t("install.safari"));
      say(t("install.generic"));
    });
  });
}

export function initSite() {
  initTheme();
  initLanguage();
  initMegaMenu();
  initInstall();
}
