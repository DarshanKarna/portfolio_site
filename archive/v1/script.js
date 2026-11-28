const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const motionButton = document.querySelector(".sound-toggle");
let motionEnabled = !reducedMotion;

const updateClock = () => {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  });
  document.querySelector("#time").textContent = formatter.format(now);
};
updateClock();
setInterval(updateClock, 1000);
document.querySelector("#year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

motionButton?.addEventListener("click", () => {
  motionEnabled = !motionEnabled;
  motionButton.setAttribute("aria-pressed", String(!motionEnabled));
  motionButton.textContent = `Motion: ${motionEnabled ? "on" : "off"}`;
  if (!motionEnabled) drawSignal(0, 0, true);
});

const canvas = document.querySelector("#signal-canvas");
const context = canvas.getContext("2d");
let pointer = { x: 0.5, y: 0.5 };

function drawSignal(timestamp = 0, pointerInfluence = 0, staticFrame = false) {
  const { width, height } = canvas;
  const t = staticFrame ? 0 : timestamp * 0.00055;
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#171716";
  context.fillRect(0, 0, width, height);
  context.strokeStyle = "rgba(229,228,217,.12)";
  context.lineWidth = 1;
  for (let i = 22; i < width; i += 44) { context.beginPath(); context.moveTo(i, 0); context.lineTo(i, height); context.stroke(); }
  for (let i = 22; i < height; i += 44) { context.beginPath(); context.moveTo(0, i); context.lineTo(width, i); context.stroke(); }
  const cx = width * (.5 + (pointer.x - .5) * pointerInfluence * .16);
  const cy = height * (.5 + (pointer.y - .5) * pointerInfluence * .16);
  const radius = 67;
  context.strokeStyle = "rgba(215,255,63,.85)";
  context.lineWidth = 1.5;
  context.beginPath(); context.arc(cx, cy, radius, 0, Math.PI * 2); context.stroke();
  context.strokeStyle = "rgba(182,140,255,.7)";
  context.setLineDash([5, 8]);
  context.beginPath(); context.arc(cx, cy, radius + 35, t, Math.PI * 1.68 + t); context.stroke();
  context.setLineDash([]);
  for (let i = 0; i < 3; i++) {
    const angle = t * (i + 1) * .7 + i * 2.08;
    const orbit = radius + 30 + i * 24;
    const x = cx + Math.cos(angle) * orbit;
    const y = cy + Math.sin(angle) * orbit * .48;
    context.fillStyle = i === 1 ? "#ff8f5b" : "#d7ff3f";
    context.beginPath(); context.arc(x, y, i === 1 ? 5 : 3, 0, Math.PI * 2); context.fill();
  }
  context.fillStyle = "#e5e4d9";
  context.font = "11px Fragment Mono, monospace";
  context.fillText("DARSHAN / SIGNAL", 22, 29);
  context.fillStyle = "#9c9a90";
  context.fillText("INPUT: POINTER", 22, height - 20);
  context.fillStyle = "#d7ff3f";
  context.font = "600 24px Archivo, sans-serif";
  context.fillText("KU // 04", cx - 42, cy + 8);
}

function animateSignal(timestamp) {
  drawSignal(timestamp, motionEnabled ? 1 : 0);
  if (motionEnabled) requestAnimationFrame(animateSignal);
}
canvas.addEventListener("pointermove", (event) => {
  const bounds = canvas.getBoundingClientRect();
  pointer = { x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height };
});
drawSignal(0, 0, true);
if (motionEnabled) requestAnimationFrame(animateSignal);

fetch("https://api.github.com/users/DarshanKarna")
  .then((response) => response.ok ? response.json() : Promise.reject())
  .then((profile) => {
    if (Number.isInteger(profile.public_repos)) document.querySelector("#repo-count").textContent = profile.public_repos;
  })
  .catch(() => {});
