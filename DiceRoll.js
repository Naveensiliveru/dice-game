const buttonE1 = document.getElementById("roll-button");
const diceE1 = document.getElementById("dice");
const rollhistoryE1 = document.getElementById("roll-history"); // FIXED
let historyList = [];

function roll() {
  const rollResult = Math.floor(Math.random() * 6) + 1;
  const diceFace = getDiceFace(rollResult);
  diceE1.innerHTML = diceFace;
  historyList.push(rollResult);
  updateRollHistory();
}

function updateRollHistory() {
  rollhistoryE1.innerHTML = "";
  for (let i = 0; i < historyList.length; i++) {
    const listItem = document.createElement("li");
    listItem.innerHTML = `Roll ${i + 1}: <span>${getDiceFace(historyList[i])}</span>`; // FIXED
    rollhistoryE1.appendChild(listItem);
  }
}

function getDiceFace(rollResult) {
  switch (rollResult) {
    case 1:
      return "&#9856;";
    case 2:
      return "&#9857;";
    case 3:
      return "&#9858;";
    case 4:
      return "&#9859;";
    case 5:
      return "&#9860;";
    case 6:
      return "&#9861;";
    default:
      return "";
  }
}

buttonE1.addEventListener("click", () => {
  diceE1.classList.add("roll-animation");
  setTimeout(() => {
    diceE1.classList.remove("roll-animation");
    roll(); // Roll AFTER animation
  }, 1000); // FIXED: added 1 second delay
});
