import { useEffect, useState } from 'react';
import { Sun, Moon, Sparkles, RefreshCw, Eye } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  setTheme: (t: 'dark' | 'light') => void;
  gravityActive: boolean;
  setGravityActive: (g: boolean) => void;
  triggerReset: () => void;
}

export default function Navbar({
  theme,
  setTheme,
  gravityActive,
  setGravityActive,
  triggerReset,
}: NavbarProps) {
  const [visitorCount, setVisitorCount] = useState(1);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Visitor counter simulator using localStorage
    const savedCount = localStorage.getItem('portfolio_visitor_count');
    let count = 104; // default base count for futuristic feel
    if (savedCount) {
      count = parseInt(savedCount) + 1;
    }
    localStorage.setItem('portfolio_visitor_count', count.toString());
    setVisitorCount(count);

    // Scroll listener for sticky backdrop opacity
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 md:px-8 py-3 ${
        scrolled
          ? 'bg-zinc-950/70 dark:bg-zinc-950/70 backdrop-blur-md border-b border-zinc-800/40 shadow-lg py-2'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
            S
          </div>
          <span className="font-display font-bold text-lg tracking-wider bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent group-hover:text-white transition-colors duration-300">
            SUCHARITHA
          </span>
        </a>

        {/* Navigation - Hidden on Mobile, Shown on MD */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
          <a href="#about" className="hover:text-cyan-400 transition-colors duration-200">About</a>
          <a href="#skills" className="hover:text-cyan-400 transition-colors duration-200">Skills</a>
          <a href="#projects" className="hover:text-cyan-400 transition-colors duration-200">Projects</a>
          <a href="#achievements" className="hover:text-cyan-400 transition-colors duration-200">Achievements</a>
          <a href="#profiles" className="hover:text-cyan-400 transition-colors duration-200">Coding</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors duration-200">Contact</a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Visitor Counter */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900/60 border border-zinc-800 text-[10px] font-mono text-zinc-400 select-none">
            <Eye className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>VISITORS:</span>
            <span className="font-semibold text-cyan-400">{visitorCount}</span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-1.5 rounded-lg border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 hover:bg-zinc-850 text-zinc-400 hover:text-white transition-all duration-200 cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Gravity Toggle */}
          <button
            onClick={() => setGravityActive(!gravityActive)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold font-mono transition-all duration-300 cursor-pointer ${
              gravityActive
                ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${gravityActive ? 'animate-spin' : ''}`} />
            <span>GRAVITY: {gravityActive ? 'ON' : 'OFF'}</span>
          </button>

          {/* Reset Button (Only active/glows when Gravity is ON) */}
          <button
            onClick={triggerReset}
            disabled={!gravityActive}
            className={`p-1.5 rounded-lg border transition-all duration-200 cursor-pointer ${
              gravityActive
                ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400 hover:bg-cyan-500/20 shadow-[0_0_8px_rgba(6,182,212,0.15)]'
                : 'bg-zinc-900/40 border-zinc-850 text-zinc-600 cursor-not-allowed'
            }`}
            title="Reset Card Positions"
            aria-label="Reset Layout"
          >
            <RefreshCw className={`w-4 h-4 ${gravityActive ? 'animate-reverse-spin' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
