// script.js

// elements
const landing = document.getElementById("landing");
const app = document.getElementById("app");
const startWithMusic = document.getElementById("startWithMusic");
const startNoMusic = document.getElementById("startNoMusic");

const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");

// ===== stamp =====
(function setStamp(){
  const now = new Date();
  const stamp = now.toLocaleDateString() + " • " +
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const el = document.getElementById("stamp");
  if (el) el.textContent = stamp;
})();

// ===== landing logic =====
function enterApp(){
  landing.classList.add("hidden");
  app.classList.remove("hidden");
  // scroll to top just in case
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
  // keep it paused
  bgm.pause();
  musicBtn.textContent = "♫ Tap to play music";
});

// ===== manual music toggle =====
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

// ===== reveal proposal =====
const revealBtn = document.getElementById("revealBtn");
const proposal = document.getElementById("proposal");

revealBtn?.addEventListener("click", () => {
  proposal.classList.remove("hidden");
});

// ===== soft button text =====
const softBtn = document.getElementById("softBtn");
softBtn?.addEventListener("click", () => {
  const lines = [
    "Okay… deep breath 😮‍💨",
    "I’m nervous huhu 🥹",
    "Promise you’ll say yes? 🙈"
  ];
  softBtn.textContent = lines[Math.floor(Math.random() * lines.length)];
});

// ===== yes / no =====
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");
const planModal = document.getElementById("planModal");

yesBtn?.addEventListener("click", () => {
  response.textContent = "YAY!!! 💞";
  planModal.classList.add("show");
  launchConfetti();
});

// playful dodge
noBtn?.addEventListener("mouseenter", () => {
  noBtn.style.transform = `translate(${Math.random()*120}px, ${Math.random()*40}px)`;
});

// ===== plan modal close =====
const closePlan = document.getElementById("closePlan");
const donePlan = document.getElementById("donePlan");

function closeModal(){
  planModal.classList.remove("show");
}

closePlan?.addEventListener("click", closeModal);
donePlan?.addEventListener("click", closeModal);

// close if clicking outside the card
planModal?.addEventListener("click", (e) => {
  if (e.target === planModal) closeModal();
});

// ESC close
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && planModal.classList.contains("show")) closeModal();
});

// ===== confetti =====
function launchConfetti(){
  const confetti = document.getElementById("confetti");
  confetti.innerHTML = "";

  const emojis = ["💖","✨","⚜️"];
  for(let i=0;i<60;i++){
    const s = document.createElement("span");
    s.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    s.style.left = Math.random()*100 + "vw";
    s.style.animationDuration = (2 + Math.random()*2) + "s";
    s.style.fontSize = (14 + Math.random()*14) + "px";
    confetti.appendChild(s);
  }

  confetti.classList.add("show");
  setTimeout(()=> confetti.classList.remove("show"), 3000);
}