/* The little walker: a 16×24 pixel boy in a Dhaka topi, daura-suruwal and
   waistcoat who lives on the street.
   - he walks along the bottom of the screen, and hops up onto anything
     that hangs: shop signs, the interest tags, the portrait frame, the
     tagline strip and the boards. Landing on a hanging sign swings it.
   - standing on a sign, he rides it: it scrolls, slides sideways down the
     street and swings with him on it. If it leaves the screen, he drops.
   - he goes his own way, unhurried: a short stroll every few seconds, now
     and then a hop onto a sign nearby or back down to the street
   - he greets each section once, and now and then says something you
     might not know
   Drawn on a tiny canvas, scaled up with crisp pixels. */

import { hangAngle, pushHang } from "./signs.js";
import { getLang, t, onLangChange } from "../ui/lang.js";

const PAL = {
  k: "#151412", // hair, outline
  s: "#b9733f", // skin
  S: "#8e5530", // skin shade
  r: "#c2241a", // topi red
  y: "#f3b70e", // topi yellow / button
  b: "#1e3a9e", // topi blue
  w: "#eceae3", // daura
  v: "#3a3833", // istakot (waistcoat)
  W: "#c9c5ba", // suruwal
  o: "#6b3a1e", // shoes
};

const HEAD = [
  "...kkkk.........",
  "...kyrbkkk......",
  "...krybryrkk....",
  "...kbrybyrbrk...",
  "...kkkkkkkkkk...",
  "....kksssssss...",
  "....kssssskss...",
  "....kssssssssS..",
  "....kssssssSs...",
  ".....kssssss....",
  "......SsS.......",
];
const BLINK_ROW = "....kssssssss...";
const BODY = [
  "....wwvvvvww....",
  "...wwwvvvvwww...",
  "...wwwvyvvwww...",
  "...wwwvvvvwww...",
  "...swwwwwwwws...",
  "....wwwwwwww....",
];
const LEGS = {
  idle: [
    ".....WWWWWW.....",
    ".....WWW.WWW....",
    ".....WW...WW....",
    ".....WW...WW....",
    ".....WW...WW....",
    ".....oo...oo....",
    "....ooo...ooo...",
  ],
  a: [
    ".....WWWWWW.....",
    "....WWW..WWW....",
    "...WW......WW...",
    "..WW........WW..",
    ".WW..........WW.",
    ".oo..........oo.",
    "oo...........ooo",
  ],
  b: [
    ".....WWWWWW.....",
    ".....WWWWWW.....",
    "......WWWW......",
    "......WW.WW.....",
    "......WW..WW....",
    "......oo..ooo...",
    ".....ooo........",
  ],
  c: [
    ".....WWWWWW.....",
    "....WWW..WWW....",
    "....WW....WW....",
    "...WW......WW...",
    "...WW......WW...",
    "...oo......oo...",
    "..ooo......ooo..",
  ],
  jump: [
    ".....WWWWWW.....",
    "....WWWWWWWW....",
    "....WW....WW....",
    "....oo....oo....",
    "................",
    "................",
    "................",
  ],
  // landing: knees bent
  land: [
    ".....WWWWWW.....",
    "....WWWWWWWW....",
    "...WW......WW...",
    "...WW......WW...",
    "...oo......oo...",
    "..ooo......ooo..",
    "................",
  ],
};
const WALK = ["a", "b", "c", "b"];
const W = 16;
const H = 24;
const FOOT_ROW = { idle: 23, a: 23, b: 23, c: 23, jump: 20, land: 22 };

function frame(legs, blink) {
  const head = HEAD.slice();
  if (blink) head[6] = BLINK_ROW;
  return [...head, ...BODY, ...LEGS[legs]];
}

/* things he says. Section lines play once, when that part of the street
   arrives; facts rotate every so often; shop lines play when he lands on
   that shop's sign. */
