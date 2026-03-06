const lizard = document.getElementById("lizard");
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

lizard.addEventListener("click", () => {
  lizard.classList.remove("pop");
  lizard.offsetWidth;
  lizard.classList.add("pop");

  audio.currentTime = 0;
  audio.play().catch(fallbackLizardBeep);
});
