// Birthday moment: 19 December 2026 at 00:00 in India (UTC+05:30).
const birthdayMoment = new Date("2026-12-12T00:00:00+05:30");
const telegramFunctionUrl = "/.netlify/functions/send-message";

const locked = document.getElementById("locked");
const birthday = document.getElementById("birthday");

function addRomanceEffects() {
  const field = document.createElement("div");
  field.className = "romance-field";
  field.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 10; i++) {
    const petal = document.createElement("span");
    petal.className = "petal heart";
    petal.style.left = `${10 + i * 9}%`;
    petal.style.setProperty("--fall-duration", `${16 + (i % 5) * 2}s`);
    petal.style.setProperty("--fall-delay", `${-1 * (i % 10) * 2}s`);
    field.appendChild(petal);
  }
  document.body.appendChild(field);

  document.querySelectorAll(".chapter, .finale, .memory-card, .timeline-item").forEach((element) => {
    element.setAttribute("data-reveal", "");
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
}

function celebrate(source, count = 28) {
  if (window.matchMedia("(max-width: 700px)").matches) {
    count = Math.min(count, 24);
  }
  const rect = source?.getBoundingClientRect();
  const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const originY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  const colors = ["#f2b9ca", "#e9cb91", "#fff0e9", "#bd6d86", "#e6d0ef"];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "celebration-piece";
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.setProperty("--piece-color", colors[i % colors.length]);
    piece.style.setProperty("--piece-x", `${(Math.random() - 0.5) * 260}px`);
    piece.style.setProperty("--piece-y", `${90 + Math.random() * 220}px`);
    piece.style.setProperty("--piece-r", `${Math.random() * 720 - 360}deg`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2300);
  }
}

addRomanceEffects();

function revealIfTime() {
  const remaining = birthdayMoment.getTime() - Date.now();

  if (remaining <= 0) {
    locked.hidden = true;
    birthday.hidden = false;
    document.body.classList.add("unlocked");
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
revealIfTime();
setInterval(revealIfTime, 1000);

// Smooth navigation buttons.
document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  });
});

// Background music: browsers require a user gesture before audio can play.
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let musicPlaying = false;
musicToggle.addEventListener("click", async () => {
  try {
    if (!musicPlaying) {
      await music.play();
      musicPlaying = true;
      musicToggle.innerHTML = "♫ <span>Music on</span>";
    } else {
      music.pause();
      musicPlaying = false;
      musicToggle.innerHTML = "♫ <span>Music off</span>";
    }
  } catch {
    musicToggle.innerHTML = "♫ <span>Add your song</span>";
  }
});

// A small interactive quiz.
const quiz = [
  {
    question: "What's the best thing about today?",
    answers: ["The cake, obviously 🍰", "All the birthday wishes 💌", "Being wonderfully me ✨"],
    reply: ["Correct. Cake deserves respect. 🍰", "And every wish is for you. 💌", "Exactly. Never forget that. ✨"]
  },
  {
    question: "If today were a colour, what would it be?",
    answers: ["Golden sunshine ☀️", "Rose-pink dreams 🌷", "A sky full of stars 🌌"],
    reply: ["A little sunshine follows you everywhere.", "A perfect choice for a beautiful soul.", "Because your dreams deserve the whole sky."]
  },
  {
    question: "What's your birthday wish?",
    answers: ["More adventures 🌍", "More laughter 💗", "All my dreams coming true ✨"],
    reply: ["May the world open up for you.", "May your days be full of it.", "May life surprise you beautifully."]
  }
];
let questionIndex = 0;
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("gameFeedback");
const nextBtn = document.getElementById("nextQuestion");

function renderQuestion() {
  const item = quiz[questionIndex];
  document.getElementById("questionCount").textContent =
    `QUESTION 0${questionIndex + 1} / 0${quiz.length}`;
  questionEl.textContent = item.question;
  feedbackEl.textContent = "";
  nextBtn.hidden = true;
  answersEl.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => {
      [...answersEl.children].forEach(choice => choice.disabled = true);
      feedbackEl.textContent = item.reply[index];
      nextBtn.hidden = false;
      nextBtn.textContent = questionIndex === quiz.length - 1 ? "Read that again ♡" : "Next little question →";
      celebrate(button, 10);
    });
    answersEl.appendChild(button);
  });
}
renderQuestion();
nextBtn.addEventListener("click", () => {
  if (questionIndex < quiz.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    questionIndex = 0;
    renderQuestion();
  }
});

// Hidden message.
document.getElementById("secretBtn").addEventListener("click", () => {
  const secret = document.getElementById("secretMessage");
  secret.hidden = !secret.hidden;
  if (!secret.hidden) {
    celebrate(document.getElementById("secretBtn"), 36);
  }
});

const visitorForm = document.getElementById("visitorForm");
const visitorMessage = document.getElementById("visitorMessage");
const messageStatus = document.getElementById("messageStatus");
const sendMessageButton = document.getElementById("sendMessage");
const messageCount = document.getElementById("messageCount");

visitorMessage.addEventListener("input", () => {
  messageCount.textContent = `${visitorMessage.value.length} / 3000`;
});

async function sendTelegramRequest(payload, statusElement, button) {
  if (!telegramFunctionUrl) {
    statusElement.textContent = "Telegram isn’t connected yet. The site owner needs to configure the secure message service.";
    return false;
  }

  button.disabled = true;
  statusElement.textContent = "Sending…";
  try {
    const response = await fetch(telegramFunctionUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      let errorMessage = `Message service returned HTTP ${response.status}.`;
      try {
        const result = await response.json();
        if (typeof result.error === "string") {
          errorMessage = result.error;
        }
      } catch {
        errorMessage = `Message service returned HTTP ${response.status}.`;
      }
      throw new Error(errorMessage);
    }
    statusElement.textContent = "Appu, your note was sent to Universe! ✨";
    return true;
  } catch (error) {
    statusElement.textContent = `${error.message} Please try again later.`;
    return false;
  } finally {
    button.disabled = false;
  }
}

visitorForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = visitorMessage.value.trim();
  if (!message) {
    messageStatus.textContent = "Write a little note before sending.";
    return;
  }
  const sent = await sendTelegramRequest(
    { type: "message", message },
    messageStatus,
    sendMessageButton
  );
  if (sent) {
    visitorForm.reset();
    messageCount.textContent = "0 / 3000";
  }
});

// Cake candles.
document.getElementById("blowBtn").addEventListener("click", () => {
  document.querySelector(".cake-wrap").classList.add("blown");
  document.getElementById("wishMessage").hidden = false;
  document.getElementById("blowBtn").textContent = "Wish sent into the universe ✨";
  document.getElementById("blowBtn").disabled = true;
  celebrate(document.getElementById("blowBtn"), 60);
});
