/* Case studies open in native <dialog>s: focus is trapped and Esc works for
   free. We add a scale + opacity entrance and a faster exit. */
export function initCases({ lenis }) {
  let lastTrigger = null;
  const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const open = (dlg, trigger) => {
    lastTrigger = trigger;
    lenis?.stop();
    dlg.showModal();
    dlg.scrollTop = 0;
    requestAnimationFrame(() => dlg.classList.add("is-open"));
  };

  const close = (dlg) => {
    if (!dlg.open || dlg.classList.contains("is-closing")) return;
    dlg.classList.add("is-closing");
    dlg.classList.remove("is-open");
    const done = () => {
      dlg.classList.remove("is-closing");
      dlg.close();
      lenis?.start();
      lastTrigger?.focus({ preventScroll: true });
    };
    reduce() ? done() : setTimeout(done, 170);
  };

  document.querySelectorAll("[data-case]").forEach((btn) => {
    const dlg = document.getElementById(btn.dataset.case);
    if (dlg) btn.addEventListener("click", () => open(dlg, btn));
  });

  document.querySelectorAll("dialog.case").forEach((dlg) => {
    dlg.setAttribute("data-lenis-prevent", "");
    dlg.addEventListener("cancel", (e) => {
      e.preventDefault();
      close(dlg);
    });
    dlg.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => close(dlg)));
    // a click on the dimmed street behind the sign closes it
    dlg.addEventListener("click", (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) close(dlg);
    });
  });
}
