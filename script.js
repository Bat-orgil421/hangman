const words = [
  "LION",
  "BEAR",
  "WOLF",
  "DEER",
  "GOAT",
  "SEAL",
  "FROG",
  "CRAB",
  "TUNA",
  "MOLE",
  "PUMA",
  "DOVE",
  "SEAL",
  "COLT",
  "FROG"
];
const selectedWord = words[Math.floor(Math.random() * words.length)];
let correctLetters = [];
let wrongGuesses = 0;
const maxWrong = 7;

const wordDisplay = document.querySelector(".word_display");
const fails = document.querySelector(".fails");
const keyboardButtons = document.querySelectorAll(".keyboard button");
const hangmanImage = document.querySelector(".hang");

for (let i = 0; i < selectedWord.length; i++) {
  const li = document.createElement("li");
  li.classList.add("letter");
  wordDisplay.appendChild(li);
}

function updateWordDisplay() {
  const letters = document.querySelectorAll(".word_display .letter");
  for (let i = 0; i < selectedWord.length; i++) {
    if (correctLetters.includes(selectedWord[i])) {
      letters[i].textContent = selectedWord[i];
    } else {
      letters[i].textContent = "";
    }
  }
}

function checkWin() {
  const letters = document.querySelectorAll(".word_display .letter");
  let isComplete = true;
  letters.forEach((letter) => {
    if (letter.textContent === "") isComplete = false;
  });
  return isComplete;
}

function endGame(win) {
  setTimeout(() => {
    if (win) {
      alert("you win: " + selectedWord);
    } else {
      alert("you lost: " + selectedWord);
    }
    location.reload();
  }, 500); 
}

keyboardButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const letter = button.textContent;
    button.disabled = true;

    if (selectedWord.includes(letter)) {
      correctLetters.push(letter);
      updateWordDisplay();

      if (checkWin()) {
        endGame(true);
      }
    } else {
      wrongGuesses++;
      hangmanImage.src = `hangman-${wrongGuesses}.jpg`;
      fails.textContent = `fails: ${wrongGuesses}`;

      if (wrongGuesses >= maxWrong) {
        endGame(false);
      }
    }
  });
});