import { gsap } from "gsap";

/* Depth, in the street's own terms: things farther away move slower.
   - behind the shops, a row of Kathmandu rooftops (stacked houses with
     water tanks, a tiered temple, a stupa) slides past at under half the
     street's speed
   - in front, a string of prayer flags crosses faster than the shops
   - on the hero, the painted name floats a few pixels off the board,
     following the pointer
   All flat enamel: one paint per layer, no gradients, no blur. */
export function initDepth({ reduceMotion }) {
  if (reduceMotion) return;
  heroFloat();

  const pin = document.querySelector(".work__pin");
  const street = document.querySelector(".street");
  const track = document.querySelector(".street__track");
  if (!pin || !street || !track) return;

  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px)", () => {
    const back = document.createElement("div");
    back.className = "skyline";
    back.setAttribute("aria-hidden", "true");
    const front = document.createElement("div");
    front.className = "flags";
    front.setAttribute("aria-hidden", "true");
    pin.prepend(back);
    street.append(front);

    const BACK = 0.42;
    const FRONT = 1.3;
    const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    const build = () => {
      const vw = window.innerWidth;
      // the skyline is drawn 240 high and shown at 150–240px, so draw it wider to match
      const shown = Math.min(240, Math.max(150, window.innerHeight * 0.26));
      back.innerHTML = skyline(Math.ceil(((vw + distance() * BACK + 160) * 240) / shown));
      front.innerHTML = flags(Math.ceil(vw + distance() * FRONT + 160));
    };
    build();
    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(build, 200);
    };
    window.addEventListener("resize", onResize);

    const setBack = gsap.quickSetter(back, "x", "px");
    const setFront = gsap.quickSetter(front, "x", "px");
    const follow = () => {
      const x = gsap.getProperty(track, "x");
      setBack(x * BACK);
      setFront(x * FRONT);
    };
    let ticking = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ticking) gsap.ticker.add(follow);
      if (!e.isIntersecting && ticking) gsap.ticker.remove(follow);
      ticking = e.isIntersecting;
    });
    io.observe(pin);

    return () => {
      io.disconnect();
      gsap.ticker.remove(follow);
      window.removeEventListener("resize", onResize);
      back.remove();
      front.remove();
    };
  });
}

function heroFloat() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const hero = document.querySelector(".hero");
  if (!hero) return;
  // nearer layers move more
  const layers = [
    [".hero__dev", 14],
    [".hero__lat", 9],
    [".hero__strip", 4],
  ]
    .map(([sel, depth]) => {
      const el = hero.querySelector(sel);
      if (!el) return null;
      return {
        depth,
        x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
      };
    })
    .filter(Boolean);
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    for (const l of layers) {
      l.x(-nx * l.depth);
      l.y(-ny * l.depth * 0.6);
    }
  });
  hero.addEventListener("pointerleave", () => {
    for (const l of layers) {
      l.x(0);
      l.y(0);
    }
  });
}

