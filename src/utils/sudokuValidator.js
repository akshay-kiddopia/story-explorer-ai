// Sudoku Validator - Validates moves and checks game completion

// Check if a number is valid in a given position
export function isValidMove(board, row, col, num) {
  if (num === 0) return true; // Empty cell is always valid

  // Check row
  for (let x = 0; x < 9; x++) {
    if (x !== col && board[row][x].value === num) {
      return false;
    }
  }

  // Check column
  for (let x = 0; x < 9; x++) {
    if (x !== row && board[x][col].value === num) {
      return false;
    }
  }

  // Check 3x3 box
  const startRow = row - (row % 3);
  const startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const currentRow = i + startRow;
      const currentCol = j + startCol;
      if ((currentRow !== row || currentCol !== col) &&
          board[currentRow][currentCol].value === num) {
        return false;
      }
    }
  }

  return true;
}

// Check if the board is complete and valid
export function isBoardComplete(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col].value === 0) {
        return false;
      }
    }
  }
  return true;
}

// Check if the current board state is valid
export function isBoardValid(board) {
  // Check all rows
  for (let row = 0; row < 9; row++) {
    const seen = new Set();
    for (let col = 0; col < 9; col++) {
      const num = board[row][col].value;
      if (num !== 0) {
        if (seen.has(num)) return false;
        seen.add(num);
      }
    }
  }

  // Check all columns
  for (let col = 0; col < 9; col++) {
    const seen = new Set();
    for (let row = 0; row < 9; row++) {
      const num = board[row][col].value;
      if (num !== 0) {
        if (seen.has(num)) return false;
        seen.add(num);
      }
    }
  }

  // Check all 3x3 boxes
  for (let boxRow = 0; boxRow < 3; boxRow++) {
    for (let boxCol = 0; boxCol < 3; boxCol++) {
      const seen = new Set();
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const num = board[boxRow * 3 + i][boxCol * 3 + j].value;
          if (num !== 0) {
            if (seen.has(num)) return false;
            seen.add(num);
          }
        }
      }
    }
  }

  return true;
}

// Find all cells with errors
export function findErrors(board) {
  const errors = [];

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const num = board[row][col].value;
      if (num !== 0 && !isValidMove(board, row, col, num)) {
        errors.push({ row, col });
      }
    }
  }

  return errors;
}

// Get possible numbers for a cell
export function getPossibleNumbers(board, row, col) {
  const possible = [];
  for (let num = 1; num <= 9; num++) {
    if (isValidMove(board, row, col, num)) {
      possible.push(num);
    }
  }
  return possible;
}
