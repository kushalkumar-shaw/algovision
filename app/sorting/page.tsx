'use client';

import { useEffect, useCallback, useRef } from 'react';
import Navbar from '@/components/Navbar';
import ControlPanel from '@/components/ControlPanel';
import VisualizerCanvas from '@/components/VisualizerCanvas';
import CodePanel from '@/components/CodePanel';
import ComplexityBadge from '@/components/ComplexityBadge';
import StatsPanel from '@/components/StatsPanel';
import { useVisualizerStore } from '@/store/useVisualizerStore';
import { sortingCodes, bubbleSort, selectionSort, insertionSort, mergeSort, quickSort, heapSort } from '@/lib/algorithms/sorting';
import { AlgorithmType, ArrayItem } from '@/types';

function generateRandomArray(size: number): ArrayItem[] {
  const arr: ArrayItem[] = [];
  for (let i = 0; i < size; i++) {
    arr.push({
      id: `item-${i}-${Math.random().toString(36).substr(2, 9)}`,
      value: Math.floor(Math.random() * 100) + 5,
      state: 'default'
    });
  }
  return arr;
}

export default function SortingVisualizer() {
  const {
    array, arraySize, steps, currentStep, isPlaying, speed, selectedAlgorithm, stats,
    setArray, setArraySize, setSteps, setCurrentStep, setIsPlaying, setSpeed, setSelectedAlgorithm, setStats, reset
  } = useVisualizerStore();

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize array
  useEffect(() => {
    handleShuffle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arraySize, selectedAlgorithm]);

  const handleShuffle = useCallback(() => {
    const newArray = generateRandomArray(arraySize);
    setArray(newArray);
    reset();
    
    // Pre-calculate steps
    let generator;
    switch (selectedAlgorithm) {
      case 'bubble': generator = bubbleSort(newArray); break;
      case 'selection': generator = selectionSort(newArray); break;
      case 'insertion': generator = insertionSort(newArray); break;
      case 'merge': generator = mergeSort(newArray); break;
      case 'quick': generator = quickSort(newArray); break;
      case 'heap': generator = heapSort(newArray); break;
      default: generator = bubbleSort(newArray);
    }

    const newSteps = [];
    let result = generator.next();
    while (!result.done) {
      newSteps.push(result.value);
      result = generator.next();
    }
    setSteps(newSteps);
  }, [arraySize, selectedAlgorithm, setArray, reset, setSteps]);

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
  }, [isPlaying, currentStep, steps.length, speed]);

  const handleStepForward = useCallback(() => {
    if (currentStep < steps.length) {
      const step = steps[currentStep];
      
      // Map states based on step data
      const updatedArray = step.array.map((item, idx) => {
        let state: ArrayItem['state'] = 'default';
        if (step.sortedIndices.includes(idx)) state = 'sorted';
        if (step.comparingIndices.includes(idx)) state = 'comparing';
        if (step.swappedIndices.includes(idx)) state = 'swapping';
        
        return { ...item, state };
      });
      
      setArray(updatedArray);
      
      setStats({
        comparisons: stats.comparisons + (step.comparingIndices.length > 0 ? 1 : 0),
        swaps: stats.swaps + (step.swappedIndices.length > 0 ? 1 : 0),
        elapsedSteps: currentStep + 1
      });
      
      setCurrentStep(currentStep + 1);
    }
  }, [currentStep, steps, setArray, setStats, stats, setCurrentStep]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Sorting Visualizer</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Visualize common sorting algorithms in action.</p>
          </div>
          <ComplexityBadge algorithm={selectedAlgorithm} />
        </div>

        {/* Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Visualization & Controls */}
          <div className="lg:col-span-2 space-y-6">
            <VisualizerCanvas array={array} />
            <StatsPanel stats={stats} />
            <ControlPanel
              isPlaying={isPlaying}
              onPlayPause={() => setIsPlaying(!isPlaying)}
              onStepForward={handleStepForward}
              onReset={() => {
                reset();
                if (steps.length > 0) {
                  const initialStep = steps[0];
                  setArray(initialStep.array.map(item => ({ ...item, state: 'default' })));
                } else {
                  handleShuffle();
                }
              }}
              onShuffle={handleShuffle}
              speed={speed}
              onSpeedChange={setSpeed}
              arraySize={arraySize}
              onArraySizeChange={setArraySize}
              selectedAlgorithm={selectedAlgorithm}
              onAlgorithmChange={setSelectedAlgorithm}
            />
          </div>

          {/* Right Column: Code Panel */}
          <div className="lg:col-span-1 h-[600px] lg:h-auto">
            <CodePanel code={sortingCodes[selectedAlgorithm]} />
          </div>

        </div>

      </main>
    </div>
  );
}
