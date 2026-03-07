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

let pendingPlays = 0;
let isPlaying = false;

function playNext() {
  if (isPlaying || pendingPlays <= 0) return;
  isPlaying = true;
  pendingPlays -= 1;

  audio.currentTime = 0;
  audio.play().catch(() => {
    fallbackLizardBeep();
    setTimeout(() => {
      isPlaying = false;
      playNext();
    }, 260);
  });
}

audio.addEventListener("ended", () => {
  isPlaying = false;
  playNext();
});

let easterTimer = null;
function triggerEaster() {
  if (!easter) return;
  if (easterTimer) clearTimeout(easterTimer);
  easter.classList.remove("show");
  easter.offsetWidth;
  easter.classList.add("show");
  easterTimer = setTimeout(() => easter.classList.remove("show"), 2000);
}

lizard.addEventListener("click", () => {
  lizard.classList.remove("pop");
  lizard.offsetWidth;
  lizard.classList.add("pop");

  pendingPlays += 1;
  const clicks = (Number(localStorage.getItem("lizard_clicks")) || 0) + 1;
  localStorage.setItem("lizard_clicks", String(clicks));
  if (clicks % 10 === 0) triggerEaster();
  playNext();
});