/* a seeded random so the skyline is the same street every visit */
function rng(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function skyline(width) {
  const H = 240;
  const r = rng(977);
  const body = [];
  const holes = [];
  let x = -10;
  let n = 0;
  while (x < width) {
    n++;
    const kind = n % 9 === 4 ? "temple" : n % 13 === 8 ? "stupa" : "house";
    if (kind === "temple") {
      // a tiered pagoda on a stepped plinth
      const w = 150;
      const cx = x + w / 2;
      body.push(`<rect x="${x}" y="${H - 22}" width="${w}" height="22"/>`);
      body.push(`<rect x="${x + 16}" y="${H - 38}" width="${w - 32}" height="18"/>`);
      let y = H - 38;
      const tiers = [
        [58, 34, 28],
        [44, 28, 24],
        [30, 22, 20],
      ];
      for (const [half, wall, roof] of tiers) {
        body.push(`<rect x="${cx - half * 0.55}" y="${y - wall}" width="${half * 1.1}" height="${wall}"/>`);
        y -= wall;
        body.push(`<path d="M${cx - half - 10} ${y + 4}L${cx - half * 0.5} ${y - roof}H${cx + half * 0.5}L${cx + half + 10} ${y + 4}Z"/>`);
        y -= roof - 2;
        holes.push(`<rect x="${cx - 5}" y="${y + roof + 8}" width="10" height="${wall - 14}"/>`);
      }
      body.push(`<path d="M${cx - 5} ${y}L${cx} ${y - 26}L${cx + 5} ${y}Z"/>`);
      x += w + 18;
      continue;
    }
    if (kind === "stupa") {
      const w = 170;
      const cx = x + w / 2;
      body.push(`<rect x="${x}" y="${H - 18}" width="${w}" height="18"/>`);
      body.push(`<path d="M${cx - 66} ${H - 18}A66 58 0 0 1 ${cx + 66} ${H - 18}Z"/>`);
      body.push(`<rect x="${cx - 16}" y="${H - 98}" width="32" height="24"/>`);
      body.push(`<path d="M${cx - 13} ${H - 98}L${cx} ${H - 168}L${cx + 13} ${H - 98}Z"/>`);
      holes.push(`<rect x="${cx - 9}" y="${H - 90}" width="7" height="4"/><rect x="${cx + 2}" y="${H - 90}" width="7" height="4"/>`);
      x += w + 14;
      continue;
    }
    // a stacked concrete house: storeys, windows, a water tank on the roof
    const w = Math.round(64 + r() * 70);
    const floors = 2 + Math.floor(r() * 4);
    const fh = 34;
    const h = floors * fh + 8;
    const top = H - h;
    body.push(`<rect x="${x}" y="${top}" width="${w}" height="${h}"/>`);
    if (r() < 0.6) {
      const tx = x + 8 + r() * (w - 34);
      body.push(`<rect x="${tx}" y="${top - 20}" width="20" height="20" rx="4"/>`);
    }
    if (r() < 0.45) body.push(`<rect x="${x + 4}" y="${top - 9}" width="${w - 8}" height="3"/>`);
    const cols = Math.max(1, Math.floor((w - 12) / 26));
    const gap = (w - cols * 14) / (cols + 1);
    for (let f = 0; f < floors; f++) {
      for (let c = 0; c < cols; c++) {
        if (r() < 0.2) continue;
        holes.push(`<rect x="${(x + gap + c * (14 + gap)).toFixed(1)}" y="${top + 10 + f * fh}" width="14" height="17"/>`);
      }
    }
    x += w + Math.round(r() * 10);
  }
  return `<svg width="${width}" height="${H}" viewBox="0 0 ${width} ${H}" preserveAspectRatio="xMinYMax meet"><g class="skyline__body">${body.join("")}</g><g class="skyline__holes">${holes.join("")}</g></svg>`;
}

function flags(width) {
  const H = 70;
  const span = 460;
  const sag = 26;
  const paints = ["blue", "tin", "red", "green", "yellow"];
  let path = "";
  const items = [];
  let k = 0;
  for (let x0 = 0; x0 < width; x0 += span) {
    const x1 = x0 + span;
    path += `M${x0} 4Q${x0 + span / 2} ${4 + sag * 2} ${x1} 4`;
    for (let f = 14; f < span - 14; f += 30) {
      const t = f / span;
      // a point on the quadratic, and its slope
      const y = 4 + 2 * (1 - t) * t * sag * 2;
      const slope = (2 * (1 - 2 * t) * sag * 2) / span;
      const deg = (Math.atan(slope) * 180) / Math.PI;
      items.push(`<rect class="flag flag--${paints[k++ % 5]}" x="${(x0 + f - 10).toFixed(1)}" y="${y.toFixed(1)}" width="20" height="22" transform="rotate(${deg.toFixed(1)} ${(x0 + f).toFixed(1)} ${y.toFixed(1)})"/>`);
    }
  }
  return `<svg width="${width}" height="${H}" viewBox="0 0 ${width} ${H}"><path class="flags__line" d="${path}"/>${items.join("")}</svg>`;
}
