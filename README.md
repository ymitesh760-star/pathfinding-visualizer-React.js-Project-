# Algorithmic Pathfinding Visualizer

An interactive React.js-based Pathfinding Visualizer that demonstrates how different pathfinding algorithms work in real-time using animations.

---

## Project Description

This project is a frontend-only web application that visualizes popular pathfinding algorithms on a 2D grid. Users can create walls, set start and end nodes, and observe how algorithms explore the grid step-by-step to find the shortest path.

---

## Tech Stack

- React.js (Vite)
- JavaScript (ES6+)
- CSS / Tailwind CSS
- Vercel (Deployment)

---

## Features

- Interactive 2D Grid System  
- Set Start Node  
- Set End Node  
- Draw Walls / Obstacles  
- Real-time Algorithm Visualization  
- Step-by-step Animation  
- Speed Control (Slow / Medium / Fast)  
- Metrics Dashboard:
  - Execution Time  
  - Visited Nodes  
  - Path Length  
- Multiple Algorithms Support  

---

## Algorithms Implemented

- Dijkstra’s Algorithm  
- A* (A-Star) Algorithm  
- Breadth-First Search (BFS)  
- Depth-First Search (DFS)  

---

## How to Use

1. Select a tool (Draw Walls / Place Start / Place End)  
2. Click or drag on the grid to create obstacles  
3. Choose an algorithm from the dropdown  
4. Click "Visualize"  
5. Observe how the algorithm finds the path step-by-step  

---

## Screenshots

### Initial Grid
This shows the initial state of the grid with start and end nodes. 
<img width="2048" height="1179" alt="Initial Grid" src="https://github.com/user-attachments/assets/d9656d91-2579-4e98-b668-2e71df09a440" /> 

### Algorithm Running
This shows the algorithm exploring nodes step-by-step. 
<img width="2048" height="1176" alt="Algorithm Running" src="https://github.com/user-attachments/assets/54555aa2-b24c-47b3-8fcb-1aacc6a4937b" />

### Final Path
This shows the shortest path found between start and end nodes. 
<img width="2048" height="1177" alt="Final path" src="https://github.com/user-attachments/assets/93aace5f-90a8-45ea-8851-d9457f0cc7f2" />
<img width="2048" height="1181" alt="Final path" src="https://github.com/user-attachments/assets/7d79b47e-4461-4df3-b9ce-e1cb8795b516" />

### Full UI
This shows the complete user interface including controls and metrics. 
<img width="2048" height="1179" alt="Full UI" src="https://github.com/user-attachments/assets/2c1fc815-3700-4fea-a5c2-436322995f86" />



---

## Live Demo

https://pathfinding-visualizer-react-js-pro.vercel.app/ 

---

## How to Run Locally

```bash
git clone https://github.com/ymitesh760-star/pathfinding-visualizer-React.js-Project-.git 
cd pathfinding-visualizer
npm install
npm run dev
