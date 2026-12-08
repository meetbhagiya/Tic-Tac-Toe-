const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#resetbtn");
const resetScoreBtn = document.querySelector("#reset-score-btn");
const newGameBtn = document.querySelector("#new-btn");
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");
const turnIndicator = document.querySelector("#turn-indicator");
const scoreOEl = document.querySelector("#score-o");
const scoreXEl = document.querySelector("#score-x");
const scoreDrawEl = document.querySelector("#score-draw");

let turnO = true; // true = Player O, false = Player X
let moveCount = 0;
let scoreO = 0;
let scoreX = 0;
let scoreDraw = 0;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 4, 6],
  [2, 5, 8],
  [3, 4, 5],
  [6, 7, 8]
];

const updateTurnUI = () => {
  if (!turnIndicator) return;
  if (turnO) {
    turnIndicator.textContent = "Player O's Turn";
    turnIndicator.classList.remove("x-turn");
  } else {
    turnIndicator.textContent = "Player X's Turn";
    turnIndicator.classList.add("x-turn");
  }
};

const updateScoreUI = () => {
  if (scoreOEl) scoreOEl.textContent = scoreO;
  if (scoreXEl) scoreXEl.textContent = scoreX;
  if (scoreDrawEl) scoreDrawEl.textContent = scoreDraw;
};

const disableBoxes = () => {
  for (const box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (const box of boxes) {
    box.disabled = false;
    box.textContent = "";
    box.classList.remove("mark-o", "mark-x", "win-box");
  }
};

const resetRound = () => {
  turnO = true;
  moveCount = 0;
  enableBoxes();
  updateTurnUI();
  if (msgContainer) {
    msgContainer.classList.add("hide");
  }
};

const resetAllScores = () => {
  scoreO = 0;
  scoreX = 0;
  scoreDraw = 0;
  updateScoreUI();
  resetRound();
};

const showWinner = (winner, pattern) => {
  for (const idx of pattern) {
    boxes[idx].classList.add("win-box");
  }

  if (winner === "O") {
    scoreO++;
  } else {
    scoreX++;
  }
  updateScoreUI();

  if (msg) {
    msg.textContent = `Congratulations! Winner is ${winner}`;
  }
  disableBoxes();

  setTimeout(() => {
    if (msgContainer) {
      msgContainer.classList.remove("hide");
    }
  }, 450);
};

const showDraw = () => {
  scoreDraw++;
  updateScoreUI();

  if (msg) {
    msg.textContent = "It's a Draw!";
  }
  disableBoxes();

  setTimeout(() => {
    if (msgContainer) {
      msgContainer.classList.remove("hide");
    }
  }, 350);
};

const checkWinner = () => {
  for (const pattern of winPatterns) {
    const pos1Val = boxes[pattern[0]].textContent;
    const pos2Val = boxes[pattern[1]].textContent;
    const pos3Val = boxes[pattern[2]].textContent;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos1Val === pos3Val) {
        showWinner(pos1Val, pattern);
        return true;
      }
    }
  }
  return false;
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.disabled) return;

    if (turnO) {
      box.textContent = "O";
      box.classList.add("mark-o");
      turnO = false;
    } else {
      box.textContent = "X";
      box.classList.add("mark-x");
      turnO = true;
    }

    box.disabled = true;
    moveCount++;
    updateTurnUI();

    const hasWinner = checkWinner();
    if (!hasWinner && moveCount === 9) {
      showDraw();
    }
  });
});

if (newGameBtn) {
  newGameBtn.addEventListener("click", resetRound);
}
if (resetBtn) {
  resetBtn.addEventListener("click", resetRound);
}
if (resetScoreBtn) {
  resetScoreBtn.addEventListener("click", resetAllScores);
}

updateTurnUI();
updateScoreUI();