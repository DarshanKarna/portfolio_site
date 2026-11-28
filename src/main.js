import "@fontsource/big-shoulders-display/800";
import "@fontsource/big-shoulders-display/900";
import "@fontsource/rozha-one/400";
import "@fontsource/hind/400";
import "@fontsource/hind/500";
import "@fontsource/hind/600";

import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/sections.css";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { paintHero } from "./motion/hero.js";
import { initSigns } from "./motion/signs.js";
import { initStreet } from "./motion/street.js";
import { initCases } from "./ui/case-dialog.js";
import { initContactForm } from "./ui/contact-form.js";
import { initWalker } from "./motion/walker.js";
import { initScrollUX } from "./motion/scroll-ux.js";
import { initDepth } from "./motion/depth.js";
import { initFit } from "./ui/fit.js";
import { initLang } from "./ui/lang.js";

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync */
let lenis = null;
if (!reduceMotion) {
  lenis = new Lenis({ lerp: 0.12, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id === "#top" ? 0 : document.querySelector(id);
      if (target === null) return;
      e.preventDefault();
      // a shop that locks while its shutter rolls: land with the shutter up
      const pin = target instanceof HTMLElement ? ScrollTrigger.getById("pin-" + target.id) : null;
      lenis.scrollTo(pin ? pin.end : target, { duration: 1.2 });
      if (id !== "#top") history.replaceState(null, "", id);
      if (target instanceof HTMLElement) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });
}

// words first: the fit and the pins measure the translated text
initLang();

// size sections to the screen before any pin measures them
initFit({ onChange: () => ScrollTrigger.refresh() });
paintHero({ reduceMotion });
initSigns({ lenis, reduceMotion });
initStreet({ reduceMotion });
initCases({ lenis });
initContactForm();
initScrollUX({ reduceMotion, lenis });
initDepth({ reduceMotion });
initWalker({ lenis, reduceMotion });

/* the top bar gets its own ink rail once the hero is gone */
const topbar = document.querySelector(".topbar");
ScrollTrigger.create({
  start: 140,
  onEnter: () => topbar.classList.add("is-stuck"),
  onLeaveBack: () => topbar.classList.remove("is-stuck"),
  onRefresh: (self) => topbar.classList.toggle("is-stuck", self.progress > 0),
});

/* which section are we on: the matching plate turns tin */
document.querySelectorAll(".plates .plate").forEach((plate) => {
  const section = document.querySelector(plate.getAttribute("href"));
  if (!section) return;
  ScrollTrigger.create({
    trigger: section,
    start: "top 45%",
    end: "bottom 45%",
    onToggle: (self) => {
      plate.classList.toggle("is-here", self.isActive);
      if (self.isActive) plate.setAttribute("aria-current", "location");
      else plate.removeAttribute("aria-current");
    },
  });
});

/* the dotted leaders on the rate list paint across once */
if (!reduceMotion) {
  document.querySelectorAll(".ratelist__group").forEach((group) => {
    gsap.fromTo(
      group.querySelectorAll("li i"),
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.04,
        scrollTrigger: { trigger: group, start: "top 85%", once: true },
      }
    );
  });
}

/* photo + CV slots: show them only once the files exist */
const img = document.querySelector(".portrait__img");
if (img) {
  const show = () => {
    if (img.naturalWidth) img.hidden = false;
  };
  if (img.complete) show();
  else img.addEventListener("load", show, { once: true });
}
fetch("/cv.pdf", { method: "HEAD" })
  .then((r) => {
    if (r.ok && (r.headers.get("content-type") || "").includes("pdf")) {
      document.querySelector(".cv-slot").hidden = false;
    }
  })
  .catch(() => {});

document.getElementById("year").textContent = String(new Date().getFullYear());

ScrollTrigger.sort();
window.addEventListener("load", () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
