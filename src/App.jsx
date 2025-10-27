import React, { useState, useEffect, useCallback } from 'react';
import Board from './components/Board';
import Controls from './components/Controls';
import Timer from './components/Timer';
import { generateSudoku, createInitialBoardState } from './utils/sudokuGenerator';
import { isValidMove, isBoardComplete, findErrors } from './utils/sudokuValidator';
import { getHint, solveSudoku } from './utils/sudokuSolver';
import './App.css';

function App() {
  const [difficulty, setDifficulty] = useState('medium');
  const [board, setBoard] = useState([]);
  const [solution, setSolution] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [mistakes, setMistakes] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [timerReset, setTimerReset] = useState(0);

  // Initialize new game
  const initializeGame = useCallback((diff) => {
    const { puzzle, solution: sol } = generateSudoku(diff);
    const initialBoard = createInitialBoardState(puzzle);

    setBoard(initialBoard);
    setSolution(sol);
    setHistory([initialBoard]);
    setHistoryIndex(0);
    setSelectedCell(null);
    setMistakes(0);
    setIsComplete(false);
    setTimerReset(prev => prev + 1);
  }, []);

  // Initialize game on mount
  useEffect(() => {
    initializeGame(difficulty);
  }, []);

  // Handle cell click
  const handleCellClick = (row, col) => {
    if (!board[row][col].isInitial) {
      setSelectedCell([row, col]);
    }
  };

  // Handle cell value change
  const handleCellChange = (row, col, value) => {
    if (board[row][col].isInitial) return;

    const newBoard = board.map((r, rowIndex) =>
      r.map((cell, colIndex) => {
        if (rowIndex === row && colIndex === col) {
          return { ...cell, value, isError: false };
        }
        return cell;
      })
    );

    // Add to history
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newBoard);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);

    setBoard(newBoard);
  };

  // Check for completion whenever board changes
  useEffect(() => {
    if (board.length > 0 && isBoardComplete(board)) {
      const errors = findErrors(board);
      if (errors.length === 0) {
        setIsComplete(true);
      }
    }
  }, [board]);

  // Handle new game
  const handleNewGame = () => {
    initializeGame(difficulty);
  };

  // Handle difficulty change
  const handleDifficultyChange = (newDifficulty) => {
    setDifficulty(newDifficulty);
    initializeGame(newDifficulty);
  };

  // Handle hint
  const handleHint = () => {
    const hint = getHint(board);
    if (hint) {
      handleCellChange(hint.row, hint.col, hint.value);
      setSelectedCell([hint.row, hint.col]);
    }
  };

  // Handle check
  const handleCheck = () => {
    const errors = findErrors(board);
    const newBoard = board.map((row, rowIndex) =>
      row.map((cell, colIndex) => ({
        ...cell,
        isError: errors.some(err => err.row === rowIndex && err.col === colIndex)
      }))
    );

    setBoard(newBoard);
    if (errors.length > 0) {
      setMistakes(prev => prev + errors.length);
    }
  };

  // Handle solve
  const handleSolve = () => {
    const solved = solveSudoku(board);
    const newBoard = board.map((row, rowIndex) =>
      row.map((cell, colIndex) => ({
        ...cell,
        value: solved[rowIndex][colIndex],
        isError: false
      }))
    );

    setBoard(newBoard);
    setIsComplete(true);
  };

  // Handle undo
  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setBoard(history[historyIndex - 1]);
    }
  };

  // Handle redo
  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setBoard(history[historyIndex + 1]);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedCell) return;

      const [row, col] = selectedCell;
      let newRow = row;
      let newCol = col;

      switch (e.key) {
        case 'ArrowUp':
          newRow = Math.max(0, row - 1);
          e.preventDefault();
          break;
        case 'ArrowDown':
          newRow = Math.min(8, row + 1);
          e.preventDefault();
          break;
        case 'ArrowLeft':
          newCol = Math.max(0, col - 1);
          e.preventDefault();
          break;
        case 'ArrowRight':
          newCol = Math.min(8, col + 1);
          e.preventDefault();
          break;
        default:
          return;
      }

      setSelectedCell([newRow, newCol]);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCell]);

  if (board.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Sudoku Game</h1>
        <Timer isRunning={!isComplete} onReset={timerReset} />
      </header>

      <main className="app-main">
        <div className="game-container">
          <Board
            board={board}
            selectedCell={selectedCell}
            onCellClick={handleCellClick}
            onCellChange={handleCellChange}
          />
        </div>

        <aside className="sidebar">
          <Controls
            difficulty={difficulty}
            onDifficultyChange={handleDifficultyChange}
            onNewGame={handleNewGame}
            onHint={handleHint}
            onCheck={handleCheck}
            onSolve={handleSolve}
            onUndo={handleUndo}
            onRedo={handleRedo}
            canUndo={historyIndex > 0}
            canRedo={historyIndex < history.length - 1}
            isComplete={isComplete}
            mistakes={mistakes}
          />
        </aside>
      </main>

      <footer className="app-footer">
        <p>Use arrow keys to navigate | Numbers 1-9 to fill cells | Backspace to clear</p>
      </footer>
    </div>
  );
}

export default App;
