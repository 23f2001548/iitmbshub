import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useSearch } from '../context/SearchContext';
import { Sun, Moon, Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Calendar', path: '/calendar' },
  { name: 'Grade Predictor', path: '/grade-predictor' },
  { name: 'CGPA', path: '/cgpa-calculator' },
  { name: 'Study Room', path: '/study-room' },
  { name: 'Documents', path: '/documents' },
  { name: 'About', path: '/about' },
];

const Wordmark = ({ onClick }) => (
  <Link to="/" onClick={onClick} className="group flex items-center gap-2.5 flex-shrink-0">
    <Logo size={38} className="shadow-sm transition-transform duration-200 group-hover:-rotate-6" />
    <span className="font-display font-extrabold text-xl md:text-[1.35rem] tracking-tight text-foreground leading-none">
      IITM&nbsp;BS <span className="text-primary">Hub</span>
    </span>
  </Link>
);

const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`w-10 h-10 grid place-items-center rounded-xl border border-border bg-surface/60 hover:border-primary/40 transition-colors ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'dark' : 'light'}
          initial={{ rotate: -60, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 60, opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {isDark ? <Sun className="w-5 h-5 text-accent" /> : <Moon className="w-5 h-5 text-foreground/70" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

const Navbar = () => {
  const location = useLocation();
  const { open } = useSearch();
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 glass-heavy">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[4.5rem] gap-4">
          <Wordmark onClick={closeMenu} />

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-sm font-medium transition-colors ${
                    isActive ? 'text-foreground' : 'text-muted hover:text-foreground'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-2 left-0 right-0 h-[2.5px] bg-primary rounded-full"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Desktop search trigger */}
            <button
              onClick={() => open()}
              className="hidden sm:flex items-center gap-3 h-10 pl-3.5 pr-2 rounded-xl border border-border bg-surface/60 text-muted hover:border-primary/40 hover:text-foreground transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="text-sm">Search…</span>
              <span className="kbd">⌘K</span>
            </button>

            {/* Mobile search icon */}
            <button
              onClick={() => open()}
              aria-label="Search the hub"
              className="sm:hidden w-10 h-10 grid place-items-center rounded-xl border border-border bg-surface/60"
            >
              <Search className="w-5 h-5 text-foreground/70" />
            </button>

            <ThemeToggle />

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Menu"
              className="lg:hidden w-10 h-10 grid place-items-center rounded-xl border border-border bg-surface/60"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-border"
          >
            <div className="px-4 py-4 grid grid-cols-2 gap-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={closeMenu}
                    className={`rounded-xl px-4 py-3 text-[15px] font-semibold border transition-colors ${
                      isActive
                        ? 'border-primary/40 bg-primary/10 text-primary'
                        : 'border-border bg-surface/50 text-foreground/80'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
