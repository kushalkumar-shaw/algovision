import { AlgorithmType } from '@/types';

const complexities = {
  bubble: { time: 'O(n²)', space: 'O(1)' },
  selection: { time: 'O(n²)', space: 'O(1)' },
  insertion: { time: 'O(n²)', space: 'O(1)' },
  merge: { time: 'O(n log n)', space: 'O(n)' },
  quick: { time: 'O(n log n)', space: 'O(log n)' },
  heap: { time: 'O(n log n)', space: 'O(1)' },
};

interface ComplexityBadgeProps {
  algorithm: AlgorithmType;
}

export default function ComplexityBadge({ algorithm }: ComplexityBadgeProps) {
  const { time, space } = complexities[algorithm];

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row gap-4 md:items-center justify-between">
      <div>
        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Algorithm Complexity</h3>
        <p className="text-lg font-medium text-slate-800 dark:text-slate-200 capitalize mt-1">{algorithm} Sort</p>
      </div>
      
      <div className="flex gap-4">
        <div className="bg-slate-50 dark:bg-slate-900 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700">
          <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Time (Average)</span>
          <code className="text-indigo-600 dark:text-indigo-400 font-mono font-bold">{time}</code>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700">
          <span className="text-xs text-slate-500 dark:text-slate-400 block mb-1">Space</span>
          <code className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">{space}</code>
        </div>
      </div>
    </div>
  );
}
