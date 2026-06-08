import React from 'react';

/**
 * Dashboard — Legend + Metrics display panel.
 */
function Dashboard({ metrics, selectedAlgorithm }) {
  const legendItems = [
    { label: 'Start Node', className: 'legend-start', icon: '▶' },
    { label: 'End Node', className: 'legend-end', icon: '🎯' },
    { label: 'Wall', className: 'legend-wall', icon: '' },
    { label: 'Weight', className: 'legend-weight', icon: '⚖️' },
    { label: 'Visited', className: 'legend-visited', icon: '' },
    { label: 'Shortest Path', className: 'legend-path', icon: '' },
  ];

  const algorithmNames = {
    dijkstra: "Dijkstra's Algorithm",
    astar: 'A* Search',
    bfs: 'Breadth-First Search',
    dfs: 'Depth-First Search',
  };

  const algorithmDescriptions = {
    dijkstra: 'Finds the shortest path in weighted graphs using a priority queue. Guarantees optimal path.',
    astar: 'Uses heuristics (Manhattan distance) to guide search toward the goal. Faster than Dijkstra with optimal results.',
    bfs: 'Explores all neighbors at current depth before moving deeper. Guarantees shortest path in unweighted graphs.',
    dfs: 'Explores as far as possible along each branch. Does NOT guarantee the shortest path.',
  };

  return (
    <div className="dashboard">
      {/* Algorithm Info */}
      <div className="dashboard-card algorithm-info">
        <h3 className="dashboard-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="title-icon">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          {algorithmNames[selectedAlgorithm]}
        </h3>
        <p className="algorithm-description">
          {algorithmDescriptions[selectedAlgorithm]}
        </p>
        <div className="algorithm-badges">
          {(selectedAlgorithm === 'dijkstra' || selectedAlgorithm === 'astar') && (
            <span className="badge badge-weighted">Weighted</span>
          )}
          {selectedAlgorithm !== 'dfs' && (
            <span className="badge badge-optimal">Optimal Path</span>
          )}
          {selectedAlgorithm === 'dfs' && (
            <span className="badge badge-warning">Non-optimal</span>
          )}
        </div>
      </div>

      {/* Metrics */}
      <div className="dashboard-card metrics-card">
        <h3 className="dashboard-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="title-icon">
            <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
          </svg>
          Metrics
        </h3>
        <div className="metrics-grid">
          <div className="metric">
            <span className="metric-value">
              {metrics.executionTime !== null ? `${metrics.executionTime}` : '—'}
            </span>
            <span className="metric-label">Time (ms)</span>
          </div>
          <div className="metric">
            <span className="metric-value">
              {metrics.visitedNodes !== null ? metrics.visitedNodes : '—'}
            </span>
            <span className="metric-label">Visited Nodes</span>
          </div>
          <div className="metric">
            <span className="metric-value">
              {metrics.pathLength !== null ? metrics.pathLength : '—'}
            </span>
            <span className="metric-label">Path Length</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="dashboard-card legend-card">
        <h3 className="dashboard-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="title-icon">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
          Legend
        </h3>
        <div className="legend-items">
          {legendItems.map((item) => (
            <div key={item.label} className="legend-item">
              <div className={`legend-swatch ${item.className}`}>
                {item.icon && <span>{item.icon}</span>}
              </div>
              <span className="legend-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="dashboard-card instructions-card">
        <h3 className="dashboard-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="title-icon">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
            <polyline points="14,2 14,8 20,8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          How to Use
        </h3>
        <ul className="instructions-list">
          <li>Select <strong>Draw Walls</strong> tool and click/drag to place walls</li>
          <li>Select <strong>Add Weights</strong> tool + click to add weighted nodes</li>
          <li>Use <strong>Place Start</strong> / <strong>Place End</strong> to reposition nodes</li>
          <li>Choose an algorithm and click <strong>Visualize</strong></li>
          <li>Adjust speed and try different algorithms to compare!</li>
        </ul>
      </div>
    </div>
  );
}

export default React.memo(Dashboard);
