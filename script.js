const moods = document.querySelectorAll('.mood');
const quoteText = document.getElementById('quote');
const body = document.body;

const quotes = {
  happy: [
    "Keep smiling, it looks good on you!",
    "Happiness is contagious — spread it around.",
    "Good vibes only today 🌞"
  ],
  sad: [
    "It’s okay to feel down, better days are coming.",
    "Every storm runs out of rain 🌧",
    "You’re stronger than you think."
  ],
  angry: [
    "Take a deep breath — peace always wins.",
    "Don’t let anger control you, let calm guide you.",
    "Breathe in courage, breathe out tension."
  ],
  tired: [
    "Rest is also productive 😴",
    "You’ve done enough for today, be kind to yourself.",
    "Sometimes doing nothing helps you come back stronger."
  ],
  motivated: [
    "You’ve got this! 💪",
    "Focus, work, and the results will follow.",
    "Don’t stop until you’re proud."
  ]
};

const moodColors = {
  happy: "#fef9c3",
  sad: "#dbeafe",
  angry: "#fee2e2",
  tired: "#e2e8f0",
  motivated: "#dcfce7"
};

moods.forEach(btn => {
  btn.addEventListener('click', () => {
    const mood = btn.dataset.mood;
    const randomQuote = quotes[mood][Math.floor(Math.random() * quotes[mood].length)];
    quoteText.textContent = randomQuote;
    body.style.background = moodColors[mood];
  });
});
