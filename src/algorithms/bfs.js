/**
 * Breadth-First Search (BFS) — Unweighted Shortest Path
 *
 * Explores nodes level by level. Guarantees the shortest path
 * in an unweighted graph (ignores weights).
 *
 * @param {Object[][]} grid - 2D grid of node objects
 * @param {Object} startNode - { row, col }
 * @param {Object} endNode   - { row, col }
 * @returns {{ visitedNodesInOrder: Object[], shortestPath: Object[] }}
 */
export function bfs(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const rows = grid.length;
  const cols = grid[0].length;

  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));

  const queue = [{ row: startNode.row, col: startNode.col }];
  visited[startNode.row][startNode.col] = true;

  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  let found = false;

  while (queue.length > 0) {
    const { row, col } = queue.shift();
    const node = grid[row][col];

    if (node.isWall) continue;

    visitedNodesInOrder.push({ row, col });

    if (row === endNode.row && col === endNode.col) {
      found = true;
      break;
    }

    for (const [dr, dc] of directions) {
      const nr = row + dr;
      const nc = col + dc;

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (visited[nr][nc]) continue;
      if (grid[nr][nc].isWall) continue;

      visited[nr][nc] = true;
      prev[nr][nc] = { row, col };
      queue.push({ row: nr, col: nc });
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
