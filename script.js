const moves = {
  rock: { emoji: "✊", label: "Rock" },
  paper: { emoji: "✋", label: "Paper" },
  scissors: { emoji: "✌️", label: "Scissors" }
};

const beats = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper"
};

const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const playerGesture = document.querySelector("#player-gesture");
const computerGesture = document.querySelector("#computer-gesture");
const roundMessage = document.querySelector("#round-message");
const roundCaption = document.querySelector("#round-caption");
const arena = document.querySelector(".arena");
const moveButtons = document.querySelectorAll(".move-card");
const resetButton = document.querySelector("#reset-button");

let playerScore = 0;
let computerScore = 0;
let roundTimer;

function playRound(playerMove) {
  if (!moves[playerMove] || moveButtons[0].disabled) return;

  moveButtons.forEach((button) => { button.disabled = true; });
  arena.classList.remove("is-playing");
  arena.removeAttribute("data-result");
  playerGesture.textContent = "✊";
  computerGesture.textContent = "✊";
  playerGesture.setAttribute("aria-label", "Your move");
  computerGesture.setAttribute("aria-label", "Computer's move");
  roundMessage.textContent = "Rock...";
  roundCaption.textContent = "HERE WE GO";

  roundTimer = window.setTimeout(() => {
    const choices = Object.keys(moves);
    const computerMove = choices[Math.floor(Math.random() * choices.length)];
    const result = playerMove === computerMove
      ? "tie"
      : beats[playerMove] === computerMove ? "win" : "lose";

    playerGesture.textContent = moves[playerMove].emoji;
    computerGesture.textContent = moves[computerMove].emoji;
    playerGesture.setAttribute("aria-label", `Your move: ${moves[playerMove].label}`);
    computerGesture.setAttribute("aria-label", `Computer's move: ${moves[computerMove].label}`);

    if (result === "win") {
      playerScore += 1;
      playerScoreElement.textContent = playerScore;
      roundMessage.textContent = "You win this round!";
      roundCaption.textContent = `${moves[playerMove].label.toUpperCase()} BEATS ${moves[computerMove].label.toUpperCase()}`;
    } else if (result === "lose") {
      computerScore += 1;
      computerScoreElement.textContent = computerScore;
      roundMessage.textContent = "Your rival wins!";
      roundCaption.textContent = `${moves[computerMove].label.toUpperCase()} BEATS ${moves[playerMove].label.toUpperCase()}`;
    } else {
      roundMessage.textContent = "It's a tie!";
      roundCaption.textContent = `BOTH PICKED ${moves[playerMove].label.toUpperCase()}`;
    }

    arena.dataset.result = result;
    arena.classList.add("is-playing");
    moveButtons.forEach((button) => { button.disabled = false; });
  }, 450);
}

function resetGame() {
  window.clearTimeout(roundTimer);
  playerScore = 0;
  computerScore = 0;
  playerScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  playerGesture.textContent = "✊";
  computerGesture.textContent = "✊";
  playerGesture.setAttribute("aria-label", "Your move");
  computerGesture.setAttribute("aria-label", "Computer's move");
  roundMessage.textContent = "Make your move!";
  roundCaption.textContent = "CHOOSE YOUR FIRST MOVE";
  arena.classList.remove("is-playing");
  arena.removeAttribute("data-result");
  moveButtons.forEach((button) => { button.disabled = false; });
}

moveButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.move));
});
resetButton.addEventListener("click", resetGame);