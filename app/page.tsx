import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Activity, Route, Box, ArrowRight, Zap, Code, LayoutDashboard } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      <Navbar />
      
      <main className="flex-1 w-full">
        
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32">
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] dark:opacity-20 opacity-40"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8 leading-tight">
              Master Algorithms through <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                Interactive Visualization
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mb-12">
              AlgoVision makes learning computer science fundamentals intuitive and engaging. 
              Watch data structures change and algorithms execute step-by-step in real-time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/sorting" className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg shadow-lg hover:shadow-indigo-500/30 transition-all flex items-center justify-center">
                Start Exploring <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href="#features" className="px-8 py-4 rounded-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all flex items-center justify-center">
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* Feature Explanations Section */}
        <section id="features" className="py-24 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Why use AlgoVision?</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Built for students, developers, and educators. We provide the tools you need to truly grasp how complex algorithms operate under the hood.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Real-time Feedback</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Control the playback speed, pause, step forward, and instantly see how data changes at every phase of the algorithm.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6">
                  <Code className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Synced Code Execution</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Follow along with actual source code. We display the algorithm's code right next to the visualization for perfect context.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-6">
                  <LayoutDashboard className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Intuitive Interface</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  A modern, clean, and responsive design allows you to focus purely on learning without fighting the UI.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Modules Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Choose a Module</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Select one of our interactive visualizers below to get started.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Sorting Card */}
              <Link href="/sorting" className="group relative bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-500 transition-all overflow-hidden flex flex-col h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150" />
                <div className="relative z-10 flex-1">
                  <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center mb-6 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                    <Activity className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Sorting</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-8">
                    Visualize Bubble, Selection, Insertion, Merge, Quick, and Heap Sort. Compare time and space complexities in real-time.
                  </p>
                </div>
                <div className="relative z-10 flex items-center text-indigo-600 dark:text-indigo-400 font-semibold mt-auto">
                  Start Visualizing <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>

              {/* Pathfinding Card */}
              <Link href="/pathfinding" className="group relative bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500 transition-all overflow-hidden flex flex-col h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150" />
                <div className="relative z-10 flex-1">
                  <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                    <Route className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Pathfinding</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-8">
                    Watch BFS, DFS, Dijkstra, and A* navigate through mazes to find the optimal path to the target. Draw your own walls!
                  </p>
                </div>
                <div className="relative z-10 flex items-center text-emerald-600 dark:text-emerald-400 font-semibold mt-auto">
                  Start Visualizing <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>

              {/* Data Structures Card */}
              <Link href="/data-structures" className="group relative bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:shadow-amber-500/10 hover:border-amber-500 transition-all overflow-hidden flex flex-col h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-150" />
                <div className="relative z-10 flex-1">
                  <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/50 rounded-xl flex items-center justify-center mb-6 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform">
                    <Box className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Data Structures</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-8">
                    Interactive playground for Stacks, Queues, Linked Lists, Trees, and Graphs. Push, pop, insert, and delete nodes.
                  </p>
                </div>
                <div className="relative z-10 flex items-center text-amber-600 dark:text-amber-400 font-semibold mt-auto">
                  Start Visualizing <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
