'use client';

import Navbar from '@/components/Navbar';
import { useDataStructuresStore, DSType } from '@/store/useDataStructuresStore';
import ArrayVisualizer from '@/components/ds/ArrayVisualizer';
import LinkedListVisualizer from '@/components/ds/LinkedListVisualizer';
import BSTVisualizer from '@/components/ds/BSTVisualizer';

export default function DataStructuresPlayground() {
  const store = useDataStructuresStore();

  const tabs: { id: DSType; label: string }[] = [
    { id: 'stack', label: 'Stack' },
    { id: 'queue', label: 'Queue' },
    { id: 'linkedlist', label: 'Linked List' },
    { id: 'bst', label: 'Binary Search Tree' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      <Navbar />
      
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Data Structures Playground</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Interact with fundamental data structures and see how they organize data.
            </p>
          </div>
        </div>

        {/* Main Workspace */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col h-[700px]">
          
          {/* Tabs */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 px-4 pt-4 overflow-x-auto no-scrollbar">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => store.setActiveTab(tab.id)}
                className={`px-6 py-3 font-semibold text-sm rounded-t-xl transition-colors whitespace-nowrap ${
                  store.activeTab === tab.id
                    ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-500 border-t border-x border-slate-200 dark:border-slate-800 relative translate-y-[1px]'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 p-6 overflow-hidden">
            {store.activeTab === 'stack' && (
              <ArrayVisualizer 
                items={store.stack.items}
                type="stack"
                onAdd={store.stack.push}
                onRemove={store.stack.pop}
                onClear={store.stack.clear}
              />
            )}
            
            {store.activeTab === 'queue' && (
              <ArrayVisualizer 
                items={store.queue.items}
                type="queue"
                onAdd={store.queue.enqueue}
                onRemove={store.queue.dequeue}
                onClear={store.queue.clear}
              />
            )}
            
            {store.activeTab === 'linkedlist' && (
              <LinkedListVisualizer 
                nodes={store.linkedList.nodes}
                headId={store.linkedList.headId}
                onAppend={store.linkedList.append}
                onDelete={store.linkedList.deleteValue}
                onClear={store.linkedList.clear}
              />
            )}
            
            {store.activeTab === 'bst' && (
              <BSTVisualizer 
                nodes={store.bst.nodes}
                rootId={store.bst.rootId}
                onInsert={store.bst.insert}
                onClear={store.bst.clear}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
