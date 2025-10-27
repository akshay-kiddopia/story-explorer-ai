// Sudoku Generator - Creates valid Sudoku puzzles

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

// Solve the Sudoku using backtracking
function solveSudoku(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValid(board, row, col, num)) {
            board[row][col] = num;

            if (solveSudoku(board)) {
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

// Shuffle array
function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// Fill diagonal 3x3 boxes
function fillDiagonal(board) {
  for (let box = 0; box < 9; box += 3) {
    const nums = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    let idx = 0;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        board[box + i][box + j] = nums[idx++];
      }
    }
  }
}

// Generate a complete Sudoku board
function generateCompleteBoard() {
  const board = Array(9).fill(null).map(() => Array(9).fill(0));

  // Fill diagonal boxes first (they don't affect each other)
  fillDiagonal(board);

  // Solve the rest
  solveSudoku(board);

  return board;
}

// Remove numbers to create puzzle based on difficulty
function removeNumbers(board, difficulty) {
  const cellsToRemove = {
    easy: 35,
    medium: 45,
    hard: 55,
    expert: 60
  };

  const puzzle = board.map(row => [...row]);
  const attempts = cellsToRemove[difficulty] || 40;

  let removed = 0;
  while (removed < attempts) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);

    if (puzzle[row][col] !== 0) {
      puzzle[row][col] = 0;
      removed++;
    }
  }

  return puzzle;
}

// Main function to generate a Sudoku puzzle
export function generateSudoku(difficulty = 'medium') {
  const completeBoard = generateCompleteBoard();
  const puzzle = removeNumbers(completeBoard, difficulty);

  return {
    puzzle: puzzle,
    solution: completeBoard
  };
}

// Helper to create initial board state with user values
export function createInitialBoardState(puzzle) {
  return puzzle.map((row, rowIndex) =>
    row.map((cell, colIndex) => ({
      value: cell,
      isInitial: cell !== 0,
      notes: [],
      isError: false
    }))
  );
}
