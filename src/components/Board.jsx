import React from 'react';
import Cell from './Cell';

const Board = ({ board, selectedCell, onCellClick, onCellChange }) => {
  const isHighlighted = (row, col) => {
    if (!selectedCell) return false;
    const [selectedRow, selectedCol] = selectedCell;

    // Same row or column
    if (row === selectedRow || col === selectedCol) return true;

    // Same 3x3 box
    const boxRow = Math.floor(row / 3);
    const boxCol = Math.floor(col / 3);
    const selectedBoxRow = Math.floor(selectedRow / 3);
    const selectedBoxCol = Math.floor(selectedCol / 3);

    if (boxRow === selectedBoxRow && boxCol === selectedBoxCol) return true;

    // Same value
    const cellValue = board[row][col].value;
    const selectedValue = board[selectedRow][selectedCol].value;
    if (cellValue !== 0 && cellValue === selectedValue) return true;

    return false;
  };

  return (
    <div className="sudoku-board">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="sudoku-row">
          {row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              value={cell.value}
              isInitial={cell.isInitial}
              isSelected={
                selectedCell &&
                selectedCell[0] === rowIndex &&
                selectedCell[1] === colIndex
              }
              isError={cell.isError}
              isHighlighted={isHighlighted(rowIndex, colIndex)}
              row={rowIndex}
              col={colIndex}
              onClick={onCellClick}
              onChange={onCellChange}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Board;
