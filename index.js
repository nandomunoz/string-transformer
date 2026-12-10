import app from "./src/js/app/app.js";
import { initSite } from "./src/js/modules/site.js";
import { initEasterEgg } from "./src/js/modules/easterEgg.js";
import { initHelp } from "./src/js/modules/help.js";

document.addEventListener("DOMContentLoaded", () => {
  initSite();
  // The help page has the header and footer but no tool.
  if (document.querySelector("#formApp")) app();
  initHelp();
  initEasterEgg();
});

// The service worker answers from its cache first and refreshes it behind, so
// a change only shows on the second reload. That is right for visitors and
// confusing while developing: on localhost there is no worker, and one left
// by an earlier visit is removed together with its caches.
const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);

if ("serviceWorker" in navigator && isLocal) {
  navigator.serviceWorker
    .getRegistrations()
    .then((registrations) => registrations.forEach((registration) => registration.unregister()))
    .catch(() => {});
  if ("caches" in window) {
    caches
      .keys()
      .then((keys) => keys.forEach((key) => caches.delete(key)))
      .catch(() => {});
  }
} else if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    // Resolve against this module's own URL (not the page's), so the SEO
    // landing pages under /t/<slug>/ still find the root-level sw.js.
    const swUrl = new URL("./sw.js", import.meta.url);
    // No explicit `scope`: it defaults to swUrl's own directory (the site
    // root), which is what we want regardless of which page registers it.
    navigator.serviceWorker.register(swUrl).catch(() => {});
  });
}
