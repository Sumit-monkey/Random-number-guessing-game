let randomNumber, maxNumber, maxAttempts, attemptsLeft, score;
let hintUsed = false;

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');
const scoreDisplay = document.getElementById('score');
const resetBtn = document.getElementById('resetBtn');
const difficultySelect = document.getElementById('difficulty');
const rangeText = document.getElementById('rangeText');
const hintBtn = document.getElementById('hintBtn');
const progress = document.getElementById('progress');

// 🎮 Initialize Game
function startGame() {
  let difficulty = difficultySelect.value;
  hintUsed = false;

  if (difficulty === "easy") {
    maxNumber = 50; maxAttempts = 12;
  } else if (difficulty === "medium") {
    maxNumber = 100; maxAttempts = 10;
  } else {
    maxNumber = 200; maxAttempts = 7;
  }

  randomNumber = Math.floor(Math.random() * maxNumber) + 1;
  attemptsLeft = maxAttempts;
  score = 0;

  rangeText.innerHTML = `I'm thinking of a number between <strong>1 and ${maxNumber}</strong>`;
  message.textContent = "";
  attemptsDisplay.textContent = `Attempts left: ${attemptsLeft}`;
  scoreDisplay.textContent = `Score: ${score}`;
  progress.style.width = "0%";
  guessInput.value = "";
  guessBtn.disabled = false;
  guessInput.focus();
}

difficultySelect.addEventListener('change', startGame);
resetBtn.addEventListener('click', startGame);

// 🎯 Guess Logic
guessBtn.addEventListener('click', () => {
  const guess = Number(guessInput.value);
  if (!guess || guess < 1 || guess > maxNumber) {
    message.textContent = `⚠️ Enter a number between 1 and ${maxNumber}.`;
    message.style.color = "red";
    return;
  }

  attemptsLeft--;
  let difference = Math.abs(guess - randomNumber);
  let closeness = Math.max(0, 100 - (difference / maxNumber) * 100);
  progress.style.width = closeness + "%";

  if (guess === randomNumber) {
    score = attemptsLeft * 10;
    message.textContent = `🎉 Correct! The number was ${randomNumber}.`;
    message.style.color = "green";
    scoreDisplay.textContent = `Score: ${score}`;
    guessBtn.disabled = true;
  } else if (attemptsLeft === 0) {
    message.textContent = `💀 Game Over! The number was ${randomNumber}.`;
    message.style.color = "black";
    guessBtn.disabled = true;
  } else if (guess < randomNumber) {
    message.textContent = "📉 Too low! Try again.";
    message.style.color = "blue";
  } else {
    message.textContent = "📈 Too high! Try again.";
    message.style.color = "orange";
  }

  attemptsDisplay.textContent = `Attempts left: ${attemptsLeft}`;
  guessInput.value = "";
  guessInput.focus();
});

// 💡 Hint
hintBtn.addEventListener('click', () => {
  if (!hintUsed) {
    hintUsed = true;
    let hint = randomNumber % 2 === 0 ? "even" : "odd";
    message.textContent = `💡 Hint: The number is ${hint}.`;
    message.style.color = "purple";
  } else {
    message.textContent = "❌ You already used your hint!";
    message.style.color = "red";
  }
});

// Start first game
startGame();
