import { AlgorithmStats } from '@/types';
import { ArrowLeftRight, Activity, Clock } from 'lucide-react';

interface StatsPanelProps {
  stats: AlgorithmStats;
  labels?: {
    comparisons?: string;
    swaps?: string;
    elapsedSteps?: string;
  };
}

export default function StatsPanel({ stats, labels }: StatsPanelProps) {
  const lblComparisons = labels?.comparisons || "Comparisons";
  const lblSwaps = labels?.swaps || "Swaps";
  const lblElapsed = labels?.elapsedSteps || "Steps Elapsed";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center space-x-4">
        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
          <Activity className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{lblComparisons}</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{stats.comparisons}</p>
        </div>
      </div>
      
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center space-x-4">
        <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
          <ArrowLeftRight className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{lblSwaps}</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{stats.swaps}</p>
        </div>
      </div>
      
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center space-x-4">
        <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
          <Clock className="w-6 h-6" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{lblElapsed}</p>
          <p className="text-2xl font-bold text-slate-800 dark:text-slate-200">{stats.elapsedSteps}</p>
        </div>
      </div>
    </div>
  );
}
