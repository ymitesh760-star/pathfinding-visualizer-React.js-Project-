/**
 * Helper utilities for the Pathfinding Visualizer
 */

/**
 * Create a fresh 2D grid of node objects.
 */
export function createGrid(rows, cols, startNode, endNode) {
  const grid = [];
  for (let r = 0; r < rows; r++) {
    const row = [];
    for (let c = 0; c < cols; c++) {
      row.push({
        row: r,
        col: c,
        isStart: r === startNode.row && c === startNode.col,
        isEnd: r === endNode.row && c === endNode.col,
        isWall: false,
        isVisited: false,
        isPath: false,
        weight: 1,
      });
    }
    grid.push(row);
  }
  return grid;
}

/**
 * Deep-clone the grid (for immutable state updates).
 */
export function cloneGrid(grid) {
  return grid.map((row) => row.map((node) => ({ ...node })));
}

/**
 * Clear visited + path flags from the grid (keep walls and weights).
 */
export function clearPath(grid) {
  return grid.map((row) =>
    row.map((node) => ({
      ...node,
      isVisited: false,
      isPath: false,
    }))
  );
}

/**
 * Clear everything except start and end.
 */
export function clearBoard(grid, startNode, endNode) {
  return grid.map((row) =>
    row.map((node) => ({
      ...node,
      isWall: false,
      isVisited: false,
      isPath: false,
      weight: 1,
      isStart: node.row === startNode.row && node.col === startNode.col,
      isEnd: node.row === endNode.row && node.col === endNode.col,
    }))
  );
}

// ─── LocalStorage helpers ────────────────────────────────────

const STORAGE_KEY = 'pathfinder-saved-grids';

export function saveGridToStorage(name, grid, startNode, endNode) {
  const saved = getSavedGrids();
  saved[name] = {
    grid: grid.map((row) =>
      row.map((node) => ({
        row: node.row,
        col: node.col,
        isWall: node.isWall,
        weight: node.weight,
      }))
    ),
    startNode,
    endNode,
    savedAt: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}

export function loadGridFromStorage(name, rows, cols) {
  const saved = getSavedGrids();
  if (!saved[name]) return null;

  const { grid: savedGrid, startNode, endNode } = saved[name];
  const grid = createGrid(rows, cols, startNode, endNode);

  for (const row of savedGrid) {
    for (const node of row) {
      if (node.row < rows && node.col < cols) {
        grid[node.row][node.col].isWall = node.isWall;
        grid[node.row][node.col].weight = node.weight || 1;
      }
    }
  }

  return { grid, startNode, endNode };
}

export function getSavedGrids() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export function deleteSavedGrid(name) {
  const saved = getSavedGrids();
  delete saved[name];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
}
