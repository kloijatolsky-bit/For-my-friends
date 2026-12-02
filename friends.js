const LETTERS = {
  friend1: {
    password: "jojomamamiya",
    theme: "theme-girly",
    title: "Letter One",
    subtitle: "Enter your password to unlock your pink & blue letter.",
    viewId: "letter-friend1"
  },
  friend2: {
    password: "Marq",
    theme: "theme-fire",
    title: "Letter Two",
    subtitle: "Enter your password to unlock your fiery letter.",
    viewId: "letter-friend2"
  }
};

let selectedKey = null;

const views = document.querySelectorAll(".view");
const pwForm = document.getElementById("pw-form");
const pwInput = document.getElementById("pw-input");
const pwTitle = document.getElementById("pw-title");
const pwSubtitle = document.getElementById("pw-subtitle");
const errorMsg = document.getElementById("error-msg");
const passwordCard = document.getElementById("password-card");

function showView(viewId, themeClass = "theme-neutral") {
  views.forEach((v) => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
  document.body.className = themeClass;
}

// Handle Envelope Button Clicks
document.querySelectorAll(".env-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedKey = btn.dataset.target;
    const config = LETTERS[selectedKey];

    pwTitle.textContent = config.title;
    pwSubtitle.textContent = config.subtitle;
    pwInput.value = "";
    errorMsg.textContent = "";

    showView("password-view", config.theme);
    setTimeout(() => pwInput.focus(), 120);
  });
});

// Handle Password Submission
pwForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!selectedKey) return;

  const config = LETTERS[selectedKey];
  const entered = pwInput.value.trim();

  if (entered === config.password) {
    errorMsg.textContent = "";
    showView(config.viewId, config.theme);
  } else {
    errorMsg.textContent = "Wrong password — try again!";
    passwordCard.classList.remove("shake");
    void passwordCard.offsetWidth; // trigger reflow to restart animation
    passwordCard.classList.add("shake");
    pwInput.select();
  }
});

// Back Buttons
document.getElementById("back-from-pw").addEventListener("click", () => {
  selectedKey = null;
  showView("landing-view", "theme-neutral");
});

document.querySelectorAll("[data-back]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedKey = null;
    showView("landing-view", "theme-neutral");
  });
});

// Generate Ambient Floating Particles
const particleContainer = document.getElementById("particles");
for (let i = 0; i < 22; i++) {
  const dot = document.createElement("span");
  dot.classList.add("particle");
  const size = Math.random() * 10 + 5;
  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.left = `${Math.random() * 100}%`;
  dot.style.animationDuration = `${Math.random() * 10 + 9}s`;
  dot.style.animationDelay = `${Math.random() * 8}s`;
  particleContainer.appendChild(dot);
}

const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
bgMusic.volume = 0.4;

function updateMusicBtn() {
  musicToggle.textContent = bgMusic.paused ? "🔇 Play Music" : "🔊 Pause Music";
}

musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
  } else {
    bgMusic.pause();
  }
  updateMusicBtn();
});