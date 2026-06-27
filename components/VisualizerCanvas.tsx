import { motion } from 'framer-motion';
import { ArrayItem } from '@/types';

interface VisualizerCanvasProps {
  array: ArrayItem[];
}

export default function VisualizerCanvas({ array }: VisualizerCanvasProps) {
  // Find max value to scale heights proportionally
  const maxValue = Math.max(...array.map(item => item.value), 1);

  return (
    <div className="w-full h-64 md:h-96 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 flex items-end justify-center gap-[2px] overflow-hidden">
      {array.map((item) => {
        const heightPercentage = (item.value / maxValue) * 100;
        
        let bgColor = 'bg-indigo-300 dark:bg-indigo-600'; // default
        if (item.state === 'comparing') bgColor = 'bg-yellow-400 dark:bg-yellow-500';
        else if (item.state === 'swapping') bgColor = 'bg-red-500 dark:bg-red-500';
        else if (item.state === 'sorted') bgColor = 'bg-green-500 dark:bg-green-500';

        return (
          <motion.div
            key={item.id}
            layout
            initial={{ height: 0 }}
            animate={{ height: `${heightPercentage}%` }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 20,
              mass: 0.5
            }}
            className={`w-full max-w-[30px] rounded-t-sm ${bgColor}`}
            title={`Value: ${item.value}`}
          />
        );
      })}
    </div>
  );
}
