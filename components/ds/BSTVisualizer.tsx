import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TreeNode {
  id: string;
  value: number;
  left: string | null;
  right: string | null;
  x: number;
  y: number;
}

interface BSTVisualizerProps {
  nodes: Record<string, TreeNode>;
  rootId: string | null;
  onInsert: (val: number) => void;
  onClear: () => void;
}

export default function BSTVisualizer({ nodes, rootId, onInsert, onClear }: BSTVisualizerProps) {
  const [val, setVal] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (val && !isNaN(Number(val))) {
      onInsert(Number(val));
      setVal('');
    }
  };

  const renderEdges = () => {
    const edges: React.ReactNode[] = [];
    Object.values(nodes).forEach(node => {
      if (node.left) {
        const leftNode = nodes[node.left];
        edges.push(
          <line
            key={`edge-${node.id}-${leftNode.id}`}
            x1={node.x}
            y1={node.y}
            x2={leftNode.x}
            y2={leftNode.y}
            stroke="#f59e0b" // amber-500
            strokeWidth="2"
          />
        );
      }
      if (node.right) {
        const rightNode = nodes[node.right];
        edges.push(
          <line
            key={`edge-${node.id}-${rightNode.id}`}
            x1={node.x}
            y1={node.y}
            x2={rightNode.x}
            y2={rightNode.y}
            stroke="#f59e0b"
            strokeWidth="2"
          />
        );
      }
    });
    return edges;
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
            Insert
          </button>
        </form>
        
        <button onClick={onClear} className="px-4 py-2 bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 font-medium rounded-lg transition-colors ml-auto">
          Clear
        </button>
      </div>

      <div className="flex-1 relative bg-slate-100 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        {Object.keys(nodes).length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center text-slate-400 dark:text-slate-500 italic">
            Empty Binary Search Tree
          </div>
        ) : (
          <svg className="w-full h-full" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
            <g>{renderEdges()}</g>
            <AnimatePresence>
              {Object.values(nodes).map(node => (
                <motion.g
                  key={node.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={20}
                    className="fill-white dark:fill-slate-900 stroke-amber-500 stroke-2"
                  />
                  <text
                    x={node.x}
                    y={node.y}
                    textAnchor="middle"
                    dy=".3em"
                    className="fill-slate-800 dark:fill-white font-bold text-sm"
                  >
                    {node.value}
                  </text>
                </motion.g>
              ))}
            </AnimatePresence>
          </svg>
        )}
      </div>
    </div>
  );
}
