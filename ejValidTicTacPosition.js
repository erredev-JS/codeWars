function isValid(board) {
  let valuesO = 0;
  let valuesX = 0;
  let valuesEmpty = 0;
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      let posValue = board[i][j];
      if (posValue === "X") valuesX++;
      if (posValue === "O") valuesO++;
      if (posValue === "_") valuesEmpty++;
    }
  }
  if (valuesX === 5 && valuesO === 4) {
    return true;
  }
  if (valuesO > valuesX) {
    return false;
  }
}

function rowChecker(board) {
    let winner = false
  for (let i = 0; i < board.length; i++) {
      winner = board[0].split('').every((v) => v === board[0][0]);
  }
  return winner
}
function columnChecker(board) {
    let winner = false
 for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board.length; col++) {
      let posValue = board[row][col];
      console.log(posValue)
    }
  }
  return winner
}

function haveWinner(board) {}

console.log(isValid(["XOX", "XOX", "OXO"]));
console.log(rowChecker(["XOX", "XOX", "OXO"]));
console.log(columnChecker(["XOX", "XOX", "OXO"]));

// ["XXO",
// "OOX",
// "XOO"]