const LINES = {
  hero: ["नमस्ते!", "Namaste!"],
  about: ["म दर्शन।", "That's me."],
  work: ["पसल हेर्नुस्", "Browse the shops"],
  rates: ["औजार", "My tools"],
  write: ["चिठी पठाउनुस्!", "Write to me!"],
  poke: ["हजुर?", "Yes?"],
};
const FACTS = [
  ["थाहा छ?", "Nepal's flag is the only national flag that isn't a rectangle.", "नेपालको झन्डा आयत नभएको संसारकै एक मात्र राष्ट्रिय झन्डा हो।"],
  ["नेपाली समय", "Nepal runs on UTC+5:45, one of the few clocks set 45 minutes off the hour.", "नेपालको समय UTC+५:४५ हो, घण्टाभन्दा ४५ मिनेट फरक मिलाइएका थोरै घडीमध्ये एक।"],
  ["शिरोरेखा", "Devanagari letters hang from a top line called the shirorekha, like these signs from their cable.", "देवनागरी अक्षर शिरोरेखा भनिने माथिल्लो धर्साबाट झुन्डिन्छन्, यी बोर्ड तारबाट झुन्डिएजस्तै।"],
  ["विक्रम सम्वत्", "Nepal's calendar, Bikram Sambat, runs about 57 years ahead of the Gregorian one.", "नेपालको विक्रम सम्वत् ग्रेगोरियन पात्रोभन्दा झन्डै ५७ वर्ष अगाडि छ।"],
  ["सगरमाथा", "Everest's Nepali name is Sagarmatha, often read as 'forehead of the sky'.", "सगरमाथा नामको अर्थ प्रायः 'आकाशको शिर' भनेर बुझिन्छ।"],
  ["ढाका टोपी", "My topi is dhaka cloth. Palpa is famous for weaving it.", "मेरो टोपी ढाका कपडाको हो। पाल्पा यसको बुनाइका लागि प्रख्यात छ।"],
  ["नेपाली अङ्क", "Nepali has its own digits, ० to ९. The shop counter on the street uses them.", "नेपालीका आफ्नै अङ्क छन्, ० देखि ९ सम्म। सडकको पसल गन्तीले यिनैलाई चलाउँछ।"],
  ["काठमाडौं उपत्यका", "The Kathmandu Valley World Heritage Site is made of seven monument zones.", "काठमाडौं उपत्यकाको विश्व सम्पदा क्षेत्र सात स्मारक क्षेत्र मिलेर बनेको छ।"],
  ["धुलिखेल", "Kathmandu University's main campus is in Dhulikhel, about 30 km east of Kathmandu.", "काठमाडौं विश्वविद्यालयको मुख्य क्याम्पस काठमाडौंदेखि करिब ३० किमी पूर्व धुलिखेलमा छ।"],
  ["देवनागरी", "Nepali, Hindi and Marathi are all written in Devanagari.", "नेपाली, हिन्दी र मराठी सबै देवनागरीमा लेखिन्छन्।"],
  ["थाहा छ?", "YOLO stands for You Only Look Once: one pass over the image finds every object.", "YOLO भनेको You Only Look Once: तस्बिरमा एक पटक हेरेरै सबै वस्तु भेटिन्छन्।"],
  ["थाहा छ?", "LoRA fine-tunes a big model by training small low-rank matrices beside its frozen weights.", "LoRA ले ठूलो मोडेलको मूल तौल नछोई छेउमा साना लो-र्‍याङ्क म्याट्रिक्स तालिम दिएर फाइन-ट्युन गर्छ।"],
  ["थाहा छ?", "RAG lets a model look things up before it answers, instead of answering from memory alone.", "RAG ले मोडेललाई सम्झनाबाट मात्र होइन, पहिले खोजेर उत्तर दिन दिन्छ।"],
  ["थाहा छ?", "A Sobel filter finds edges by measuring how fast brightness changes across an image.", "Sobel फिल्टरले तस्बिरभरि चमक कति छिटो बदलिन्छ भनेर नापेर किनारा भेट्छ।"],
  ["थाहा छ?", "ASCII art swaps each patch of pixels for a character: @ and # for heavy, . and : for light.", "ASCII आर्टले पिक्सेलको हरेक टुक्रालाई एउटा अक्षरले बदल्छ: गाढाका लागि @ र #, हल्काका लागि . र :।"],
];
const SHOP_LINES = [
  ["दफा AI", "8,870 training examples from 1,073 legal documents went into this one.", "यसमा १,०७३ कानुनी कागजातका ८,८७० तालिम उदाहरण परेका छन्।"],
  ["आसन", "This shop sorts students into eight postures, from hand raising to sleeping.", "यो पसलले विद्यार्थीलाई हात उठाउनेदेखि सुत्नेसम्म आठ आसनमा छुट्याउँछ।"],
  ["राग", "Four lines of RAG-Lang replace a page of Python.", "RAG-Lang का चार लाइनले पाइथनको एक पेज बराबर काम गर्छन्।"],
  ["अक्षर चित्र", "This one turns your webcam into ASCII at 60 FPS.", "यसले तपाईंको वेबक्यामलाई ६० FPS मा ASCII बनाउँछ।"],
  ["क्रिकेट", "A Random Forest guessing Nepal's T20I results lives here.", "नेपालको T20I नतिजा अनुमान गर्ने Random Forest यहीँ बस्छ।"],
];
const PERCH_LINES = [
  ["माथिबाट राम्रो देखिन्छ", "Nice view from up here."],
  ["हिल्लियो!", "Wobbly!"],
  ["उफ्!", "Hup!"],
];

