/**
 * Depth-First Search (DFS) — Traversal Algorithm
 *
 * Explores as deep as possible along each branch before backtracking.
 * Does NOT guarantee shortest path.
 *
 * @param {Object[][]} grid - 2D grid of node objects
 * @param {Object} startNode - { row, col }
 * @param {Object} endNode   - { row, col }
 * @returns {{ visitedNodesInOrder: Object[], shortestPath: Object[] }}
 */
export function dfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const rows = grid.length;
  const cols = grid[0].length;

  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));

  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  // Iterative DFS using a stack
  const stack = [{ row: startNode.row, col: startNode.col }];
  let found = false;

  while (stack.length > 0) {
    const { row, col } = stack.pop();

    if (visited[row][col]) continue;
    visited[row][col] = true;

    const node = grid[row][col];
    if (node.isWall) continue;

    visitedNodesInOrder.push({ row, col });

    if (row === endNode.row && col === endNode.col) {
      found = true;
      break;
    }

    // Push neighbors in reverse order so that the first direction
    // is processed first (stack is LIFO)
    for (let i = directions.length - 1; i >= 0; i--) {
      const [dr, dc] = directions[i];
      const nr = row + dr;
      const nc = col + dc;

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (visited[nr][nc]) continue;
      if (grid[nr][nc].isWall) continue;

      prev[nr][nc] = { row, col };
      stack.push({ row: nr, col: nc });
    }
  }

  // Reconstruct path
  const shortestPath = [];
  if (!found) return { visitedNodesInOrder, shortestPath: [] };

  let current = { row: endNode.row, col: endNode.col };
  while (current) {
    shortestPath.unshift(current);
    current = prev[current.row][current.col];
  }

  return { visitedNodesInOrder, shortestPath };
}
