import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface LLNode {
  id: string;
  value: number;
  next: string | null;
}

interface LinkedListVisualizerProps {
  nodes: LLNode[];
  headId: string | null;
  onAppend: (val: number) => void;
  onDelete: (val: number) => void;
  onClear: () => void;
}

export default function LinkedListVisualizer({ nodes, headId, onAppend, onDelete, onClear }: LinkedListVisualizerProps) {
  const [val, setVal] = useState('');
  const [delVal, setDelVal] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (val && !isNaN(Number(val))) {
      onAppend(Number(val));
      setVal('');
    }
  };
  
  const handleDelete = (e: React.FormEvent) => {
    e.preventDefault();
    if (delVal && !isNaN(Number(delVal))) {
      onDelete(Number(delVal));
      setDelVal('');
    }
  };

  // Reconstruct list in order
  const orderedList: LLNode[] = [];
  let curr = headId;
  while (curr) {
    const node = nodes.find(n => n.id === curr);
    if (node) {
      orderedList.push(node);
      curr = node.next;
    } else {
      break;
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-wrap gap-4 mb-8">
        <form onSubmit={handleAdd} className="flex gap-2">
          <input 
            type="number" 
            value={val} 
            onChange={e => setVal(e.target.value)}
            placeholder="Value"
            className="w-24 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none"
          />
          <button type="submit" className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors">
            Append
          </button>
        </form>
        
        <form onSubmit={handleDelete} className="flex gap-2 ml-4 border-l border-slate-200 dark:border-slate-700 pl-4">
          <input 
            type="number" 
            value={delVal} 
            onChange={e => setDelVal(e.target.value)}
            placeholder="Value"
            className="w-24 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none"
          />
          <button type="submit" className="px-4 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 font-medium rounded-lg transition-colors">
            Delete
          </button>
        </form>

        <button onClick={onClear} className="px-4 py-2 bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 font-medium rounded-lg transition-colors ml-auto">
          Clear
        </button>
      </div>

      <div className="flex-1 flex items-center p-8 bg-slate-100 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-x-auto no-scrollbar">
        <div className="flex flex-row items-center min-w-max mx-auto">
          <AnimatePresence>
            {orderedList.map((node, idx) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, scale: 0.8, x: -50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 50 }}
                layout
                className="flex items-center"
              >
                <div className="flex">
                  <div className="w-16 h-16 bg-white dark:bg-slate-900 border-2 border-amber-500 rounded-l-xl flex items-center justify-center text-xl font-bold text-slate-800 dark:text-white">
                    {node.value}
                  </div>
                  <div className="w-8 h-16 bg-amber-100 dark:bg-amber-900/30 border-y-2 border-r-2 border-amber-500 rounded-r-xl flex items-center justify-center">
                    <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  </div>
                </div>
                
                {node.next && (
                  <div className="mx-2 text-amber-500">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {orderedList.length === 0 && (
            <div className="text-slate-400 dark:text-slate-500 italic">Empty Linked List</div>
          )}

        </div>
      </div>
    </div>
  );
}
