// Sudoku Solver - Provides hints and auto-solve functionality

// Check if a number is valid in a given position
function isValid(board, row, col, num) {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (board[row][x] === num) {
      return false;
    }
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (board[x][col] === num) {
      return false;
    }
  }

  // Check 3x3 box
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i + startRow][j + startCol] === num) {
        return false;
      }
    }
  }

  return true;
}

// Solve using backtracking
function solve(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;

            if (solve(board)) {
              return true;
            }

            board[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Convert board state to simple number array
function boardToArray(board) {
  return board.map(row => row.map(cell => cell.value));
}

// Solve the entire board
export function solveSudoku(board) {
  const boardArray = boardToArray(board);
  solve(boardArray);
  return boardArray;
}

// Get a hint for the next move
export function getHint(board) {
  const boardArray = boardToArray(board);

  // Find the first empty cell
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (boardArray[row][col] === 0) {
        // Solve a copy of the board
        const solvedBoard = boardArray.map(r => [...r]);
        solve(solvedBoard);

        return {
          row,
          col,
          value: solvedBoard[row][col]
        };
      }
    }
  }

  return null; // No empty cells
}

// Check if board has a unique solution
export function hasUniqueSolution(board) {
  const boardArray = boardToArray(board);
  let solutionCount = 0;

  function countSolutions(board, maxCount = 2) {
    if (solutionCount >= maxCount) return;

    let found = false;
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (board[row][col] === 0) {
          found = true;
          for (let num = 1; num <= 9; num++) {
            if (isValid(board, row, col, num)) {
              board[row][col] = num;
              countSolutions(board, maxCount);
              board[row][col] = 0;
            }
          }
          return;
        }
      }
    }

    if (!found) {
      solutionCount++;
    }
  }

  countSolutions(boardArray.map(r => [...r]));
  return solutionCount === 1;
}
