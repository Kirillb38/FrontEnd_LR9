const cards = [
  { name: "6", value: 6 },
  { name: "7", value: 7 },
  { name: "8", value: 8 },
  { name: "9", value: 9 },
  { name: "10", value: 10 },
  { name: "Валет", value: 2 },
  { name: "Дама", value: 3 },
  { name: "Король", value: 4 },
  { name: "Туз", value: 11 },
];

const startBtn = document.getElementById("start-btn");
const userCardsDiv = document.getElementById("user-cards");
const compCardsDiv = document.getElementById("comp-cards");
const userScoreDiv = document.getElementById("user-score");
const compScoreDiv = document.getElementById("comp-score");
const resultDiv = document.getElementById("result");
const playerNameDiv = document.getElementById("player-name");

let playerName = prompt("Введіть ваше ім'я:");
if (!playerName || playerName.trim() === "") {
  playerName = "Гравець";
}
playerNameDiv.textContent = `Ім’я: ${playerName}`;

startBtn.addEventListener("click", startGame);

function startGame() {
  userCardsDiv.innerHTML = "";
  compCardsDiv.innerHTML = "";
  resultDiv.textContent = "";

  let userScore = 0;
  let compScore = 0;

  for (let i = 0; i < 3; i++) {
    const userCard = getRandomCard();
    const compCard = getRandomCard();

    userCardsDiv.innerHTML += `<div class="card">${userCard.name}</div>`;
    compCardsDiv.innerHTML += `<div class="card">${compCard.name}</div>`;

    userScore += userCard.value;
    compScore += compCard.value;
  }

  userScoreDiv.textContent = `Очки: ${userScore}`;
  compScoreDiv.textContent = `Очки: ${compScore}`;

  if (userScore > compScore) {
    resultDiv.textContent = `${playerName} виграв!`;
    resultDiv.style.color = "#2ecc71";
  } else if (userScore < compScore) {
    resultDiv.textContent = "Комп’ютер виграв!";
    resultDiv.style.color = "#e74c3c";
  } else {
    resultDiv.textContent = "Нічия!";
    resultDiv.style.color = "#f1c40f";
  }
}

function getRandomCard() {
  return cards[Math.floor(Math.random() * cards.length)];
}
