import { gsap } from "gsap";

/* Desktop: the street is pinned and you walk past the shops sideways.
   Small screens or reduced motion: the signs simply stack. */
export function initStreet({ reduceMotion }) {
  if (reduceMotion) return;
  const section = document.querySelector(".work");
  const track = document.querySelector(".street__track");
  if (!section || !track) return;

  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    const rail = section.querySelector(".rail");
    const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    // the overhead cables are as long as the street and travel with it
    const sizeRail = () => {
      if (rail) rail.style.width = Math.max(track.scrollWidth, window.innerWidth) + "px";
    };
    sizeRail();
    const tween = gsap.to([track, rail].filter(Boolean), {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        refreshPriority: 3,
        onRefreshInit: sizeRail,
      },
    });

    // keyboard users: focusing a shop scrolls the page so that shop is on screen
    const onFocus = (e) => {
      const shop = e.target.closest(".shop");
      const st = tween.scrollTrigger;
      if (!shop || !st || !distance() || !e.target.matches(":focus-visible")) return;
      const want = shop.offsetLeft - window.innerWidth * 0.12;
      const progress = Math.min(1, Math.max(0, want / distance()));
      window.scrollTo({ top: st.start + (st.end - st.start) * progress, behavior: "instant" });
    };
    track.addEventListener("focusin", onFocus);
    return () => {
      track.removeEventListener("focusin", onFocus);
      if (rail) rail.style.width = "";
    };
  });
}
