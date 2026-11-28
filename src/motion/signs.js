/* Hanging signs on damped springs.
   Scroll and the pointer push them; a low damping ratio lets them swing a
   couple of times before settling, like tin on a wire. Only transform is
   written, and only for signs on screen. */

const STIFFNESS = 55;
const DAMPING = 3.6; // damping ratio ≈ 0.24
const MAX_DEG = 9;

/* other modules (the walker) can read a sign's angle and give it a shove */
let api = { angle: () => 0, push: () => {} };
export const hangAngle = (el) => api.angle(el);
export const pushHang = (el, impulse) => api.push(el, impulse);

export function initSigns({ lenis, reduceMotion }) {
  if (reduceMotion) return;
  const els = [...document.querySelectorAll(".hang")];
  if (!els.length) return;

  const bodies = els.map((el, i) => ({
    el,
    a: 0,
    v: 0,
    visible: false,
    // slightly different weights so the street doesn't swing in unison
    mass: 0.85 + ((i * 37) % 30) / 100,
  }));
  const byEl = new Map(bodies.map((b) => [b.el, b]));

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const b = byEl.get(e.target);
        if (b) b.visible = e.isIntersecting;
      }
      wake();
    },
    { rootMargin: "120px" }
  );
  bodies.forEach((b) => io.observe(b.el));

  const push = (b, impulse) => {
    b.v += impulse / b.mass;
    wake();
  };
  api = {
    angle: (el) => byEl.get(el)?.a ?? 0,
    push: (el, impulse) => {
      const b = byEl.get(el);
      if (b) push(b, impulse);
    },
  };

  // scroll: changes in velocity jolt the signs, like a gust down the street
  if (lenis) {
    let last = 0;
    lenis.on("scroll", ({ velocity }) => {
      const dv = velocity - last;
      last = velocity;
      if (Math.abs(dv) < 0.05) return;
      for (const b of bodies) if (b.visible) push(b, -dv * 0.9);
    });
  }

  // pointer: brushing past a sign nudges it in the direction of travel
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  for (const b of bodies) {
    if (finePointer) {
      b.el.addEventListener("pointermove", (e) => push(b, e.movementX * 0.35));
      b.el.addEventListener("pointerenter", (e) => push(b, (e.movementX || 4) * 0.8));
    }
    b.el.addEventListener("pointerdown", () => push(b, 22));
  }

  // keyboard focus inside a shop swings its sign gently
  document.querySelectorAll(".shop").forEach((shop) => {
    const b = byEl.get(shop.querySelector(".hang"));
    if (b) shop.addEventListener("focusin", () => push(b, 18));
  });

  let raf = 0;
  let prev = 0;
  function wake() {
    if (raf) return;
    prev = performance.now();
    raf = requestAnimationFrame(step);
  }
  function step(now) {
    const dt = Math.min(0.032, (now - prev) / 1000);
    prev = now;
    let moving = false;
    for (const b of bodies) {
      if (b.a === 0 && b.v === 0) continue;
      const acc = (-STIFFNESS * b.a - DAMPING * b.v) / b.mass;
      b.v += acc * dt;
      b.a += b.v * dt;
      if (b.a > MAX_DEG) { b.a = MAX_DEG; b.v *= -0.4; }
      if (b.a < -MAX_DEG) { b.a = -MAX_DEG; b.v *= -0.4; }
      if (Math.abs(b.a) < 0.01 && Math.abs(b.v) < 0.02) {
        b.a = 0;
        b.v = 0;
        b.el.style.transform = "";
      } else {
        moving = true;
        if (b.visible) b.el.style.transform = `rotate(${b.a.toFixed(3)}deg)`;
      }
    }
    raf = moving ? requestAnimationFrame(step) : 0;
  }
}
