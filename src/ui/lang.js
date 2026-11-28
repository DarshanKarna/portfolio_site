/* English / Nepali switch.
   - Elements with data-i18n="key" swap their content to TEXT[key].
   - Paired headings (.bi) show only the span in the current language.
   - Street signage (hero name, shop signs, shutters) stays bilingual, the
     way real Kathmandu signboards are.
   The choice is kept in localStorage and applied before first paint by the
   inline script in index.html. */
import { TEXT, ARIA, UI } from "../i18n/ne.js";

const KEY = "lang";
const listeners = new Set();
let lang = document.documentElement.lang === "ne" ? "ne" : "en";
let enTitle = "";

export const getLang = () => lang;
export const t = (key) => UI[lang][key] ?? UI.en[key] ?? key;
export const onLangChange = (fn) => listeners.add(fn);

function apply() {
  const root = document.documentElement;
  root.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const attr = el.dataset.i18nAttr; // e.g. "alt"
    if (attr) {
      if (el.dataset.en === undefined) el.dataset.en = el.getAttribute(attr) ?? "";
      el.setAttribute(attr, lang === "ne" ? TEXT[key] ?? el.dataset.en : el.dataset.en);
      return;
    }
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
    el.innerHTML = lang === "ne" ? TEXT[key] ?? el.dataset.en : el.dataset.en;
  });

  document.querySelectorAll("[aria-label]").forEach((el) => {
    if (el.dataset.ariaEn === undefined) el.dataset.ariaEn = el.getAttribute("aria-label");
    const en = el.dataset.ariaEn;
    el.setAttribute("aria-label", lang === "ne" ? ARIA[en] ?? en : en);
  });

  if (!enTitle) enTitle = document.title;
  document.title = lang === "ne" ? TEXT.title : enTitle;

  document.querySelectorAll("[data-lang-toggle]").forEach((b) => {
    b.querySelector(".lang__long").textContent = t("toggle");
    b.querySelector(".lang__short").textContent = t("toggleShort");
    b.setAttribute("lang", lang === "ne" ? "en" : "ne");
    b.setAttribute("aria-label", t("toggleLabel"));
    b.dataset.ariaEn = t("toggleLabel");
  });

  listeners.forEach((fn) => fn(lang));
  root.classList.remove("lang-pending");
}

export function initLang() {
  apply();
  document.querySelectorAll("[data-lang-toggle]").forEach((b) =>
    b.addEventListener("click", () => {
      lang = lang === "ne" ? "en" : "ne";
      try {
        localStorage.setItem(KEY, lang);
      } catch {}
      apply();
      // text length changed: let the one-screen fit and the pins re-measure
      window.dispatchEvent(new Event("resize"));
    })
  );
}
