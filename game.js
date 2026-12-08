const baseCards = ["A", "A", "B", "B", "C", "C", "D", "D", "E", "E", "F", "F"];
const totalPairs = baseCards.length / 2;

let deck = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let attempts = 0;
let matchedPairs = 0;

const gameBoard = document.getElementById("game-board");
const attemptsDisplay = document.getElementById("attempts-count");
const matchesDisplay = document.getElementById("matches-count");
const restartBtn = document.getElementById("restart-btn");
const victoryMessage = document.getElementById("victory-message");
const victoryDetails = document.getElementById("victory-details");

function shuffleDeck (array) {
    for (let i = array.length - 1; i > 0; i--){
        const randomIndex = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[randomIndex];
        array[randomIndex] = temp;
    }
    return array;
}

function updateStats() {
    attemptsDisplay.textContent = attempts;
    matchesDisplay.textContent = `${matchedPairs} / ${totalPairs}`;
}

function initGame() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    attempts = 0;
    matchedPairs = 0;

    updateStats();
    victoryMessage.classList.add("hidden");
    gameBoard.innerHTML = "";

    deck = shuffleDeck([...baseCards]);

  for (let i = 0; i < deck.length; i++) {
    const cardButton = document.createElement("button");
    cardButton.type = "button";
    cardButton.classList.add("card");
    cardButton.textContent = deck[i];

    const cardObj = {
      index: i,
      value: deck[i],
      isMatched: false,
      element: cardButton
    };

    cardButton.addEventListener("click", () => handleCardSelection(cardObj));
    gameBoard.appendChild(cardButton);
  }
}

function handleCardSelection(selectedCard) {
  if (lockBoard) return;
  if (selectedCard.isMatched) return;
  if (selectedCard === firstCard) return;

  selectedCard.element.classList.add("revealed");

  if (!firstCard) {
    firstCard = selectedCard;
    return;
  }

  secondCard = selectedCard;
  attempts++;
  updateStats();
  lockBoard = true;

  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.value === secondCard.value;

  if (isMatch) {
    firstCard.isMatched = true;
    secondCard.isMatched = true;
    firstCard.element.classList.add("matched");
    secondCard.element.classList.add("matched");
    matchedPairs++;
    updateStats();

    resetTurn();
    checkVictory();
  } else {
    setTimeout(() => {
      firstCard.element.classList.remove("revealed");
      secondCard.element.classList.remove("revealed");
      resetTurn();
    }, 900);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function checkVictory() {
  if (matchedPairs === totalPairs) {
    victoryDetails.textContent = `You matched all ${totalPairs} pairs in ${attempts} attempts!`;
    victoryMessage.classList.remove("hidden");
  }
}

restartBtn.addEventListener("click", initGame);

initGame();
