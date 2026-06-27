import { Play, Pause, RotateCcw, StepForward, Eraser, Map } from 'lucide-react';
import { PathfindingAlgorithm } from '@/store/usePathfindingStore';

interface PathfindingControlPanelProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onStepForward: () => void;
  onReset: (clearWalls?: boolean) => void;
  onGenerateMaze: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  selectedAlgorithm: PathfindingAlgorithm;
  onAlgorithmChange: (alg: PathfindingAlgorithm) => void;
  disabled?: boolean;
}

export default function PathfindingControlPanel({
  isPlaying,
  onPlayPause,
  onStepForward,
  onReset,
  onGenerateMaze,
  speed,
  onSpeedChange,
  selectedAlgorithm,
  onAlgorithmChange,
  disabled = false
}: PathfindingControlPanelProps) {
  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
      
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Playback Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onPlayPause}
            disabled={disabled}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 transition-colors"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
          </button>
          
          <button
            onClick={onStepForward}
            disabled={isPlaying || disabled}
            className="p-3 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
            title="Step Forward"
          >
            <StepForward className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => onReset(false)}
            disabled={isPlaying || disabled}
            className="p-3 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
            title="Reset Path"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Algorithm Selector */}
        <div className="flex-1 min-w-[200px]">
          <select
            value={selectedAlgorithm}
            onChange={(e) => onAlgorithmChange(e.target.value as PathfindingAlgorithm)}
            disabled={isPlaying || disabled}
            className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
          >
            <option value="bfs">Breadth-First Search (BFS)</option>
            <option value="dfs">Depth-First Search (DFS)</option>
            <option value="dijkstra">Dijkstra's Algorithm</option>
            <option value="astar">A* Search</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-700">
        
        {/* Speed Slider */}
        <div className="space-y-2 md:col-span-2 lg:col-span-1">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Animation Delay: {speed}ms
            </label>
          </div>
          <input
            type="range"
            min="5"
            max="200"
            step="5"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="w-full accent-emerald-600 direction-rtl"
            style={{ direction: 'rtl' }}
          />
        </div>
        
        {/* Map Actions */}
        <div className="flex flex-wrap gap-2 items-end lg:justify-end">
          <button
            onClick={onGenerateMaze}
            disabled={isPlaying || disabled}
            className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
          >
            <Map className="w-4 h-4" />
            <span>Random Walls</span>
          </button>
          
          <button
            onClick={() => onReset(true)}
            disabled={isPlaying || disabled}
            className="flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-lg bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-400 hover:bg-rose-200 dark:hover:bg-rose-900/50 disabled:opacity-50 transition-colors"
          >
            <Eraser className="w-4 h-4" />
            <span>Clear Grid</span>
          </button>
        </div>

      </div>
    </div>
  );
}
