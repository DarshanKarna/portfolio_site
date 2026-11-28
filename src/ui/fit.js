/* One screen per section, on any desktop height.
   The CSS already sizes type and spacing from the screen height; on very
   short screens (a laptop at 150% display scaling, say) a section can still
   come out taller than the screen. When that happens, its contents are
   zoomed down just enough to fit, never up. Phones and narrow windows
   scroll normally. */
const DESKTOP = "(min-width: 900px) and (min-height: 560px)";

export function initFit({ onChange } = {}) {
  const mq = window.matchMedia(DESKTOP);
  const sections = [...document.querySelectorAll(".field")];

  const fit = () => {
    let changed = false;
    for (const section of sections) {
      const kids = [...section.children].filter((c) => !c.classList.contains("shutter"));
      if (!kids.length) continue;
      const before = kids[0].style.zoom;
      for (const k of kids) k.style.zoom = "";
      if (!mq.matches) {
        if (before) changed = true;
        continue;
      }
      const st = getComputedStyle(section);
      // the last screen shares the viewport with the footer
      const footer = section === sections[sections.length - 1] ? document.querySelector("footer")?.offsetHeight ?? 0 : 0;
      const room = window.innerHeight - footer - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom);
      const top = kids[0].getBoundingClientRect().top;
      const bottom = kids[kids.length - 1].getBoundingClientRect().bottom;
      const need = bottom - top;
      const z = need > room ? Math.max(0.72, Math.floor((room / need) * 1000) / 1000) : 1;
      if (z < 1) for (const k of kids) k.style.zoom = String(z);
      if (String(z < 1 ? z : "") !== String(before || "")) changed = true;
    }
    if (changed) onChange?.();
  };

  fit();
  let t = 0;
  window.addEventListener("resize", () => {
    clearTimeout(t);
    t = setTimeout(fit, 150);
  });
  document.fonts?.ready.then(fit);
  window.addEventListener("load", fit);
}
