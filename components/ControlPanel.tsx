import { Play, Pause, RotateCcw, StepForward, Shuffle } from 'lucide-react';
import { AlgorithmType } from '@/types';

interface ControlPanelProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onShuffle: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  arraySize: number;
  onArraySizeChange: (size: number) => void;
  selectedAlgorithm: AlgorithmType;
  onAlgorithmChange: (alg: AlgorithmType) => void;
  disabled?: boolean;
}

export default function ControlPanel({
  isPlaying,
  onPlayPause,
  onStepForward,
  onReset,
  onShuffle,
  speed,
  onSpeedChange,
  arraySize,
  onArraySizeChange,
  selectedAlgorithm,
  onAlgorithmChange,
  disabled = false
}: ControlPanelProps) {
  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
      
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Playback Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onPlayPause}
            disabled={disabled}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-50 transition-colors"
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
            onClick={onReset}
            disabled={isPlaying || disabled}
            className="p-3 rounded-full bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Algorithm Selector */}
        <div className="flex-1 min-w-[200px]">
          <select
            value={selectedAlgorithm}
            onChange={(e) => onAlgorithmChange(e.target.value as AlgorithmType)}
            disabled={isPlaying || disabled}
            className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            <option value="bubble">Bubble Sort</option>
            <option value="selection">Selection Sort</option>
            <option value="insertion">Insertion Sort</option>
            <option value="merge">Merge Sort</option>
            <option value="quick">Quick Sort</option>
            <option value="heap">Heap Sort</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-700">
        {/* Array Size Slider */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-300">Array Size: {arraySize}</label>
          </div>
          <input
            type="range"
            min="5"
            max="100"
            value={arraySize}
            onChange={(e) => onArraySizeChange(Number(e.target.value))}
            disabled={isPlaying || disabled}
            className="w-full accent-indigo-600"
          />
        </div>

        {/* Speed Slider */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Animation Delay: {speed}ms
            </label>
          </div>
          <input
            type="range"
            min="10"
            max="500"
            step="10"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            className="w-full accent-indigo-600 direction-rtl"
            style={{ direction: 'rtl' }}
          />
        </div>
      </div>

      {/* Generate New Array */}
      <div className="pt-4 flex justify-end">
        <button
          onClick={onShuffle}
          disabled={isPlaying || disabled}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50 transition-colors"
        >
          <Shuffle className="w-4 h-4" />
          <span>Generate Random Array</span>
        </button>
      </div>

    </div>
  );
}
