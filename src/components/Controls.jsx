import React from 'react';

const Controls = ({
  difficulty,
  onDifficultyChange,
  onNewGame,
  onHint,
  onCheck,
  onSolve,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  isComplete,
  mistakes
}) => {
  return (
    <div className="controls">
      <div className="control-section">
        <h3>Difficulty</h3>
        <div className="difficulty-buttons">
          <button
            className={difficulty === 'easy' ? 'active' : ''}
            onClick={() => onDifficultyChange('easy')}
          >
            Easy
          </button>
          <button
            className={difficulty === 'medium' ? 'active' : ''}
            onClick={() => onDifficultyChange('medium')}
          >
            Medium
          </button>
          <button
            className={difficulty === 'hard' ? 'active' : ''}
            onClick={() => onDifficultyChange('hard')}
          >
            Hard
          </button>
          <button
            className={difficulty === 'expert' ? 'active' : ''}
            onClick={() => onDifficultyChange('expert')}
          >
            Expert
          </button>
        </div>
      </div>

      <div className="control-section">
        <h3>Game Controls</h3>
        <div className="game-buttons">
          <button onClick={onNewGame} className="btn-primary">
            New Game
          </button>
          <button onClick={onHint} className="btn-secondary">
            Hint
          </button>
          <button onClick={onCheck} className="btn-secondary">
            Check
          </button>
          <button onClick={onSolve} className="btn-warning">
            Solve
          </button>
        </div>
      </div>

      <div className="control-section">
        <h3>Actions</h3>
        <div className="action-buttons">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="btn-secondary"
          >
            Undo
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            className="btn-secondary"
          >
            Redo
          </button>
        </div>
      </div>

      <div className="control-section">
        <h3>Status</h3>
        <div className="game-status">
          <div className="status-item">
            <span className="status-label">Mistakes:</span>
            <span className={`status-value ${mistakes > 0 ? 'has-mistakes' : ''}`}>
              {mistakes}
            </span>
          </div>
          {isComplete && (
            <div className="completion-message">
              Congratulations! You solved it!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Controls;
