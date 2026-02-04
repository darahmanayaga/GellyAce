// ================= ELEMENTS =================
const landing = document.getElementById("landing");
const app = document.getElementById("app");
const startWithMusic = document.getElementById("startWithMusic");
const startNoMusic = document.getElementById("startNoMusic");

const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");

const revealBtn = document.getElementById("revealBtn");
const proposal = document.getElementById("proposal");

const softBtn = document.getElementById("softBtn");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

const planModal = document.getElementById("planModal");
const closePlan = document.getElementById("closePlan");
const donePlan = document.getElementById("donePlan");

const confetti = document.getElementById("confetti");

// ================= TIMESTAMP =================
(function setStamp(){
  const now = new Date();
  const stamp =
    now.toLocaleDateString() +
    " • " +
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const el = document.getElementById("stamp");
  if (el) el.textContent = stamp;
})();

// ================= LANDING LOGIC =================
function enterApp(){
  landing.classList.add("hidden");
  app.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

// start WITH music
startWithMusic?.addEventListener("click", async () => {
  enterApp();
  try {
    await bgm.play();
    musicBtn.textContent = "♫ Music ON";
  } catch {
    musicBtn.textContent = "♫ Could not play (tap again)";
  }
});

// start WITHOUT music
startNoMusic?.addEventListener("click", () => {
  enterApp();
  bgm.pause();
  musicBtn.textContent = "♫ Tap to play music";
});

// ================= MUSIC TOGGLE =================
musicBtn?.addEventListener("click", async () => {
  try {
    if (bgm.paused) {
      await bgm.play();
      musicBtn.textContent = "♫ Music ON";
    } else {
      bgm.pause();
      musicBtn.textContent = "♫ Music OFF";
    }
  } catch {
    musicBtn.textContent = "♫ Could not play (tap again)";
  }
});

// ================= PROPOSAL REVEAL =================
revealBtn?.addEventListener("click", () => {
  proposal.classList.remove("hidden");
});

// ================= SOFT BUTTON =================
softBtn?.addEventListener("click", () => {
  const lines = [
    "Okay… deep breath 😮‍💨",
    "I’m nervous huhu 🥹",
    "Promise you’ll say yes? 🙈"
  ];
  softBtn.textContent = lines[Math.floor(Math.random() * lines.length)];
});

// ================= YES / NO =================
yesBtn?.addEventListener("click", () => {
  response.textContent = "YAY!!! 💞";
  planModal.classList.add("show");
  launchConfetti();
});

// ---------- FAST DODGING NO BUTTON ----------
function dodgeNoFast(){
  // snap movement
  noBtn.style.transition = "transform 0.08s linear";

  // big unpredictable jumps
  const x = (Math.random() * 260) - 130;
  const y = (Math.random() * 120) - 60;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// dodge instantly on hover
noBtn?.addEventListener("mouseenter", dodgeNoFast);

// dodge repeatedly while hovering
noBtn?.addEventListener("mousemove", dodgeNoFast);

// dodge on touch (mobile)
noBtn?.addEventListener("touchstart", (e) => {
  e.preventDefault();
  dodgeNoFast();
}, { passive: false });

// ================= PLAN MODAL CLOSE =================
function closeModal(){
  planModal.classList.remove("show");
}

closePlan?.addEventListener("click", closeModal);
donePlan?.addEventListener("click", closeModal);

// close when clicking outside modal card
planModal?.addEventListener("click", (e) => {
  if (e.target === planModal) closeModal();
});

// ESC key closes modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && planModal.classList.contains("show")) {
    closeModal();
  }
});

// ================= CONFETTI =================
function launchConfetti(){
  confetti.innerHTML = "";

  const emojis = ["💖", "✨", "⚜️"];
  for (let i = 0; i < 60; i++) {
    const s = document.createElement("span");
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.animationDuration = (2 + Math.random() * 2) + "s";
    s.style.fontSize = (14 + Math.random() * 14) + "px";
    confetti.appendChild(s);
  }

  confetti.classList.add("show");
  setTimeout(() => confetti.classList.remove("show"), 3000);
}