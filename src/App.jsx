import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Grid from './components/Grid';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import { dijkstra } from './algorithms/dijkstra';
import { astar } from './algorithms/astar';
import { bfs } from './algorithms/bfs';
import { dfs } from './algorithms/dfs';
import {
  recursiveDivisionMaze,
  randomMaze,
  primsMaze,
} from './algorithms/mazeGenerators';
import {
  createGrid,
  clearPath,
  clearBoard,
  saveGridToStorage,
  loadGridFromStorage,
  getSavedGrids,
} from './utils/helpers';
import './App.css';

const ROWS = 20;
const COLS = 50;
const DEFAULT_START = { row: 10, col: 5 };
const DEFAULT_END = { row: 10, col: 44 };

const algorithms = {
  dijkstra,
  astar,
  bfs,
  dfs,
};

const mazeGenerators = {
  recursive: recursiveDivisionMaze,
  random: randomMaze,
  prims: primsMaze,
};

function App() {
  const [grid, setGrid] = useState(() =>
    createGrid(ROWS, COLS, DEFAULT_START, DEFAULT_END)
  );
  const [startNode, setStartNode] = useState(DEFAULT_START);
  const [endNode, setEndNode] = useState(DEFAULT_END);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('dijkstra');
  const [selectedMaze, setSelectedMaze] = useState('');
  const [speed, setSpeed] = useState(20);
  const [isRunning, setIsRunning] = useState(false);
  const [interactionMode, setInteractionMode] = useState('wall');
  const [metrics, setMetrics] = useState({
    executionTime: null,
    visitedNodes: null,
    pathLength: null,
  });
  const [savedGrids, setSavedGrids] = useState(() => getSavedGrids());

  const isMouseDown = useRef(false);
  const animationTimeouts = useRef([]);

  // Clean up timeouts on unmount
  useEffect(() => {
    return () => {
      animationTimeouts.current.forEach(clearTimeout);
    };
  }, []);

  // ─── Mouse interaction handlers ─────────────────────────────
  const handleMouseDown = useCallback(
    (row, col) => {
      if (isRunning) return;
      isMouseDown.current = true;

      setGrid((prev) => {
        const newGrid = prev.map((r) => r.map((n) => ({ ...n })));

        if (interactionMode === 'wall') {
          if (!newGrid[row][col].isStart && !newGrid[row][col].isEnd) {
            newGrid[row][col].isWall = !newGrid[row][col].isWall;
            if (newGrid[row][col].isWall) newGrid[row][col].weight = 1;
          }
        } else if (interactionMode === 'weight') {
          if (!newGrid[row][col].isStart && !newGrid[row][col].isEnd && !newGrid[row][col].isWall) {
            newGrid[row][col].weight = newGrid[row][col].weight > 1 ? 1 : 5;
          }
        } else if (interactionMode === 'start') {
          // Remove old start
          newGrid[startNode.row][startNode.col].isStart = false;
          newGrid[row][col].isStart = true;
          newGrid[row][col].isWall = false;
          newGrid[row][col].weight = 1;
          setStartNode({ row, col });
        } else if (interactionMode === 'end') {
          // Remove old end
          newGrid[endNode.row][endNode.col].isEnd = false;
          newGrid[row][col].isEnd = true;
          newGrid[row][col].isWall = false;
          newGrid[row][col].weight = 1;
          setEndNode({ row, col });
        }

        return newGrid;
      });
    },
    [isRunning, interactionMode, startNode, endNode]
  );

  const handleMouseEnter = useCallback(
    (row, col) => {
      if (!isMouseDown.current || isRunning) return;
      if (interactionMode !== 'wall' && interactionMode !== 'weight') return;

      setGrid((prev) => {
        const newGrid = prev.map((r) => r.map((n) => ({ ...n })));

        if (interactionMode === 'wall') {
          if (!newGrid[row][col].isStart && !newGrid[row][col].isEnd) {
            newGrid[row][col].isWall = true;
            newGrid[row][col].weight = 1;
          }
        } else if (interactionMode === 'weight') {
          if (!newGrid[row][col].isStart && !newGrid[row][col].isEnd && !newGrid[row][col].isWall) {
            newGrid[row][col].weight = 5;
          }
        }

        return newGrid;
      });
    },
    [isRunning, interactionMode]
  );

  const handleMouseUp = useCallback(() => {
    isMouseDown.current = false;
  }, []);

  // Global mouseup to handle when mouse leaves the grid
  useEffect(() => {
    const handler = () => {
      isMouseDown.current = false;
    };
    window.addEventListener('mouseup', handler);
    return () => window.removeEventListener('mouseup', handler);
  }, []);

  // ─── Visualization ─────────────────────────────────────────
  const handleVisualize = useCallback(() => {
    if (isRunning) return;

    // Clear previous visualization
    const clearedGrid = clearPath(grid);
    setGrid(clearedGrid);
    setMetrics({ executionTime: null, visitedNodes: null, pathLength: null });

    // Clear any old animation classes from DOM
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const el = document.getElementById(`node-${r}-${c}`);
        if (el) {
          el.classList.remove('node-visited', 'node-path', 'node-visited-animate', 'node-path-animate');
        }
      }
    }

    setIsRunning(true);

    // Run algorithm
    const algo = algorithms[selectedAlgorithm];
    const startTime = performance.now();
    const { visitedNodesInOrder, shortestPath } = algo(
      clearedGrid,
      startNode,
      endNode
    );
    const endTime = performance.now();
    const executionTime = Math.round((endTime - startTime) * 100) / 100;

    // Update metrics
    setMetrics({
      executionTime,
      visitedNodes: visitedNodesInOrder.length,
      pathLength: shortestPath.length > 0 ? shortestPath.length : 0,
    });

    // ─── Animation via direct DOM manipulation ────────────
    // This avoids React re-renders for each frame
    animationTimeouts.current = [];

    for (let i = 0; i < visitedNodesInOrder.length; i++) {
      const timeout = setTimeout(() => {
        const { row, col } = visitedNodesInOrder[i];
        const el = document.getElementById(`node-${row}-${col}`);
        if (el && !grid[row][col]?.isStart && !grid[row][col]?.isEnd) {
          el.classList.add('node-visited-animate');
        }
      }, speed * i);
      animationTimeouts.current.push(timeout);
    }

    // Animate shortest path after visited nodes
    const pathDelay = speed * visitedNodesInOrder.length;
    for (let i = 0; i < shortestPath.length; i++) {
      const timeout = setTimeout(() => {
        const { row, col } = shortestPath[i];
        const el = document.getElementById(`node-${row}-${col}`);
        if (el) {
          el.classList.remove('node-visited-animate');
          el.classList.add('node-path-animate');
        }
      }, pathDelay + 40 * i);
      animationTimeouts.current.push(timeout);
    }

    // Finalize: sync state with DOM after animation completes
    const finalTimeout = setTimeout(() => {
      setGrid((prev) => {
        const newGrid = prev.map((r) => r.map((n) => ({ ...n })));
        for (const { row, col } of visitedNodesInOrder) {
          newGrid[row][col].isVisited = true;
        }
        for (const { row, col } of shortestPath) {
          newGrid[row][col].isPath = true;
          newGrid[row][col].isVisited = false;
        }
        return newGrid;
      });
      setIsRunning(false);
    }, pathDelay + 40 * shortestPath.length + 100);
    animationTimeouts.current.push(finalTimeout);
  }, [grid, isRunning, selectedAlgorithm, speed, startNode, endNode]);

  // ─── Clear handlers ────────────────────────────────────────
  const handleClearBoard = useCallback(() => {
    if (isRunning) return;
    animationTimeouts.current.forEach(clearTimeout);
    // Clear DOM animation classes
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const el = document.getElementById(`node-${r}-${c}`);
        if (el) {
          el.classList.remove('node-visited', 'node-path', 'node-visited-animate', 'node-path-animate');
        }
      }
    }
    setGrid(clearBoard(grid, startNode, endNode));
    setMetrics({ executionTime: null, visitedNodes: null, pathLength: null });
  }, [grid, isRunning, startNode, endNode]);

  const handleClearPath = useCallback(() => {
    if (isRunning) return;
    animationTimeouts.current.forEach(clearTimeout);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const el = document.getElementById(`node-${r}-${c}`);
        if (el) {
          el.classList.remove('node-visited', 'node-path', 'node-visited-animate', 'node-path-animate');
        }
      }
    }
    setGrid(clearPath(grid));
    setMetrics({ executionTime: null, visitedNodes: null, pathLength: null });
  }, [grid, isRunning]);

  // ─── Maze generation ──────────────────────────────────────
  const handleMazeChange = useCallback(
    (mazeType) => {
      setSelectedMaze(mazeType);
      if (!mazeType || isRunning) return;

      // Clear board first
      const fresh = clearBoard(grid, startNode, endNode);
      // Clear DOM animation classes
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const el = document.getElementById(`node-${r}-${c}`);
          if (el) {
            el.classList.remove('node-visited', 'node-path', 'node-visited-animate', 'node-path-animate');
          }
        }
      }
      setMetrics({ executionTime: null, visitedNodes: null, pathLength: null });

      const generator = mazeGenerators[mazeType];
      const walls = generator(ROWS, COLS, startNode, endNode);

      // Animate wall placement
      setIsRunning(true);
      animationTimeouts.current = [];

      for (let i = 0; i < walls.length; i++) {
        const timeout = setTimeout(() => {
          const { row, col } = walls[i];
          const el = document.getElementById(`node-${row}-${col}`);
          if (el) {
            el.classList.add('node-wall');
          }
        }, 10 * i);
        animationTimeouts.current.push(timeout);
      }

      // Sync state
      const finalTimeout = setTimeout(() => {
        setGrid(() => {
          const newGrid = fresh.map((r) => r.map((n) => ({ ...n })));
          for (const { row, col } of walls) {
            newGrid[row][col].isWall = true;
          }
          return newGrid;
        });
        setIsRunning(false);
        setSelectedMaze('');
      }, 10 * walls.length + 100);
      animationTimeouts.current.push(finalTimeout);
    },
    [grid, isRunning, startNode, endNode]
  );

  // ─── Save / Load ──────────────────────────────────────────
  const handleSaveGrid = useCallback(
    (name) => {
      saveGridToStorage(name, grid, startNode, endNode);
      setSavedGrids(getSavedGrids());
    },
    [grid, startNode, endNode]
  );

  const handleLoadGrid = useCallback(
    (name) => {
      const result = loadGridFromStorage(name, ROWS, COLS);
      if (result) {
        // Clear DOM
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const el = document.getElementById(`node-${r}-${c}`);
            if (el) {
              el.classList.remove('node-visited', 'node-path', 'node-visited-animate', 'node-path-animate');
            }
          }
        }
        setGrid(result.grid);
        setStartNode(result.startNode);
        setEndNode(result.endNode);
        setMetrics({ executionTime: null, visitedNodes: null, pathLength: null });
      }
    },
    []
  );

  return (
    <div className="app">
      <Navbar
        selectedAlgorithm={selectedAlgorithm}
        onAlgorithmChange={setSelectedAlgorithm}
        selectedMaze={selectedMaze}
        onMazeChange={handleMazeChange}
        speed={speed}
        onSpeedChange={setSpeed}
        onVisualize={handleVisualize}
        onClearBoard={handleClearBoard}
        onClearPath={handleClearPath}
        onSaveGrid={handleSaveGrid}
        onLoadGrid={handleLoadGrid}
        savedGrids={savedGrids}
        isRunning={isRunning}
        interactionMode={interactionMode}
        onInteractionModeChange={setInteractionMode}
      />
      <div className="main-content">
        <Grid
          grid={grid}
          onMouseDown={handleMouseDown}
          onMouseEnter={handleMouseEnter}
          onMouseUp={handleMouseUp}
        />
        <Dashboard
          metrics={metrics}
          selectedAlgorithm={selectedAlgorithm}
        />
      </div>
      <Analytics />
    </div>
  );
}

export default App;
