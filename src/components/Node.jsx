import React from 'react';

/**
 * Node — A single cell in the grid.
 *
 * Uses React.memo for performance: only re-renders when its
 * visual props change. During animation, we bypass React
 * and manipulate classes directly via DOM refs.
 */
const Node = React.memo(function Node({
  row,
  col,
  isStart,
  isEnd,
  isWall,
  isVisited,
  isPath,
  weight,
  onMouseDown,
  onMouseEnter,
  onMouseUp,
}) {
  let extraClass = '';
  if (isStart) extraClass = 'node-start';
  else if (isEnd) extraClass = 'node-end';
  else if (isPath) extraClass = 'node-path';
  else if (isVisited) extraClass = 'node-visited';
  else if (isWall) extraClass = 'node-wall';
  else if (weight > 1) extraClass = 'node-weight';

  return (
    <div
      id={`node-${row}-${col}`}
      className={`node ${extraClass}`}
      onMouseDown={() => onMouseDown(row, col)}
      onMouseEnter={() => onMouseEnter(row, col)}
      onMouseUp={() => onMouseUp()}
      role="gridcell"
      aria-label={`Cell ${row}, ${col}`}
    >
      {isStart && (
        <svg viewBox="0 0 24 24" className="node-icon" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
      {isEnd && (
        <svg viewBox="0 0 24 24" className="node-icon" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
      )}
      {!isStart && !isEnd && weight > 1 && (
        <svg viewBox="0 0 24 24" className="node-icon weight-icon" fill="currentColor">
          <path d="M12 3C7.03 3 3 7.03 3 12s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z" />
        </svg>
      )}
    </div>
  );
});

export default Node;
