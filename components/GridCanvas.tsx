import { GridNode, NodeType } from '@/store/usePathfindingStore';
import { useCallback, useState } from 'react';

interface GridCanvasProps {
  grid: GridNode[][];
  onNodeUpdate: (row: number, col: number, type: NodeType) => void;
  startNode: { row: number; col: number } | null;
  endNode: { row: number; col: number } | null;
  onSetStartNode: (node: { row: number; col: number }) => void;
  onSetEndNode: (node: { row: number; col: number }) => void;
  disabled: boolean;
}

export default function GridCanvas({
  grid,
  onNodeUpdate,
  startNode,
  endNode,
  onSetStartNode,
  onSetEndNode,
  disabled
}: GridCanvasProps) {
  const [isMousePressed, setIsMousePressed] = useState(false);
  const [dragMode, setDragMode] = useState<'wall' | 'empty' | 'start' | 'end' | null>(null);

  const handleMouseDown = useCallback((row: number, col: number) => {
    if (disabled) return;
    setIsMousePressed(true);
    
    const nodeType = grid[row][col].type;
    if (nodeType === 'start') {
      setDragMode('start');
    } else if (nodeType === 'end') {
      setDragMode('end');
    } else if (nodeType === 'wall') {
      setDragMode('empty');
      onNodeUpdate(row, col, 'empty');
    } else {
      setDragMode('wall');
      onNodeUpdate(row, col, 'wall');
    }
  }, [grid, disabled, onNodeUpdate]);

  const handleMouseEnter = useCallback((row: number, col: number) => {
    if (!isMousePressed || disabled) return;
    
    const nodeType = grid[row][col].type;
    if (dragMode === 'start' && nodeType !== 'end') {
      onNodeUpdate(startNode!.row, startNode!.col, 'empty');
      onSetStartNode({ row, col });
      onNodeUpdate(row, col, 'start');
    } else if (dragMode === 'end' && nodeType !== 'start') {
      onNodeUpdate(endNode!.row, endNode!.col, 'empty');
      onSetEndNode({ row, col });
      onNodeUpdate(row, col, 'end');
    } else if (dragMode === 'wall' && nodeType !== 'start' && nodeType !== 'end') {
      onNodeUpdate(row, col, 'wall');
    } else if (dragMode === 'empty' && nodeType !== 'start' && nodeType !== 'end') {
      onNodeUpdate(row, col, 'empty');
    }
  }, [isMousePressed, disabled, dragMode, grid, startNode, endNode, onNodeUpdate, onSetStartNode, onSetEndNode]);

  const handleMouseUp = useCallback(() => {
    setIsMousePressed(false);
    setDragMode(null);
  }, []);

  return (
    <div 
      className="w-full overflow-x-auto no-scrollbar bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4"
      onMouseLeave={handleMouseUp}
      onMouseUp={handleMouseUp}
    >
      <div 
        className="inline-grid gap-[1px] bg-slate-200 dark:bg-slate-700 mx-auto"
        style={{ gridTemplateColumns: `repeat(${grid[0]?.length || 0}, 1fr)` }}
      >
        {grid.map((row, rIdx) => 
          row.map((node, cIdx) => {
            let bgColor = 'bg-white dark:bg-slate-900';
            let extraClasses = 'transition-colors duration-200';
            
            if (node.type === 'wall') {
              bgColor = 'bg-slate-800 dark:bg-slate-200';
              extraClasses = 'scale-105 rounded-sm';
            }
            if (node.type === 'visited') bgColor = 'bg-sky-200 dark:bg-sky-600/60';
            if (node.type === 'frontier') bgColor = 'bg-yellow-200 dark:bg-yellow-500/60';
            if (node.type === 'path') bgColor = 'bg-emerald-400 dark:bg-emerald-500';
            if (node.type === 'start') bgColor = 'bg-emerald-500';
            if (node.type === 'end') bgColor = 'bg-rose-500';

            return (
              <div
                key={node.id}
                onMouseDown={() => handleMouseDown(rIdx, cIdx)}
                onMouseEnter={() => handleMouseEnter(rIdx, cIdx)}
                className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 cursor-pointer ${bgColor} ${extraClasses} hover:opacity-80`}
                title={`(${rIdx}, ${cIdx})`}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
