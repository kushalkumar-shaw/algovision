import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ArrayVisualizerProps {
  items: number[];
  type: 'stack' | 'queue';
  onAdd: (val: number) => void;
  onRemove: () => void;
  onClear: () => void;
}

export default function ArrayVisualizer({ items, type, onAdd, onRemove, onClear }: ArrayVisualizerProps) {
  const [val, setVal] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (val && !isNaN(Number(val))) {
      onAdd(Number(val));
      setVal('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex gap-4 mb-8">
        <form onSubmit={handleAdd} className="flex gap-2">
          <input 
            type="number" 
            value={val} 
            onChange={e => setVal(e.target.value)}
            placeholder="Value"
            className="w-24 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
          />
          <button type="submit" className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors">
            {type === 'stack' ? 'Push' : 'Enqueue'}
          </button>
        </form>
        <button onClick={onRemove} className="px-4 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium rounded-lg transition-colors">
          {type === 'stack' ? 'Pop' : 'Dequeue'}
        </button>
        <button onClick={onClear} className="px-4 py-2 bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 font-medium rounded-lg transition-colors ml-auto">
          Clear
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-slate-100 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className={`flex ${type === 'stack' ? 'flex-col-reverse' : 'flex-row'} gap-2 items-center`}>
          
          <AnimatePresence>
            {items.map((item, idx) => (
              <motion.div
                key={`${idx}-${item}`}
                initial={{ opacity: 0, scale: 0.8, y: type === 'stack' ? -50 : 0, x: type === 'queue' ? -50 : 0 }}
                animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: type === 'stack' ? -50 : 0, x: type === 'queue' ? 50 : 0 }}
                layout
                className="w-20 h-20 bg-white dark:bg-slate-900 border-2 border-amber-500 rounded-xl shadow-lg flex items-center justify-center text-2xl font-bold text-slate-800 dark:text-white"
              >
                {item}
              </motion.div>
            ))}
          </AnimatePresence>

          {items.length === 0 && (
            <div className="text-slate-400 dark:text-slate-500 italic">Empty {type}</div>
          )}

        </div>
      </div>
    </div>
  );
}
