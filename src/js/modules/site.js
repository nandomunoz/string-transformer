// Site chrome behaviour shared by every page (home, generated landing pages,
// the hub): the colour mode, the Formats menu and the Install buttons. It
// touches only the header/footer markup, never the tool, so a page without the
// form (the hub) still gets a working header.

const THEME_STORAGE_KEY = "st-theme";
const TOAST_MS = 6000;

// --- Theme -----------------------------------------------------------------

// The theme is always "azul" (src/css/theme-azul.css); what changes is its
// mode, which LUZ reads from data-mode: light, dark or high-contrast.
const THEME_NAME = "azul";
const MODES = ["light", "dark", "high-contrast"];
const HIGH_CONTRAST = "high-contrast";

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

function initTheme() {
  const themeButton = document.querySelector("#themeToggleBtn");
  const contrastButton = document.querySelector("#contrastToggleBtn");
  // Where the contrast button goes back to when it is switched off.
  let baseMode = systemMode();

  const apply = (mode) => {
    document.documentElement.dataset.theme = THEME_NAME;
    document.documentElement.dataset.mode = mode;
    if (mode !== HIGH_CONTRAST) baseMode = mode;
    // The theme button names what a click does: it offers the other mode.
    themeButton?.setAttribute(
      "aria-label",
      mode === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
    contrastButton?.setAttribute("aria-pressed", String(mode === HIGH_CONTRAST));
  };

  // The inline bootstrap in <head> already painted the right mode; this only
  // takes ownership of it.
  apply(readStoredMode() || currentMode() || systemMode());

  themeButton?.addEventListener("click", () => {
    const next = currentMode() === "dark" ? "light" : "dark";
    apply(next);
    storeMode(next);
  });

  contrastButton?.addEventListener("click", () => {
    const next = currentMode() === HIGH_CONTRAST ? baseMode : HIGH_CONTRAST;
    apply(next);
    storeMode(next);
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
    say("Installed. Open it from your dock or home screen.")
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
      if (isStandalone()) return say("It is already installed: you are using the app.");
      if (deferred) {
        deferred.prompt();
        const { outcome } = await deferred.userChoice;
        deferred = null;
        return say(
          outcome === "accepted"
            ? "Installing…"
            : "No problem. You can install it later from here."
        );
      }
      if (isIOS) return say("On iPhone or iPad: tap Share, then Add to Home Screen.");
      if (isFirefox)
        return say(
          "Firefox on desktop cannot install web apps. Open this page in Chrome or Edge to install it."
        );
      if (isSafari) return say("In Safari on Mac: File, then Add to Dock.");
      say("Use the install icon in the address bar, or the browser menu, to install the app.");
    });
  });
}

export function initSite() {
  initTheme();
  initMegaMenu();
  initInstall();
}
