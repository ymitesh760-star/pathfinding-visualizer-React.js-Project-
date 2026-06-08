/**
 * Dijkstra's Algorithm — Weighted Shortest Path
 *
 * Uses a simple priority queue (sorted array) to always expand the
 * lowest-cost unvisited node. Weighted nodes cost more to traverse.
 *
 * @param {Object[][]} grid - 2D grid of node objects
 * @param {Object} startNode - { row, col }
 * @param {Object} endNode   - { row, col }
 * @returns {{ visitedNodesInOrder: Object[], shortestPath: Object[] }}
 */
export function dijkstra(grid, startNode, endNode) {
  const visitedNodesInOrder = [];
  const rows = grid.length;
  const cols = grid[0].length;

  // Build distance + visited tracking
  const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const prev = Array.from({ length: rows }, () => Array(cols).fill(null));

  dist[startNode.row][startNode.col] = 0;

  // Simple priority queue using a sorted insert approach
  // For grid sizes like 20x50 this is more than fast enough
  const pq = [{ row: startNode.row, col: startNode.col, dist: 0 }];

  const directions = [
    [0, 1],
    [1, 0],
    [0, -1],
    [-1, 0],
  ];

  while (pq.length > 0) {
    // Extract the node with the smallest distance
    const current = pq.shift();
    const { row, col } = current;

    if (visited[row][col]) continue;
    visited[row][col] = true;

    const node = grid[row][col];

    // Skip walls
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
      const newDist = dist[row][col] + weight;

      if (newDist < dist[nr][nc]) {
        dist[nr][nc] = newDist;
        prev[nr][nc] = { row, col };

        // Insert into sorted priority queue
        const entry = { row: nr, col: nc, dist: newDist };
        let inserted = false;
        for (let i = 0; i < pq.length; i++) {
          if (pq[i].dist > newDist) {
            pq.splice(i, 0, entry);
            inserted = true;
            break;
          }
        }
        if (!inserted) pq.push(entry);
      }
    }
  }

  // Reconstruct shortest path
  const shortestPath = [];
  let current = { row: endNode.row, col: endNode.col };

  if (prev[current.row][current.col] === null && !(current.row === startNode.row && current.col === startNode.col)) {
    // No path found
    return { visitedNodesInOrder, shortestPath: [] };
  }

  while (current) {
    shortestPath.unshift(current);
    current = prev[current.row][current.col];
  }

  return { visitedNodesInOrder, shortestPath };
}
