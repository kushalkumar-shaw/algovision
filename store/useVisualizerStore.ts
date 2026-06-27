import { create } from 'zustand';
import { AlgorithmType, ArrayItem, SortStep, AlgorithmStats } from '@/types';

interface VisualizerState {
  // Sorting state
  array: ArrayItem[];
  arraySize: number;
  steps: SortStep[];
  currentStep: number;
  isPlaying: boolean;
  speed: number;
  selectedAlgorithm: AlgorithmType;
  stats: AlgorithmStats;

  // Actions
  setArray: (array: ArrayItem[]) => void;
  setArraySize: (size: number) => void;
  setSteps: (steps: SortStep[]) => void;
  setCurrentStep: (step: number) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setSpeed: (speed: number) => void;
  setSelectedAlgorithm: (algorithm: AlgorithmType) => void;
  setStats: (stats: AlgorithmStats) => void;
  reset: () => void;
}

export const useVisualizerStore = create<VisualizerState>((set) => ({
  array: [],
  arraySize: 20,
  steps: [],
  currentStep: 0,
  isPlaying: false,
  speed: 100, // ms per step (medium)
  selectedAlgorithm: 'bubble',
  stats: { comparisons: 0, swaps: 0, elapsedSteps: 0 },

  setArray: (array) => set({ array }),
  setArraySize: (arraySize) => set({ arraySize }),
  setSteps: (steps) => set({ steps }),
  setCurrentStep: (currentStep) => set({ currentStep }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setSpeed: (speed) => set({ speed }),
  setSelectedAlgorithm: (selectedAlgorithm) => set({ selectedAlgorithm }),
  setStats: (stats) => set({ stats }),
  reset: () => set({ currentStep: 0, isPlaying: false, stats: { comparisons: 0, swaps: 0, elapsedSteps: 0 } }),
}));
