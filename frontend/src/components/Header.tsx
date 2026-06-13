import { Link, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Donate', path: '/donate' },
  { name: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) return savedTheme === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-brand-blue/10 dark:border-slate-800/50 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between py-3">
        <BrandLogo asLink size="md" />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }: { isActive: boolean }) =>
                `px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-350 ${
                  isActive
                    ? 'bg-brand-blue/10 text-brand-blue dark:text-brand-blue-light dark:bg-brand-blue/10'
                    : 'text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right side items (Theme Toggle & CTA) */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-500 dark:text-slate-400 transition"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Link
            to="/donate"
            className="hidden sm:inline-flex px-4 py-2 bg-brand-gradient hover:opacity-90 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-blue/20 hover:shadow-brand-blue/30 hover:-translate-y-0.5 transition duration-300"
          >
            Donate
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/80 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800/60 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg px-4 py-6 space-y-2 flex flex-col shadow-xl animate-in fade-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }: { isActive: boolean }) =>
                `px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? 'bg-brand-blue/10 text-brand-blue dark:text-brand-blue-light dark:bg-brand-blue/10'
                    : 'text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <div className="pt-4 border-t border-slate-150 dark:border-slate-800/50 flex flex-col gap-2">
            <Link
              to="/donate"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3 bg-brand-gradient text-white font-bold rounded-xl shadow"
            >
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
