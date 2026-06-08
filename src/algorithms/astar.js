/**
 * A* Search Algorithm — Heuristic-based Weighted Shortest Path
 *
 * Uses f = g + h where:
 *   g = actual cost from start
 *   h = Manhattan distance heuristic to end
 *
 * @param {Object[][]} grid - 2D grid of node objects
 * @param {Object} startNode - { row, col }
 * @param {Object} endNode   - { row, col }
 * @returns {{ visitedNodesInOrder: Object[], shortestPath: Object[] }}
 */
export function astar(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const rows = grid.length;
  const cols = grid[0].length;

  const gScore = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const fScore = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));

  const heuristic = (r, c) =>
    Math.abs(r - endNode.row) + Math.abs(c - endNode.col);

  gScore[startNode.row][startNode.col] = 0;
  fScore[startNode.row][startNode.col] = heuristic(startNode.row, startNode.col);

  // Open set as sorted array by fScore
  const openSet = [
    {
      row: startNode.row,
      col: startNode.col,
      f: fScore[startNode.row][startNode.col],
    },
  ];

  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  while (openSet.length > 0) {
    const current = openSet.shift();
    const { row, col } = current;

    if (visited[row][col]) continue;
    visited[row][col] = true;

    const node = grid[row][col];
    if (node.isWall) continue;

    visitedNodesInOrder.push({ row, col });

    // Reached the end
    if (row === endNode.row && col === endNode.col) {
      break;
    }

    for (const [dr, dc] of directions) {
      const nr = row + dr;
      const nc = col + dc;

      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (visited[nr][nc]) continue;
      if (grid[nr][nc].isWall) continue;

      const weight = grid[nr][nc].weight || 1;
      const tentativeG = gScore[row][col] + weight;

      if (tentativeG < gScore[nr][nc]) {
        gScore[nr][nc] = tentativeG;
        fScore[nr][nc] = tentativeG + heuristic(nr, nc);
        prev[nr][nc] = { row, col };

        const entry = { row: nr, col: nc, f: fScore[nr][nc] };
        let inserted = false;
        for (let i = 0; i < openSet.length; i++) {
          if (openSet[i].f > entry.f) {
            openSet.splice(i, 0, entry);
            inserted = true;
            break;
          }
        }
        if (!inserted) openSet.push(entry);
      }
    }
  }

  // Reconstruct path
  const shortestPath = [];
  let current = { row: endNode.row, col: endNode.col };

  if (
    prev[current.row][current.col] === null &&
    !(current.row === startNode.row && current.col === startNode.col)
  ) {
    return { visitedNodesInOrder, shortestPath: [] };
  }

  while (current) {
    shortestPath.unshift(current);
    current = prev[current.row][current.col];
  }

  return { visitedNodesInOrder, shortestPath };
}
