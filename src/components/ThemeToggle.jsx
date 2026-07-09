import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.08, rotate: 6 }}
      whileTap={{ scale: 0.92, rotate: -12 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      onClick={toggleTheme}
      className="relative p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 overflow-hidden"
      aria-label="Toggle theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ? (
          <motion.div
            key="sun"
            initial={{ rotate: -120, opacity: 0, scale: 0.4 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 120, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.3 }}
          >
            <Sun className="h-5 w-5 text-amber-400 fill-amber-400" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 120, opacity: 0, scale: 0.4 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -120, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.3 }}
          >
            <Moon className="h-5 w-5 text-slate-700 fill-slate-700" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
