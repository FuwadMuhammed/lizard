const lizard = document.getElementById("lizard");
const easter = document.getElementById("easter");
const audio = new Audio("lizard.mp3");
audio.preload = "auto";

function fallbackLizardBeep() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = "triangle";
  o.frequency.setValueAtTime(180, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.12);
  g.gain.setValueAtTime(0.001, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.35, ctx.currentTime + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
  o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.24);
}

let easterTimer = null;
function triggerEaster() {
  if (!easter) return;
  if (easterTimer) clearTimeout(easterTimer);
  easter.classList.remove("show");
  easter.offsetWidth;
  easter.classList.add("show");
  easterTimer = setTimeout(() => easter.classList.remove("show"), 2000);
}

lizard.addEventListener("pointerdown", () => {
  lizard.classList.add("is-pressed");
});

function release() {
  lizard.classList.remove("is-pressed");
}
lizard.addEventListener("pointerup", release);
lizard.addEventListener("pointerleave", release);
lizard.addEventListener("pointercancel", release);

let clicks = 0;
lizard.addEventListener("click", () => {
  clicks += 1;
  if (clicks % 10 === 0) triggerEaster();

  audio.currentTime = 0;
  audio.play().catch(fallbackLizardBeep);
});
