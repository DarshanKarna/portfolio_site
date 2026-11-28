import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* How moving through the page should feel:
   - each shop (section) opens like a Kathmandu shutter rolling up as you
     arrive, tied to your scroll so it reverses when you go back; on desktop
     the section locks full-screen while its shutter rolls
   - the hero sign eases back as you leave it, so the page hands off instead
     of just sliding away
   - a painted progress strip under the top bar says how far down the
     street you are
   - the street counts its shops as you walk past them */
export function initScrollUX({ reduceMotion, lenis }) {
  progressStrip();
  streetCounter();
  if (reduceMotion) return;
  shutters(lenis);
  heroHandoff();
}

const PINNED = "(min-width: 900px) and (min-height: 560px)";
const FLOWING = "(max-width: 899px), (max-height: 559px)";

function shutters(lenis) {
  // refreshPriority: pins are measured top to bottom (the street sits between About and Tools)
  const shops = [
    { sel: "#about", ne: "परिचय", en: "About", tone: "green", prio: 4 },
    { sel: "#rates", ne: "रेट लिस्ट", en: "Tools", tone: "red", prio: 2 },
    { sel: "#write", ne: "चिठी", en: "Write to me", tone: "blue", prio: 1 },
  ];
  const made = [];
  for (const s of shops) {
    const section = document.querySelector(s.sel);
    if (!section) continue;
    section.classList.add("has-shutter");
    const shutter = document.createElement("div");
    shutter.className = `shutter shutter--${s.tone}`;
    shutter.setAttribute("aria-hidden", "true");
    shutter.innerHTML = `<span class="shutter__name"><span lang="ne">${s.ne}</span><span>${s.en}</span></span><span class="shutter__bar"><i></i><i></i></span>`;
    section.prepend(shutter);
    made.push({ ...s, section, shutter });
  }

  const pins = [];
  const mm = gsap.matchMedia();
  // desktop: the shop arrives with its shutter down, locks full-screen, and
  // the shutter rolls up as you keep scrolling, like the street
  mm.add(PINNED, () => {
    for (const { section, shutter, prio } of made) {
      const tween = gsap.fromTo(
        shutter,
        { yPercent: 0 },
        {
          yPercent: -101,
          ease: "power1.inOut",
          scrollTrigger: {
            id: "pin-" + section.id,
            trigger: section,
            start: "top top",
            end: "+=70%",
            pin: true,
            scrub: 0.4,
            anticipatePin: 1,
            refreshPriority: prio,
          },
        }
      );
      pins.push(tween.scrollTrigger);
    }
    return () => pins.splice(0);
  });
  settle(lenis, pins);
  // phones and short windows: sections are taller than the screen, so the
  // shutter simply rolls up as the section arrives
  mm.add(FLOWING, () => {
    for (const { section, shutter } of made) {
      gsap.fromTo(
        shutter,
        { yPercent: 0 },
        {
          yPercent: -101,
          ease: "power1.in",
          scrollTrigger: { trigger: section, start: "top 92%", end: "top 30%", scrub: 0.4 },
        }
      );
    }
  });
}

/* never leave a shop half open: if scrolling comes to rest while a section
   is locked with its shutter part-way, finish the roll the way you were
   going (open when heading down, closed when heading back up) */
function settle(lenis, pins) {
  if (!lenis) return;
  let dir = 1;
  let t = 0;
  const check = () => {
    const y = lenis.scroll;
    for (const st of pins) {
      if (y > st.start + 2 && y < st.end - 2) {
        lenis.scrollTo(dir > 0 ? st.end : st.start, {
          duration: 0.55,
          easing: (x) => 1 - Math.pow(1 - x, 3),
        });
        return;
      }
    }
  };
  lenis.on("scroll", ({ direction }) => {
    if (direction) dir = direction;
    clearTimeout(t);
    t = setTimeout(check, 160);
  });
}

function heroHandoff() {
  const board = document.querySelector(".hero__board");
  const name = document.querySelector(".hero__name");
  if (!board) return;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.3 },
  });
  tl.to(board, { scale: 0.94, yPercent: 6, ease: "none" }, 0).to(name, { yPercent: -18, ease: "none" }, 0);
}

function progressStrip() {
  const bar = document.querySelector(".progress i");
  if (!bar) return;
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      bar.style.transform = `scaleX(${self.progress.toFixed(4)})`;
    },
  });
}

function streetCounter() {
  const out = document.querySelector(".street-count__now");
  const track = document.querySelector(".street__track");
  const work = document.querySelector(".work");
  const shops = document.querySelectorAll(".shop");
  if (!out || !track || !work || !shops.length) return;
  const ne = (n) => String(n).padStart(2, "0").replace(/[0-9]/g, (d) => "०१२३४५६७८९"[d]);
  let current = -1;
  // how far along the street you have walked, read from the track itself
  const update = () => {
    const distance = track.scrollWidth - document.documentElement.clientWidth;
    if (distance <= 0) return;
    const x = -gsap.getProperty(track, "x");
    const p = Math.min(1, Math.max(0, x / distance));
    const i = Math.round(p * (shops.length - 1));
    if (i !== current) {
      current = i;
      out.textContent = ne(i + 1);
    }
  };
  let on = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) gsap.ticker.add(update);
    if (!e.isIntersecting && on) gsap.ticker.remove(update);
    on = e.isIntersecting;
  }).observe(work);
}
