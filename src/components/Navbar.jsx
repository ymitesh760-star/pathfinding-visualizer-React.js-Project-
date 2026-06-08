import React, { useState } from 'react';

/**
 * Navbar — Top control panel for the Pathfinding Visualizer.
 */
function Navbar({
  selectedAlgorithm,
  onAlgorithmChange,
  selectedMaze,
  onMazeChange,
  speed,
  onSpeedChange,
  onVisualize,
  onClearBoard,
  onClearPath,
  onSaveGrid,
  onLoadGrid,
  savedGrids,
  isRunning,
  interactionMode,
  onInteractionModeChange,
}) {
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [loadModalOpen, setLoadModalOpen] = useState(false);
  const [saveName, setSaveName] = useState('');

  const algorithms = [
    { value: 'dijkstra', label: "Dijkstra's Algorithm", badge: 'Weighted' },
    { value: 'astar', label: 'A* Search', badge: 'Weighted' },
    { value: 'bfs', label: 'Breadth-First Search', badge: 'Unweighted' },
    { value: 'dfs', label: 'Depth-First Search', badge: 'No shortest' },
  ];

  const mazes = [
    { value: 'recursive', label: 'Recursive Division' },
    { value: 'random', label: 'Random Maze' },
    { value: 'prims', label: "Prim's Algorithm" },
  ];

  const speeds = [
    { value: 50, label: 'Slow' },
    { value: 20, label: 'Medium' },
    { value: 5, label: 'Fast' },
  ];

  const interactionModes = [
    { value: 'wall', label: 'Draw Walls', icon: '🧱' },
    { value: 'weight', label: 'Add Weights', icon: '⚖️' },
    { value: 'start', label: 'Place Start', icon: '▶' },
    { value: 'end', label: 'Place End', icon: '🎯' },
  ];

  const handleSave = () => {
    if (saveName.trim()) {
      onSaveGrid(saveName.trim());
      setSaveName('');
      setSaveModalOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <div className="brand-text">
          <h1>Pathfinding Visualizer</h1>
          <span className="brand-subtitle">Algorithmic Exploration Tool</span>
        </div>
      </div>

      <div className="navbar-controls">
        {/* Algorithm Selector */}
        <div className="control-group">
          <label className="control-label">Algorithm</label>
          <select
            id="algorithm-select"
            className="control-select"
            value={selectedAlgorithm}
            onChange={(e) => onAlgorithmChange(e.target.value)}
            disabled={isRunning}
          >
            {algorithms.map((algo) => (
              <option key={algo.value} value={algo.value}>
                {algo.label}
              </option>
            ))}
          </select>
        </div>

        {/* Maze Selector */}
        <div className="control-group">
          <label className="control-label">Maze</label>
          <select
            id="maze-select"
            className="control-select"
            value={selectedMaze}
            onChange={(e) => onMazeChange(e.target.value)}
            disabled={isRunning}
          >
            <option value="">Select Maze...</option>
            {mazes.map((maze) => (
              <option key={maze.value} value={maze.value}>
                {maze.label}
              </option>
            ))}
          </select>
        </div>

        {/* Speed Control */}
        <div className="control-group">
          <label className="control-label">Speed</label>
          <div className="speed-buttons">
            {speeds.map((s) => (
              <button
                key={s.value}
                className={`speed-btn ${speed === s.value ? 'active' : ''}`}
                onClick={() => onSpeedChange(s.value)}
                disabled={isRunning}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interaction Mode */}
        <div className="control-group">
          <label className="control-label">Tool</label>
          <div className="mode-buttons">
            {interactionModes.map((mode) => (
              <button
                key={mode.value}
                className={`mode-btn ${interactionMode === mode.value ? 'active' : ''}`}
                onClick={() => onInteractionModeChange(mode.value)}
                disabled={isRunning}
                title={mode.label}
              >
                <span className="mode-icon">{mode.icon}</span>
                <span className="mode-label">{mode.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="control-group action-buttons">
          <button
            id="visualize-btn"
            className="btn btn-primary"
            onClick={onVisualize}
            disabled={isRunning}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="btn-icon">
              <path d="M8 5v14l11-7z" />
            </svg>
            Visualize
          </button>
          <button
            id="clear-path-btn"
            className="btn btn-secondary"
            onClick={onClearPath}
            disabled={isRunning}
          >
            Clear Path
          </button>
          <button
            id="clear-board-btn"
            className="btn btn-danger"
            onClick={onClearBoard}
            disabled={isRunning}
          >
            Clear Board
          </button>
        </div>

        {/* Save/Load */}
        <div className="control-group save-load-group">
          <button
            className="btn btn-ghost"
            onClick={() => setSaveModalOpen(true)}
            disabled={isRunning}
            title="Save Grid"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
              <polyline points="17,21 17,13 7,13 7,21" />
              <polyline points="7,3 7,8 15,8" />
            </svg>
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => setLoadModalOpen(true)}
            disabled={isRunning}
            title="Load Grid"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7,10 12,15 17,10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Save Modal */}
      {saveModalOpen && (
        <div className="modal-overlay" onClick={() => setSaveModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Save Grid Layout</h3>
            <input
              type="text"
              className="modal-input"
              placeholder="Enter a name..."
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              autoFocus
            />
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={handleSave}>
                Save
              </button>
              <button className="btn btn-secondary" onClick={() => setSaveModalOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Load Modal */}
      {loadModalOpen && (
        <div className="modal-overlay" onClick={() => setLoadModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Load Saved Grid</h3>
            {Object.keys(savedGrids).length === 0 ? (
              <p className="modal-empty">No saved grids yet.</p>
            ) : (
              <ul className="saved-grids-list">
                {Object.entries(savedGrids).map(([name, data]) => (
                  <li key={name} className="saved-grid-item">
                    <div className="saved-grid-info">
                      <span className="saved-grid-name">{name}</span>
                      <span className="saved-grid-date">
                        {new Date(data.savedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        onLoadGrid(name);
                        setLoadModalOpen(false);
                      }}
                    >
                      Load
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setLoadModalOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default React.memo(Navbar);
