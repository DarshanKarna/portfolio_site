import { gsap } from "gsap";

/* The sign paints itself: each line is brushed on left to right, the
   tagline strip is laid across, then the small print appears and the
   portrait, knocked by the painter, swings back to rest. */
export function paintHero({ reduceMotion }) {
  const root = document.documentElement;
  const dev = document.querySelector(".hero__dev");
  const lat = document.querySelector(".hero__lat");
  const strip = document.querySelector(".hero__strip");
  const foot = document.querySelector(".hero__foot");
  const portrait = document.querySelector(".portrait");

  if (reduceMotion || !dev) {
    root.classList.remove("pre-paint");
    return;
  }

  const brush = { clipPath: "inset(-15% 100% -25% 0)" };
  const done = { clipPath: "inset(-15% 0% -25% 0)" };

  gsap.set([dev, lat], brush);
  gsap.set(strip, { clipPath: "inset(0 100% 0 0)" });
  gsap.set(foot, { opacity: 0, y: 12 });
  root.classList.remove("pre-paint");

  const tl = gsap.timeline({ delay: 0.15, defaults: { ease: "power3.inOut" } });
  tl.to(dev, { ...done, duration: 1.05 })
    .to(lat, { ...done, duration: 0.85 }, "-=0.55")
    .to(strip, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power2.inOut" }, "-=0.45")
    .to(foot, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.3")
    .fromTo(portrait, { rotation: -12 }, { rotation: 0, duration: 1.8, ease: "elastic.out(1, 0.3)" }, 0.2)
    .add(() => gsap.set([dev, lat, strip, portrait], { clearProps: "clipPath,transform" }));
}
