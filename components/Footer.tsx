import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 border-t border-slate-800 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} AlgoVision. All rights reserved.</p>
        <div className="flex items-center space-x-1 mt-4 md:mt-0">
          <span>Built with</span>
          <Heart className="w-4 h-4 text-rose-500" />
          <span>using Next.js, Tailwind, and Zustand</span>
        </div>
      </div>
    </footer>
  );
}
