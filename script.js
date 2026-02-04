// script.js

// ===== timestamp =====
(function setStamp(){
  const now = new Date();
  const stamp = now.toLocaleDateString() + " • " +
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const el = document.getElementById("stamp");
  if (el) el.textContent = stamp;
})();

// ===== music =====
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");

musicBtn?.addEventListener("click", async () => {
  try {
    await bgm.play();
    musicBtn.textContent = "♫ Music ON";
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
    "I’m nervous but happy 🥹",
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