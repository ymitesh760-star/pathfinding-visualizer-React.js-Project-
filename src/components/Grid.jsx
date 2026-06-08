import React, { useCallback } from 'react';
import Node from './Node';

/**
 * Grid — Renders the 2D pathfinding grid.
 *
 * Handles mouse interactions for wall drawing and
 * start/end node placement.
 */
function Grid({
  grid,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) {
  const handleMouseDown = useCallback(
    (row, col) => onMouseDown(row, col),
    [onMouseDown]
  );

  const handleMouseEnter = useCallback(
    (row, col) => onMouseEnter(row, col),
    [onMouseEnter]
  );

  const handleMouseUp = useCallback(
    () => onMouseUp(),
    [onMouseUp]
  );

  return (
    <div className="grid-container" role="grid" aria-label="Pathfinding grid">
      <div
        className="grid"
        style={{
          gridTemplateColumns: `repeat(${grid[0].length}, 1fr)`,
          gridTemplateRows: `repeat(${grid.length}, 1fr)`,
        }}
      >
        {grid.map((row, rowIdx) =>
          row.map((node, colIdx) => (
            <Node
              key={`${rowIdx}-${colIdx}`}
              row={rowIdx}
              col={colIdx}
              isStart={node.isStart}
              isEnd={node.isEnd}
              isWall={node.isWall}
              isVisited={node.isVisited}
              isPath={node.isPath}
              weight={node.weight}
              onMouseDown={handleMouseDown}
              onMouseEnter={handleMouseEnter}
              onMouseUp={handleMouseUp}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default React.memo(Grid);
