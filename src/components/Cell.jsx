import React from 'react';

const Cell = ({ value, isInitial, isSelected, isError, isHighlighted, row, col, onClick, onChange }) => {
  const handleKeyDown = (e) => {
    if (isInitial) return;

    const key = e.key;
    if (key >= '1' && key <= '9') {
      onChange(row, col, parseInt(key));
    } else if (key === 'Backspace' || key === 'Delete' || key === '0') {
      onChange(row, col, 0);
    }
  };

  const cellClasses = [
    'sudoku-cell',
    isInitial && 'initial',
    isSelected && 'selected',
    isError && 'error',
    isHighlighted && 'highlighted',
    (col + 1) % 3 === 0 && col !== 8 && 'border-right',
    (row + 1) % 3 === 0 && row !== 8 && 'border-bottom'
  ].filter(Boolean).join(' ');

  return (
    <div
      className={cellClasses}
      onClick={() => onClick(row, col)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {value !== 0 ? value : ''}
    </div>
  );
};

export default Cell;
