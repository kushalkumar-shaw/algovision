export type AlgorithmType = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick' | 'heap';

export interface ArrayItem {
  id: string; // for React key
  value: number;
  state: 'default' | 'comparing' | 'swapping' | 'sorted';
}

export interface SortStep {
  array: ArrayItem[];
  comparingIndices: number[];
  swappedIndices: number[];
  sortedIndices: number[];
}

export interface PlaybackControl {
  isPlaying: boolean;
  currentStep: number;
  speed: number;
  selectedAlgorithm: AlgorithmType;
}

export interface AlgorithmStats {
  comparisons: number;
  swaps: number;
  elapsedSteps: number;
}
