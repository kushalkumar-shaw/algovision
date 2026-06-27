'use client';

import { useEffect, useCallback, useRef } from 'react';
import Navbar from '@/components/Navbar';
import GridCanvas from '@/components/GridCanvas';
import PathfindingControlPanel from '@/components/PathfindingControlPanel';
import CodePanel from '@/components/CodePanel';
import StatsPanel from '@/components/StatsPanel';
import { usePathfindingStore, NodeType } from '@/store/usePathfindingStore';
import { bfs, dfs, dijkstra, astar, pathfindingCodes } from '@/lib/algorithms/pathfinding';
import { AlgorithmStats } from '@/types';

function generateRandomWalls(rows: number, cols: number, density = 0.3) {
  const walls: { r: number, c: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.random() < density) {
        walls.push({ r, c });
      }
    }
  }
  return walls;
}

export default function PathfindingVisualizer() {
  const {
    grid, rows, cols, startNode, endNode,
    isPlaying, speed, selectedAlgorithm,
    steps, currentStep, visitedCount, pathLength,
    updateNode, setStartNode, setEndNode,
    setIsPlaying, setSpeed, setSelectedAlgorithm,
    setSteps, setCurrentStep, setVisitedCount, setPathLength, resetGrid
  } = usePathfindingStore();

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const calculatePath = useCallback(() => {
    if (!startNode || !endNode) return;
    resetGrid(false); // keep walls
    
    let generator;
    const start = { r: startNode.row, c: startNode.col };
    const end = { r: endNode.row, c: endNode.col };
    
    switch (selectedAlgorithm) {
      case 'bfs': generator = bfs(grid, start, end); break;
      case 'dfs': generator = dfs(grid, start, end); break;
      case 'dijkstra': generator = dijkstra(grid, start, end); break;
      case 'astar': generator = astar(grid, start, end); break;
      default: generator = bfs(grid, start, end);
    }

    const newSteps = [];
    let result = generator.next();
    // Safely limit iterations just in case
    let iterations = 0;
    while (!result.done && iterations < 20000) {
      newSteps.push(result.value);
      result = generator.next();
      iterations++;
    }
    setSteps(newSteps);
    setCurrentStep(0);
  }, [grid, startNode, endNode, selectedAlgorithm, resetGrid, setSteps, setCurrentStep]);

  // If start or end nodes change, recalculate steps if we want auto-play, or just wait for user to click play.
  // We'll calculate on play.
  
  const handlePlayPause = () => {
    if (!isPlaying && steps.length === 0) {
      calculatePath();
    }
    setIsPlaying(!isPlaying);
  };

  const handleStepForward = useCallback(() => {
    if (currentStep < steps.length) {
      const step = steps[currentStep];
      
      // We directly mutate state array for performance instead of full copy of grid array, but Zustand needs a new array reference
      // Wait, step.grid is already cloned!
      
      usePathfindingStore.setState({ 
        grid: step.grid, 
        visitedCount: step.visitedCount,
        currentStep: currentStep + 1 
      });
      
      // Check if path is formed
      let length = 0;
      step.grid.forEach(row => row.forEach(n => { if (n.type === 'path') length++ }));
      if (length > 0) setPathLength(length);

    }
  }, [currentStep, steps, setPathLength]);

  // Playback Loop
  useEffect(() => {
    if (isPlaying && currentStep < steps.length) {
      timerRef.current = setTimeout(() => {
        handleStepForward();
      }, speed);
    } else if (currentStep >= steps.length && isPlaying) {
      setIsPlaying(false);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentStep, steps.length, speed, handleStepForward]);

  const handleGenerateMaze = () => {
    resetGrid(true);
    const walls = generateRandomWalls(rows, cols, 0.25);
    walls.forEach(w => {
      // Don't overwrite start/end
      if (
        (startNode && w.r === startNode.row && w.c === startNode.col) ||
        (endNode && w.r === endNode.row && w.c === endNode.col)
      ) return;
      updateNode(w.r, w.c, 'wall');
    });
  };

  const handleReset = (clearWalls = false) => {
    setIsPlaying(false);
    resetGrid(clearWalls);
  };

  const stats: AlgorithmStats = {
    comparisons: visitedCount, // mapped to visited nodes
    swaps: pathLength, // mapped to path length
    elapsedSteps: currentStep
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      <Navbar />
      
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 flex flex-col gap-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Pathfinding Visualizer</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Draw walls, move start/end nodes, and visualize shortest path algorithms.
            </p>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          
          {/* Left Column: Visualization & Controls */}
          <div className="xl:col-span-3 space-y-6">
            <div className="flex flex-col items-center">
              <div className="mb-2 flex gap-4 text-sm text-slate-600 dark:text-slate-400 font-medium w-full px-2">
                <span className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-500 rounded-sm"></div> Start</span>
                <span className="flex items-center gap-2"><div className="w-4 h-4 bg-rose-500 rounded-sm"></div> End</span>
                <span className="flex items-center gap-2"><div className="w-4 h-4 bg-slate-800 dark:bg-slate-200 rounded-sm"></div> Wall</span>
                <span className="flex items-center gap-2"><div className="w-4 h-4 bg-sky-200 dark:bg-sky-600/60 rounded-sm"></div> Visited</span>
                <span className="flex items-center gap-2"><div className="w-4 h-4 bg-yellow-200 dark:bg-yellow-500/60 rounded-sm"></div> Frontier</span>
                <span className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-400 dark:bg-emerald-500 rounded-sm"></div> Path</span>
              </div>
              <GridCanvas 
                grid={grid} 
                onNodeUpdate={updateNode}
                startNode={startNode}
                endNode={endNode}
                onSetStartNode={setStartNode}
                onSetEndNode={setEndNode}
                disabled={isPlaying}
              />
            </div>
            
            <StatsPanel 
              stats={stats}
              labels={{
                comparisons: "Nodes Visited",
                swaps: "Path Length",
                elapsedSteps: "Steps Elapsed"
              }}
            />
            {/* Custom overlay or we can accept generic labels, wait StatsPanel has hardcoded labels */}
            
            <PathfindingControlPanel
              isPlaying={isPlaying}
              onPlayPause={handlePlayPause}
              onStepForward={handleStepForward}
              onReset={handleReset}
              onGenerateMaze={handleGenerateMaze}
              speed={speed}
              onSpeedChange={setSpeed}
              selectedAlgorithm={selectedAlgorithm}
              onAlgorithmChange={setSelectedAlgorithm}
            />
          </div>

          {/* Right Column: Code Panel */}
          <div className="xl:col-span-1 h-[600px] xl:h-[auto]">
            <CodePanel code={pathfindingCodes[selectedAlgorithm]} />
          </div>

        </div>

      </main>
    </div>
  );
}
