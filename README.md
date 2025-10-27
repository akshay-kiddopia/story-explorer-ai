# Sudoku Game

A modern, interactive Sudoku game built with React and Vite. Features multiple difficulty levels, hints, undo/redo functionality, and a clean, responsive interface.

## Features

- **Multiple Difficulty Levels**: Choose from Easy, Medium, Hard, and Expert
- **Smart Hints**: Get help when you're stuck
- **Undo/Redo**: Navigate through your move history
- **Error Checking**: Validate your moves and highlight mistakes
- **Auto-Solve**: See the solution when needed
- **Timer**: Track how long it takes to solve
- **Keyboard Navigation**: Use arrow keys to move between cells
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Visual Highlights**: See related cells, rows, columns, and boxes

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/story-explorer-ai.git
cd story-explorer-ai
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

The build files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## How to Play

1. **Select Difficulty**: Choose your preferred difficulty level from the controls panel
2. **Click New Game**: Start a fresh puzzle
3. **Fill in Numbers**: Click on an empty cell and type a number (1-9)
4. **Navigate**: Use arrow keys to move between cells
5. **Get Help**:
   - Click "Hint" for a single cell solution
   - Click "Check" to highlight any errors
   - Click "Solve" to auto-complete the puzzle
6. **Undo/Redo**: Navigate through your move history
7. **Clear Cell**: Press Backspace or Delete to clear a cell

## Keyboard Shortcuts

- **Arrow Keys**: Navigate between cells
- **1-9**: Enter a number in the selected cell
- **Backspace/Delete/0**: Clear the selected cell

## Game Rules

Sudoku is a logic-based number puzzle where you must fill a 9x9 grid so that:

1. Each row contains the digits 1-9 without repetition
2. Each column contains the digits 1-9 without repetition
3. Each of the nine 3x3 sub-grids contains the digits 1-9 without repetition

## Technologies Used

- **React 18**: UI framework
- **Vite**: Build tool and development server
- **JavaScript**: Core game logic
- **CSS3**: Styling and animations

## Project Structure

```
story-explorer-ai/
├── src/
│   ├── components/         # React components
│   │   ├── Board.jsx      # Main game board
│   │   ├── Cell.jsx       # Individual cell
│   │   ├── Controls.jsx   # Game controls panel
│   │   └── Timer.jsx      # Game timer
│   ├── utils/             # Game logic utilities
│   │   ├── sudokuGenerator.js  # Puzzle generation
│   │   ├── sudokuValidator.js  # Move validation
│   │   └── sudokuSolver.js     # Solving algorithms
│   ├── App.jsx            # Main application component
│   ├── App.css            # Application styles
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
└── vite.config.js         # Vite configuration
```

## Algorithm Details

### Puzzle Generation
- Uses backtracking algorithm to generate a complete valid Sudoku board
- Strategically removes numbers based on difficulty level
- Ensures each puzzle has a unique solution

### Validation
- Real-time checking of row, column, and box constraints
- Error highlighting for invalid moves
- Complete board validation on completion

### Solving
- Backtracking algorithm for puzzle solving
- Hint system provides next valid move
- Full board auto-solve capability

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Inspired by classic Sudoku puzzles
- Built with modern web technologies
- Designed for an optimal user experience

## Contact

For questions or suggestions, please open an issue on GitHub.

---

Enjoy playing Sudoku!
