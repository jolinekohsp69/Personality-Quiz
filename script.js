const PERSONALITIES = {
  analyst: {
    title: "You’re an Analyst 🔍",
    desc: "Logical, curious, and methodical. You like understanding how things work and making decisions based on evidence."
  },
  creator: {
    title: "You’re a Creator 🎨",
    desc: "Imaginative, bold, and experimental. You get energy from trying new ideas and expressing yourself."
  },
  organizer: {
    title: "You’re an Organizer 📋",
    desc: "Structured, reliable, and practical. You love clarity, plans, and getting things done efficiently."
  }
};
function getFormData(form) {
  const data = new FormData(form);
  return { q1: data.get("q1"), q2: data.get("q2"), q3: data.get("q3"), q4: data.get("q4"), q5: data.get("q5") };
}
function validateAnswers(answers) { return Object.values(answers).every(Boolean); }
function scorePersonality(answers) {
  const counts = { analyst: 0, creator: 0, organizer: 0 };
  for (const val of Object.values(answers)) if (counts[val] !== undefined) counts[val]++;
  const entries = Object.entries(counts);
  entries.sort((a, b) => b[1] - a[1]);
  const topScore = entries[0][1];
  const winners = entries.filter(([, v]) => v === topScore).map(([k]) => k);
  const priority = ["analyst", "creator", "organizer"];
  for (const p of priority) if (winners.includes(p)) return p;
  return entries[0][0];
}
function showResult(key) {
  const section = document.getElementById("result");
  const title = document.getElementById("resultTitle");
  const desc = document.getElementById("resultDesc");
  title.textContent = PERSONALITIES[key].title;
  desc.textContent = PERSONALITIES[key].desc;
  section.classList.remove("hidden");
  section.focus();
}
function resetQuiz() {
  const form = document.getElementById("quizForm");
  form.reset();
  document.getElementById("errorBox").textContent = "";
  document.getElementById("result").classList.add("hidden");
}
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("quizForm");
  const errorBox = document.getElementById("errorBox");
  const resetBtn = document.getElementById("resetBtn");
  const retryBtn = document.getElementById("retryBtn");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const answers = getFormData(form);
    if (!validateAnswers(answers)) {
      errorBox.textContent = "Please answer every question before continuing.";
      return;
    }
    errorBox.textContent = "";
    const winner = scorePersonality(answers);
    showResult(winner);
  });
  resetBtn.addEventListener("click", resetQuiz);
  retryBtn.addEventListener("click", resetQuiz);
});