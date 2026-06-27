import { create } from 'zustand';

export type NodeType = 'empty' | 'wall' | 'visited' | 'frontier' | 'path' | 'start' | 'end';

export interface GridNode {
  id: string;
  row: number;
  col: number;
  type: NodeType;
}

export type PathfindingAlgorithm = 'bfs' | 'dfs' | 'dijkstra' | 'astar';

export interface PathfindingStep {
  grid: GridNode[][];
  visitedCount: number;
}

interface PathfindingState {
  grid: GridNode[][];
  rows: number;
  cols: number;
  startNode: { row: number; col: number } | null;
  endNode: { row: number; col: number } | null;
  
  isPlaying: boolean;
  speed: number;
  selectedAlgorithm: PathfindingAlgorithm;
  
  steps: PathfindingStep[];
  currentStep: number;
  visitedCount: number;
  pathLength: number;

  // Actions
  setGrid: (grid: GridNode[][]) => void;
  updateNode: (row: number, col: number, type: NodeType) => void;
  setStartNode: (node: { row: number; col: number }) => void;
  setEndNode: (node: { row: number; col: number }) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setSpeed: (speed: number) => void;
  setSelectedAlgorithm: (algo: PathfindingAlgorithm) => void;
  setSteps: (steps: PathfindingStep[]) => void;
  setCurrentStep: (step: number) => void;
  setVisitedCount: (count: number) => void;
  setPathLength: (length: number) => void;
  resetGrid: (clearWalls?: boolean) => void;
}

const createInitialGrid = (rows: number, cols: number) => {
  const grid: GridNode[][] = [];
  for (let r = 0; r < rows; r++) {
    const currentRow: GridNode[] = [];
    for (let c = 0; c < cols; c++) {
      currentRow.push({ id: `node-${r}-${c}`, row: r, col: c, type: 'empty' });
    }
    grid.push(currentRow);
  }
  return grid;
};

export const usePathfindingStore = create<PathfindingState>((set) => ({
  grid: createInitialGrid(20, 40),
  rows: 20,
  cols: 40,
  startNode: { row: 10, col: 5 },
  endNode: { row: 10, col: 34 },
  
  isPlaying: false,
  speed: 20,
  selectedAlgorithm: 'bfs',
  
  steps: [],
  currentStep: 0,
  visitedCount: 0,
  pathLength: 0,

  setGrid: (grid) => set({ grid }),
  
  updateNode: (row, col, type) => set((state) => {
    const newGrid = state.grid.map(r => r.map(n => ({...n})));
    newGrid[row][col].type = type;
    return { grid: newGrid };
  }),
  
  setStartNode: (node) => set({ startNode: node }),
  setEndNode: (node) => set({ endNode: node }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setSpeed: (speed) => set({ speed }),
  setSelectedAlgorithm: (selectedAlgorithm) => set({ selectedAlgorithm }),
  setSteps: (steps) => set({ steps }),
  setCurrentStep: (currentStep) => set({ currentStep }),
  setVisitedCount: (visitedCount) => set({ visitedCount }),
  setPathLength: (pathLength) => set({ pathLength }),
  
  resetGrid: (clearWalls = false) => set((state) => {
    const newGrid = state.grid.map(row => 
      row.map(node => {
        if (node.type === 'start' || node.type === 'end') return node;
        if (!clearWalls && node.type === 'wall') return node;
        return { ...node, type: 'empty' as NodeType };
      })
    );
    // Ensure start/end nodes are marked
    if (state.startNode) newGrid[state.startNode.row][state.startNode.col].type = 'start';
    if (state.endNode) newGrid[state.endNode.row][state.endNode.col].type = 'end';
    
    return { grid: newGrid, steps: [], currentStep: 0, visitedCount: 0, pathLength: 0, isPlaying: false };
  }),
}));
