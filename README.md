# AlgoVision 🚀

AlgoVision is an interactive, fully client-side web application designed to help students, developers, and educators visualize complex algorithms and data structures in real-time. Built with modern web technologies, it provides an intuitive, step-by-step learning experience.

## ✨ Features

### 📊 Sorting Visualizer
- **Algorithms:** Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, and Heap Sort.
- **Features:** 
  - Real-time step-by-step playback with speed control.
  - Live code panel showing the exact line of execution.
  - Dynamic time and space complexity badges.
  - Live statistics tracking array comparisons and swaps.

### 🗺️ Pathfinding Visualizer
- **Algorithms:** Breadth-First Search (BFS), Depth-First Search (DFS), Dijkstra's Algorithm, and A* Search.
- **Features:**
  - Interactive grid to draw walls and move start/end nodes.
  - Maze generation.
  - Visual distinction between unvisited nodes, frontiers, visited nodes, and the final shortest path.

### 📦 Data Structures Playground
- **Structures:** Stack (LIFO), Queue (FIFO), Linked List, and Binary Search Tree (BST).
- **Features:**
  - Interactive UI to push, pop, enqueue, dequeue, append, insert, and delete nodes.
  - Smooth micro-animations powered by Framer Motion to illustrate data flow.

### 🎨 Modern UI/UX
- **Aesthetics:** Stunning dark and light modes, glassmorphism, responsive layouts, and Tailwind v4 styling.
- **Performance:** State management with Zustand ensures seamless UI updates without blocking the main thread or causing unnecessary re-renders.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router, React 18+)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

First, ensure you have Node.js installed. Then, clone the repository and install the dependencies:

\`\`\`bash
npm install
\`\`\`

Run the development server:

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

\`\`\`text
/app
  /page.tsx                  # Landing page
  /sorting/page.tsx          # Sorting Visualizer module
  /pathfinding/page.tsx      # Pathfinding Visualizer module
  /data-structures/page.tsx  # Data Structures module
  /globals.css               # Global Tailwind & Custom CSS
/components
  /ds                        # Data Structure visualizer components
  Navbar.tsx                 # Global Navigation
  Footer.tsx                 # Global Footer
  ControlPanel.tsx           # Playback controls
  VisualizerCanvas.tsx       # Sorting Canvas
  GridCanvas.tsx             # Pathfinding Grid
  CodePanel.tsx              # Syntax highlighted algorithm code
  StatsPanel.tsx             # Live metric tracking
/store
  useVisualizerStore.ts      # Zustand store for Sorting
  usePathfindingStore.ts     # Zustand store for Pathfinding
  useDataStructuresStore.ts  # Zustand store for Data Structures
/lib/algorithms
  sorting.ts                 # Sorting generator functions
  pathfinding.ts             # Pathfinding generator functions
/types
  index.ts                   # Shared TypeScript interfaces
\`\`\`

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
