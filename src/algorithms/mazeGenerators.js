/**
 * Maze Generation Algorithms
 *
 * Each generator returns an array of { row, col } wall positions
 * to be animated onto the grid.
 */

// ─── Recursive Division ──────────────────────────────────────
export function recursiveDivisionMaze(rows, cols, startNode, endNode) {
  const walls = [];

  // Add border walls
  const addBorder = () => {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (r === 0 || r === rows - 1 || c === 0 || c === cols - 1) {
          if (isNotSpecial(r, c, startNode, endNode)) {
            walls.push({ row: r, col: c });
          }
        }
      }
    }
  };

  addBorder();

  const divide = (rStart, rEnd, cStart, cEnd, orientation) => {
    if (rEnd - rStart < 2 || cEnd - cStart < 2) return;

    const horizontal = orientation === 'horizontal';

    // Where to draw the wall
    let wallRow, wallCol;
    if (horizontal) {
      // Pick an even row to draw wall
      const possibleRows = [];
      for (let r = rStart + 2; r < rEnd; r += 2) possibleRows.push(r);
      if (possibleRows.length === 0) return;
      wallRow = possibleRows[Math.floor(Math.random() * possibleRows.length)];

      // Pick an odd column for the passage
      const possiblePassages = [];
      for (let c = cStart + 1; c < cEnd; c += 2) possiblePassages.push(c);
      if (possiblePassages.length === 0) return;
      const passage =
        possiblePassages[Math.floor(Math.random() * possiblePassages.length)];

      for (let c = cStart + 1; c < cEnd; c++) {
        if (c !== passage && isNotSpecial(wallRow, c, startNode, endNode)) {
          walls.push({ row: wallRow, col: c });
        }
      }

      // Recurse
      divide(rStart, wallRow, cStart, cEnd, chooseOrientation(rStart, wallRow, cStart, cEnd));
      divide(wallRow, rEnd, cStart, cEnd, chooseOrientation(wallRow, rEnd, cStart, cEnd));
    } else {
      // Vertical wall
      const possibleCols = [];
      for (let c = cStart + 2; c < cEnd; c += 2) possibleCols.push(c);
      if (possibleCols.length === 0) return;
      wallCol = possibleCols[Math.floor(Math.random() * possibleCols.length)];

      const possiblePassages = [];
      for (let r = rStart + 1; r < rEnd; r += 2) possiblePassages.push(r);
      if (possiblePassages.length === 0) return;
      const passage =
        possiblePassages[Math.floor(Math.random() * possiblePassages.length)];

      for (let r = rStart + 1; r < rEnd; r++) {
        if (r !== passage && isNotSpecial(r, wallCol, startNode, endNode)) {
          walls.push({ row: r, col: wallCol });
        }
      }

      divide(rStart, rEnd, cStart, wallCol, chooseOrientation(rStart, rEnd, cStart, wallCol));
      divide(rStart, rEnd, wallCol, cEnd, chooseOrientation(rStart, rEnd, wallCol, cEnd));
    }
  };

  const orientation = chooseOrientation(1, rows - 2, 1, cols - 2);
  divide(0, rows - 1, 0, cols - 1, orientation);

  return walls;
}

function chooseOrientation(rStart, rEnd, cStart, cEnd) {
  const height = rEnd - rStart;
  const width = cEnd - cStart;
  if (width < height) return 'horizontal';
  if (height < width) return 'vertical';
  return Math.random() < 0.5 ? 'horizontal' : 'vertical';
}

function isNotSpecial(row, col, startNode, endNode) {
  if (row === startNode.row && col === startNode.col) return false;
  if (row === endNode.row && col === endNode.col) return false;
  return true;
}

// ─── Random Maze ─────────────────────────────────────────────
export function randomMaze(rows, cols, startNode, endNode) {
  const walls = [];
  const density = 0.3; // 30% walls

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!isNotSpecial(r, c, startNode, endNode)) continue;
      if (Math.random() < density) {
        walls.push({ row: r, col: c });
      }
    }
  }

  return walls;
}

// ─── Prim's Algorithm Maze ───────────────────────────────────
export function primsMaze(rows, cols, startNode, endNode) {
  const walls = [];

  // Start with all cells as walls
  const grid = Array.from({ length: rows }, () => Array(cols).fill(true));

  // Pick a random starting cell (odd coordinates for passages)
  const sr = 1 + 2 * Math.floor(Math.random() * Math.floor((rows - 1) / 2));
  const sc = 1 + 2 * Math.floor(Math.random() * Math.floor((cols - 1) / 2));
  grid[sr][sc] = false;

  // Frontier: walls that are 2 cells away from a passage
  const frontier = [];
  const addFrontier = (r, c) => {
    const dirs = [
      [0, 2],
      [2, 0],
      [0, -2],
      [-2, 0],
    ];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr > 0 && nr < rows - 1 && nc > 0 && nc < cols - 1 && grid[nr][nc]) {
        frontier.push({ row: nr, col: nc, fromRow: r, fromCol: c });
        grid[nr][nc] = false; // Mark as in frontier to avoid duplicates
      }
    }
  };

  addFrontier(sr, sc);

  while (frontier.length > 0) {
    const idx = Math.floor(Math.random() * frontier.length);
    const { row, col, fromRow, fromCol } = frontier.splice(idx, 1)[0];

    // Carve the wall between
    const wallR = (row + fromRow) / 2;
    const wallC = (col + fromCol) / 2;
    grid[wallR][wallC] = false;
    grid[row][col] = false;

    addFrontier(row, col);
  }

  // Collect wall positions
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] && isNotSpecial(r, c, startNode, endNode)) {
        walls.push({ row: r, col: c });
      }
    }
  }

  // Make sure start and end are not walled
  grid[startNode.row][startNode.col] = false;
  grid[endNode.row][endNode.col] = false;

  return walls;
}
