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
    // the street holds still on the first shop after it locks and on the
    // last shop before it lets go, so neither end flashes past
    const hold = () => Math.round(window.innerHeight * 0.4);
    const movers = [track, rail].filter(Boolean);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + (distance() + hold() * 2),
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        refreshPriority: 3,
        onRefreshInit: sizeRail,
      },
    });
    // durations are in scroll pixels; the empty tweens are the holds
    tl.to({}, { duration: () => hold() })
      .to(movers, { x: () => -distance(), duration: () => Math.max(1, distance()) })
      .to({}, { duration: () => hold() });
    const tween = tl;

    // keyboard users: focusing a shop scrolls the page so that shop is on screen
    const onFocus = (e) => {
      const shop = e.target.closest(".shop");
      const st = tween.scrollTrigger;
      if (!shop || !st || !distance() || !e.target.matches(":focus-visible")) return;
      const want = shop.offsetLeft - window.innerWidth * 0.12;
      const along = Math.min(1, Math.max(0, want / distance()));
      window.scrollTo({ top: st.start + hold() + distance() * along, behavior: "instant" });
    };
    track.addEventListener("focusin", onFocus);
    return () => {
      track.removeEventListener("focusin", onFocus);
      if (rail) rail.style.width = "";
    };
  });
}
