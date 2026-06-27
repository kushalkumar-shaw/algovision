'use client';

import Link from 'next/link';
import { Activity, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
export default function Navbar() {
  const [isDark, setIsDark] = useState(true);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check initial theme
    const isDarkMode = document.documentElement.classList.contains('dark') ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    setIsDark(isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Prevent hydration mismatch
  if (!mounted) {
    return <nav className="w-full border-b border-indigo-100 dark:border-indigo-900 bg-white dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-50 h-[65px]"></nav>;
  }

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    }
  };

  return (
    <nav className="w-full border-b border-indigo-100 dark:border-indigo-900 bg-white dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Activity className="w-8 h-8 text-indigo-600 dark:text-indigo-500" />
            <span className="font-bold text-xl tracking-tight">AlgoVision</span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link href="/sorting" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Sorting</Link>
            <Link href="/pathfinding" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Pathfinding</Link>
            <Link href="/data-structures" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Data Structures</Link>
          </div>

          <div className="flex items-center space-x-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="px-3 py-1 text-sm font-medium rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              GitHub
            </a>
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