/* a sign or board he can stand on: its top edge, tilted with the sign */
function surface(el, hangEl, line = null) {
  // a board behind a shop shutter is out of reach until the shutter is up
  const shutter = el.closest(".has-shutter")?.querySelector(":scope > .shutter") ?? null;
  const onShutter = el.classList.contains("shutter__name");
  return {
    el,
    hang: hangEl,
    line,
    seen: false,
    shutter: onShutter ? null : shutter,
    // a shutter board rolled up out of its section is out of sight
    clip: onShutter ? el.closest(".has-shutter") : null,
  };
}

export function initWalker({ lenis, reduceMotion }) {
  const KEY = "walker-hidden";
  const toggle = document.querySelector("[data-walker-toggle]");
  const root = document.createElement("div");
  root.className = "walker";
  root.setAttribute("aria-hidden", "true");
  root.innerHTML = `<p class="walker__say"><span lang="ne"></span><span></span></p><canvas width="${W}" height="${H}"></canvas>`;
  document.body.append(root);

  const canvas = root.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const bubble = root.querySelector(".walker__say");
  const [sayNe, sayEn] = bubble.querySelectorAll("span");

  let hidden = localStorage.getItem(KEY) === "1";
  const applyHidden = () => {
    root.hidden = hidden;
    if (toggle) toggle.textContent = t(hidden ? "walkerShow" : "walkerHide");
  };
  applyHidden();
  onLangChange(applyHidden);
  toggle?.addEventListener("click", () => {
    hidden = !hidden;
    localStorage.setItem(KEY, hidden ? "1" : "0");
    applyHidden();
    if (!hidden) wake();
  });

  const sc = () => (window.innerWidth < 640 ? 3 : 5);
  const spriteW = () => W * sc();
  const spriteH = () => H * sc();
  const groundY = () => window.innerHeight - 6;
  // nothing to stand on under the top bar
  const ceiling = () => (window.innerWidth < 820 ? 96 : 74) + spriteH() * 0.55;

  /* ---------- the street's surfaces ---------- */
  const surfaces = [];
  document.querySelectorAll(".shopsign").forEach((el, i) => surfaces.push(surface(el, el, SHOP_LINES[i])));
  document.querySelectorAll(".tag").forEach((el) => surfaces.push(surface(el, el)));
  const frameEl = document.querySelector(".portrait__frame");
  if (frameEl) surfaces.push(surface(frameEl, frameEl.closest(".hang")));
  const ledger = document.querySelector(".ledger");
  if (ledger) surfaces.push(surface(ledger, ledger));
  for (const sel of [".hero__strip", ".ratelist", ".letter"]) {
    const el = document.querySelector(sel);
    if (el) surfaces.push(surface(el, null));
  }
  // the name board on each rolling shutter: he can ride it up
  document.querySelectorAll(".shutter__name").forEach((el) => surfaces.push(surface(el, null)));

  // top edge of a surface, right now, in viewport pixels
  const geom = (s) => {
    const r = s.el.getBoundingClientRect();
    if (!r.width || !r.height) return null;
    if (s.shutter && s.shutter.getBoundingClientRect().bottom > r.top - 4) return null;
    if (s.clip && r.top < s.clip.getBoundingClientRect().top + 4) return null;
    const deg = s.hang ? hangAngle(s.hang) : 0;
    if (!deg) return { x: r.left + r.width / 2, y: r.top, cos: 1, sin: 0, half: r.width / 2, left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    const t = (deg * Math.PI) / 180;
    const cos = Math.cos(t);
    const sin = Math.sin(t);
    // the board's own width and height, recovered from its rotated on-screen
    // box (works under zoom, where offset sizes are in unzoomed pixels)
    const c = Math.abs(cos);
    const sn = Math.abs(sin);
    const k = c * c - sn * sn;
    const h = (r.height * c - r.width * sn) / k;
    const w = (r.width * c - r.height * sn) / k;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    return { x: cx + (h / 2) * sin, y: cy - (h / 2) * cos, cos, sin, half: w / 2, left: r.left, right: r.right, top: r.top, bottom: r.bottom };
  };
  const pointOn = (g, u) => ({ x: g.x + u * g.cos, y: g.y + u * g.sin });
  const margin = () => spriteW() * 0.3;
  const standable = (g) =>
    g && g.y > ceiling() && g.y < groundY() - spriteH() * 0.5 && g.right > 0 && g.left < window.innerWidth && g.half > margin() + 4;
  // where along the edge a screen x lands, kept on the board
  const uAt = (g, x) => Math.max(-g.half + margin(), Math.min(g.half - margin(), (x - g.x) / g.cos));

  /* ---------- state ---------- */
  // feet position (centre bottom of the sprite), in viewport pixels
  let fx = Math.round(window.innerWidth * 0.12);
  let fy = groundY();
  let mode = "ground"; // ground | on | leap | fall
  let on = null; // surface he is standing on
  let u = 0; // where along it
  let leap = null; // { sx, sy, to, tu, tx, t, dur, peak }
  let vx = 0;
  let vy = 0;
  let facing = 1;
  let step = 0;
  let stepClock = 0;
  let blinkClock = 2.5;
  let blinking = 0;
  let pokeT = -1; // little hop on the spot
  let landT = 0;
  let scrollWalk = 0;
  let scrollDir = 1;

  // what he wants: a surface (or null for the ground) and a screen x
  let goal = { s: null, x: fx };
  let wanderAt = performance.now() + 4000;

  const draw = (legs, blink) => {
    const rows = frame(legs, blink);
    ctx.clearRect(0, 0, W, H);
    for (let r = 0; r < H; r++) {
      const row = rows[r];
      for (let c = 0; c < W; c++) {
        const ch = row[c];
        if (ch === ".") continue;
        ctx.fillStyle = PAL[ch];
        ctx.fillRect(c, r, 1, 1);
      }
    }
  };

  let bubbleW = 0;
  let bubbleH = 0;
  const place = (legs, bob = 0) => {
    const s = sc();
    canvas.style.width = W * s + "px";
    canvas.style.height = H * s + "px";
    const hop = pokeT >= 0 ? Math.sin(Math.min(1, pokeT / 0.42) * Math.PI) * 8 * s : 0;
    // feet sit on the surface: shift so the frame's lowest painted row touches it
    const left = Math.round(fx - (W * s) / 2);
    const top = Math.round(fy - (FOOT_ROW[legs] + 1) * s - hop - bob * s);
    root.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    canvas.style.transform = facing < 0 ? "scaleX(-1)" : "";
    // keep the speech bubble on screen
    if (bubbleW) {
      const half = bubbleW / 2;
      const dx = Math.max(8 + half - fx, Math.min(window.innerWidth - 8 - half - fx, 0));
      bubble.style.setProperty("--dx", Math.round(dx) + "px");
      // at the very top of the screen: speak from below instead
      bubble.classList.toggle("is-below", top - bubbleH - 14 < 4);
    }
  };

  /* ---------- speech ---------- */
  let sayTimer = 0;
  let saidAt = 0;
  const say = ([ne, enLine, neLine = ""], fact = false) => {
    if (hidden) return;
    // the Nepali kicker always shows; the line under it follows the switch
    const en = getLang() === "ne" ? neLine : enLine;
    sayNe.textContent = ne;
    sayEn.textContent = en;
    sayEn.hidden = !en;
    bubble.classList.toggle("is-fact", fact);
    bubble.classList.add("is-on");
    bubbleW = bubble.offsetWidth;
    bubbleH = bubble.offsetHeight;
    saidAt = performance.now();
    clearTimeout(sayTimer);
    const ms = Math.min(7000, Math.max(2600, 1400 + en.length * 55));
    sayTimer = setTimeout(() => bubble.classList.remove("is-on"), ms);
    place(currentLegs);
  };

  // facts, in a shuffled order, every 20 to 34 seconds
  const order = FACTS.map((_, i) => i).sort(() => Math.random() - 0.5);
  let factIx = 0;
  const factLoop = () => {
    setTimeout(() => {
      if (!hidden && !document.hidden && performance.now() - saidAt > 9000) {
        say(FACTS[order[factIx++ % order.length]], true);
      }
      factLoop();
    }, 20000 + Math.random() * 14000);
  };

  let currentLegs = "idle";

  // reduced motion: he stands still at the corner, still says hello on click
  if (reduceMotion) {
    draw("idle", false);
    place("idle");
    window.addEventListener("click", (e) => {
      const r = canvas.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) say(LINES.poke);
    });
    return;
  }

  // he goes his own way: no following the pointer or taps (see wander below)

  // scrolling: on the ground he walks on the spot; on a sign he rides it
  if (lenis) {
    lenis.on("scroll", ({ velocity }) => {
      if (Math.abs(velocity) > 0.4) {
        scrollDir = velocity > 0 ? 1 : -1;
        scrollWalk = 0.25;
      }
      wake();
    });
  } else {
    window.addEventListener("scroll", () => wake(), { passive: true });
  }

  // he never blocks the page: clicks pass through him, and only a click on
  // him that isn't on a link, button or field counts as a poke
  const hitsHim = (e) => {
    const r = canvas.getBoundingClientRect();
    return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };
  window.addEventListener("click", (e) => {
    if (hidden || !hitsHim(e) || e.target.closest("a, button, input, textarea, label, select, dialog")) return;
    if (pokeT < 0 && (mode === "ground" || mode === "on")) pokeT = 0;
    if (on?.hang) pushHang(on.hang, 26 * facing);
    say(LINES.poke);
    wake();
  });

  // a line for each street he arrives in
  const seen = new Set();
  const sections = { about: "#about", work: "#work", rates: "#rates", write: "#write" };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const key = e.target.dataset.walkerLine;
        if (seen.has(key)) continue;
        seen.add(key);
        say(LINES[key]);
      }
    },
    { threshold: 0.35 }
  );
  for (const [key, sel] of Object.entries(sections)) {
    const el = document.querySelector(sel);
    if (el) {
      el.dataset.walkerLine = key;
      io.observe(el);
    }
  }
  setTimeout(() => say(LINES.hero), 2600);
  factLoop();

  /* ---------- moves ---------- */
  const startLeap = (to, tx) => {
    let tu = 0;
    let ty = groundY();
    if (to) {
      const g = geom(to);
      if (!standable(g)) return false;
      tu = uAt(g, tx);
      const p = pointOn(g, tu);
      tx = p.x;
      ty = p.y;
    }
    const dist = Math.hypot(tx - fx, ty - fy);
    const rise = Math.max(0, fy - ty);
    leap = {
      sx: fx,
      sy: fy,
      to,
      tu,
      tx,
      dur: Math.min(0.85, 0.36 + dist / 1400),
      t: 0,
      peak: to ? rise * 0.35 + 46 : 34,
    };
    facing = tx >= fx ? 1 : -1;
    mode = "leap";
    on = null;
    return true;
  };

  const fallFrom = (dx) => {
    mode = "fall";
    on = null;
    vx = dx;
    vy = -60;
  };

  const land = (s, landU) => {
    landT = 0.14;
    if (s) {
      mode = "on";
      on = s;
      u = landU;
      if (s.hang) pushHang(s.hang, 30 * facing);
      // first time on a shop: say what's in it; otherwise sometimes a quip
      if (s.line && !s.seen) {
        s.seen = true;
        say(s.line, true);
      } else if (Math.random() < 0.18 && performance.now() - saidAt > 5000) {
        say(PERCH_LINES[Math.floor(Math.random() * PERCH_LINES.length)]);
      }
    } else {
      mode = "ground";
      on = null;
      fy = groundY();
    }
  };

  // he keeps to himself: every so often a short stroll, now and then a hop
  // onto a sign close by, or back down to the street
  const wander = (now) => {
    wanderAt = now + 6000 + Math.random() * 7000;
    const roll = Math.random();
    const minX = spriteW() / 2 + 6;
    const maxX = window.innerWidth - spriteW() / 2 - 6;
    // near an edge he turns back toward the middle
    const vw = window.innerWidth;
    const dir = () => (fx < vw * 0.25 ? 1 : fx > vw * 0.75 ? -1 : Math.random() < 0.5 ? -1 : 1);
    const stroll = () => dir() * (50 + Math.random() * 150);
    const near = surfaces
      .filter((x) => x !== on)
      .map((x) => ({ x, g: geom(x) }))
      .filter(({ g }) => standable(g) && Math.abs(g.x - fx) < 340 && Math.abs(g.y - fy) < window.innerHeight * 0.6);
    if (roll < 0.35 && near.length) {
      const { x, g } = near[Math.floor(Math.random() * near.length)];
      goal = { s: x, x: g.x + (Math.random() - 0.5) * g.half };
    } else if (roll < 0.45 && on) {
      goal = { s: null, x: Math.max(minX, Math.min(maxX, fx + stroll())) };
    } else {
      goal = { s: on, x: Math.max(minX, Math.min(maxX, fx + stroll())) };
    }
    wake();
  };

  let raf = 0;
  let prev = 0;
  function wake() {
    if (hidden) return;
    if (raf < 0) {
      clearTimeout(-raf);
      raf = 0;
    }
    if (raf) return;
    prev = performance.now();
    raf = requestAnimationFrame(tick);
  }

  const REACH = () => Math.min(520, window.innerWidth * 0.45);

  function tick(now) {
    if (hidden) {
      raf = 0;
      return;
    }
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;
    const minX = spriteW() / 2 + 6;
    const maxX = window.innerWidth - spriteW() / 2 - 6;

    if (now > wanderAt && (mode === "ground" || mode === "on")) wander(now);

    let walking = false;
    // an unhurried stroll
    const walkSpeed = (d) => Math.min(72, 34 + Math.abs(d) * 0.5);

    if (mode === "on") {
      const g = geom(on);
      if (!standable(g)) {
        // the sign left the screen (or slid under the top bar): drop off it
        fallFrom(0);
      } else {
        if (goal.s === on) {
          const want = uAt(g, goal.x);
          const d = want - u;
          if (Math.abs(d) > 3) {
            u += Math.sign(d) * Math.min(Math.abs(d), walkSpeed(d) * dt);
            facing = Math.sign(d);
            walking = true;
          }
        } else if (goal.s) {
          // hop across to another sign, or down to the street if it's too far
          const tg = geom(goal.s);
          if (!standable(tg)) goal = { s: on, x: fx };
          else {
            const p = pointOn(tg, uAt(tg, goal.x));
            if (Math.abs(p.x - fx) < REACH()) startLeap(goal.s, goal.x);
            else startLeap(null, fx + Math.sign(p.x - fx) * 140);
          }
        } else {
          const reach = REACH();
          startLeap(null, Math.max(minX, Math.min(maxX, Math.max(fx - reach, Math.min(fx + reach, goal.x)))));
        }
        if (mode === "on") {
          // a steep swing slides him downhill
          if (Math.abs(g.sin) > 0.11) u += g.sin * 140 * dt;
          if (Math.abs(u) > g.half - margin() * 0.4) fallFrom(Math.sign(u) * 90);
          else {
            const p = pointOn(g, u);
            fx = p.x;
            fy = p.y;
            if (fx < minX - 20 || fx > maxX + 20) fallFrom(0);
          }
        }
      }
    }

    if (mode === "ground") {
      fy = groundY();
      if (goal.s) {
        const g = geom(goal.s);
        if (!standable(g)) goal = { s: null, x: fx };
        else {
          const p = pointOn(g, uAt(g, goal.x));
          const dx = p.x - fx;
          if (Math.abs(dx) < Math.min(REACH(), 260) && fy - p.y < window.innerHeight * 0.85) startLeap(goal.s, goal.x);
          else {
            fx += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed(dx) * dt);
            facing = Math.sign(dx);
            walking = true;
          }
        }
      }
      if (mode === "ground" && !goal.s) {
        const dx = Math.max(minX, Math.min(maxX, goal.x)) - fx;
        if (Math.abs(dx) > 3) {
          fx += Math.sign(dx) * Math.min(Math.abs(dx), walkSpeed(dx) * dt);
          facing = Math.sign(dx);
          walking = true;
        }
      }
      if (scrollWalk > 0) {
        scrollWalk -= dt;
        if (!walking) facing = scrollDir;
        walking = true;
      }
    }

    if (mode === "leap") {
      leap.t += dt / leap.dur;
      const t = Math.min(1, leap.t);
      // the landing spot is live: the sign may be moving while he is in the air
      let ex = leap.tx;
      let ey = groundY();
      if (leap.to) {
        const g = geom(leap.to);
        if (standable(g)) {
          const p = pointOn(g, Math.max(-g.half + margin(), Math.min(g.half - margin(), leap.tu)));
          ex = p.x;
          ey = p.y;
        } else {
          leap.to = null;
        }
      }
      const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      fx = leap.sx + (ex - leap.sx) * e;
      fy = leap.sy + (ey - leap.sy) * t - leap.peak * 4 * t * (1 - t);
      if (t >= 1) {
        fx = ex;
        fy = ey;
        if (leap.to) land(leap.to, leap.tu);
        else if (ey >= groundY() - 1) land(null);
        else fallFrom(0);
        leap = null;
      }
    }

    if (mode === "fall") {
      const py = fy;
      vy += 2400 * dt;
      fy += vy * dt;
      fx += vx * dt;
      vx *= 0.98;
      // land on whatever is underneath
      let landed = false;
      if (vy > 0) {
        for (const s of surfaces) {
          const g = geom(s);
          if (!standable(g) || fx < g.left + margin() || fx > g.right - margin()) continue;
          const uu = uAt(g, fx);
          const p = pointOn(g, uu);
          if (py <= p.y + 2 && fy >= p.y) {
            fx = p.x;
            fy = p.y;
            land(s, uu);
            landed = true;
            break;
          }
        }
      }
      if (!landed && fy >= groundY()) land(null);
    }
    fx = Math.max(minX, Math.min(maxX, fx));

    // legs: about 10 steps a second
    if (walking) {
      stepClock += dt;
      if (stepClock > 0.1) {
        stepClock = 0;
        step = (step + 1) % WALK.length;
      }
    } else {
      step = 0;
    }

    blinkClock -= dt;
    if (blinkClock <= 0) {
      blinking = 0.12;
      blinkClock = 2.5 + Math.random() * 2.5;
    }
    if (blinking > 0) blinking -= dt;
    if (pokeT >= 0) {
      pokeT += dt;
      if (pokeT > 0.42) pokeT = -1;
    }
    if (landT > 0) landT -= dt;

    const legs =
      mode === "leap" || mode === "fall" || pokeT >= 0 ? "jump" : landT > 0 ? "land" : walking ? WALK[step] : "idle";
    currentLegs = legs;
    const tag = mode + (on ? ":" + surfaces.indexOf(on) : "");
    if (root.dataset.at !== tag) root.dataset.at = tag;
    draw(legs, blinking > 0);
    place(legs, walking && WALK[step] === "b" ? 1 : 0);

    const busy =
      walking || mode === "leap" || mode === "fall" || mode === "on" || pokeT >= 0 || landT > 0 || blinking > 0;
    if (document.hidden) {
      raf = 0;
      return;
    }
    raf = busy ? requestAnimationFrame(tick) : idleTick();
  }

  // idle on the ground: check back a few times a second (for blinking and
  // wandering) instead of every frame
  function idleTick() {
    const id = setTimeout(() => {
      prev = performance.now();
      raf = requestAnimationFrame(tick);
    }, 220);
    return -id;
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) wake();
  });
  window.addEventListener("resize", () => {
    if (mode === "ground") fy = groundY();
    wake();
  });

  draw("idle", false);
  place("idle");
  wake();
}
