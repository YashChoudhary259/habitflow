import React from 'react';
import { Flame, Trophy, Edit2, Trash2, Check, Archive, ArchiveRestore } from 'lucide-react';
import { motion } from 'framer-motion';
import { calculateCurrentStreak, calculateLongestStreak } from '../utils/streakHelpers';

const COLOR_MAP = {
  emerald: {
    border: 'border-emerald-100 dark:border-emerald-950/30',
    bg: 'bg-emerald-50/30 dark:bg-emerald-950/5',
    text: 'text-emerald-700 dark:text-emerald-400',
    badge: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300',
    hover: 'hover:border-emerald-300 dark:hover:border-emerald-800',
    check: 'border-emerald-400 dark:border-emerald-600 focus:ring-emerald-500',
    checkActive: 'bg-emerald-500 border-emerald-500 text-white shadow-emerald-500/20'
  },
  indigo: {
    border: 'border-indigo-100 dark:border-indigo-950/30',
    bg: 'bg-indigo-50/30 dark:bg-indigo-950/5',
    text: 'text-indigo-700 dark:text-indigo-400',
    badge: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300',
    hover: 'hover:border-indigo-300 dark:hover:border-indigo-800',
    check: 'border-indigo-400 dark:border-indigo-600 focus:ring-indigo-500',
    checkActive: 'bg-indigo-500 border-indigo-500 text-white shadow-indigo-500/20'
  },
  rose: {
    border: 'border-rose-100 dark:border-rose-950/30',
    bg: 'bg-rose-50/30 dark:bg-rose-950/5',
    text: 'text-rose-700 dark:text-rose-400',
    badge: 'bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300',
    hover: 'hover:border-rose-300 dark:hover:border-rose-800',
    check: 'border-rose-400 dark:border-rose-600 focus:ring-rose-500',
    checkActive: 'bg-rose-500 border-rose-500 text-white shadow-rose-500/20'
  },
  amber: {
    border: 'border-amber-100 dark:border-amber-950/30',
    bg: 'bg-amber-50/30 dark:bg-amber-950/5',
    text: 'text-amber-700 dark:text-amber-400',
    badge: 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300',
    hover: 'hover:border-amber-300 dark:hover:border-amber-800',
    check: 'border-amber-400 dark:border-amber-600 focus:ring-amber-500',
    checkActive: 'bg-amber-500 border-amber-500 text-white shadow-amber-500/20'
  },
  blue: {
    border: 'border-blue-100 dark:border-blue-950/30',
    bg: 'bg-blue-50/30 dark:bg-blue-950/5',
    text: 'text-blue-700 dark:text-blue-400',
    badge: 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300',
    hover: 'hover:border-blue-300 dark:hover:border-blue-800',
    check: 'border-blue-400 dark:border-blue-600 focus:ring-blue-500',
    checkActive: 'bg-blue-500 border-blue-500 text-white shadow-blue-500/20'
  }
};

export default function HabitCard({ habit, onToggleComplete, onEdit, onDelete, onArchive, isCompletedToday, index = 0 }) {
  const currentStreak = calculateCurrentStreak(habit.completedDates);
  const longestStreak = calculateLongestStreak(habit.completedDates);
  const themeStyles = COLOR_MAP[habit.color] || COLOR_MAP.emerald;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, x: -24, scale: 0.95, filter: 'blur(4px)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 22, delay: Math.min(index * 0.06, 0.4) }}
      whileHover={!habit.isArchived ? { y: -5, scale: 1.01, boxShadow: '0 18px 32px -14px rgba(15, 23, 42, 0.25)' } : {}}
      className={`relative overflow-hidden rounded-2xl border bg-white dark:bg-slate-900 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        habit.isArchived 
          ? 'border-slate-200 dark:border-slate-800 opacity-60 grayscale' 
          : `${themeStyles.border} ${themeStyles.bg} ${themeStyles.hover}`
      }`}
    >
      <div className="flex items-start gap-4 flex-1">
        <div className="mt-0.5">
          {habit.isArchived ? (
            <div className="h-7 w-7 rounded-lg border border-slate-250 dark:border-slate-800 flex items-center justify-center text-slate-400 bg-slate-50 dark:bg-slate-850">
              <Archive className="h-4 w-4" />
            </div>
          ) : (
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => onToggleComplete(habit.id)}
              className={`h-7 w-7 rounded-lg border-2 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 dark:ring-offset-slate-950 cursor-pointer ${
                isCompletedToday
                  ? themeStyles.checkActive
                  : `bg-transparent ${themeStyles.check} hover:scale-105`
              }`}
              aria-label={`Mark "${habit.name}" as ${isCompletedToday ? 'incomplete' : 'complete'}`}
            >
              {isCompletedToday && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                >
                  <Check className="h-4 w-4 stroke-[3]" />
                </motion.div>
              )}
            </motion.button>
          )}
        </div>

        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className={`text-lg font-bold truncate leading-snug dark:text-white ${
              isCompletedToday && !habit.isArchived ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900'
            }`}>
              {habit.name}
            </h4>
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${themeStyles.badge}`}>
              {habit.category}
            </span>
          </div>

          {habit.description && (
            <p className={`text-sm truncate dark:text-slate-400 ${
              isCompletedToday && !habit.isArchived ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-600'
            }`}>
              {habit.description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between md:justify-end gap-6 border-t md:border-t-0 border-slate-100 dark:border-slate-800/60 pt-3 md:pt-0">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5" title="Current Streak">
            <div className="p-1.5 rounded-lg bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400">
              <Flame className={`h-4.5 w-4.5 ${currentStreak > 0 && !habit.isArchived ? 'fill-orange-500' : ''}`} />
            </div>
            <div className="text-left leading-none">
              <span className="text-xs text-slate-400 dark:text-slate-500 block">Streak</span>
              <span className="text-sm font-bold text-slate-850 dark:text-slate-200">
                {habit.isArchived ? 0 : currentStreak} {currentStreak === 1 ? 'day' : 'days'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5" title="Longest Streak">
            <div className="p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/20 text-amber-500 dark:text-amber-400">
              <Trophy className="h-4.5 w-4.5 fill-amber-500/20" />
            </div>
            <div className="text-left leading-none">
              <span className="text-xs text-slate-400 dark:text-slate-500 block">Longest</span>
              <span className="text-sm font-bold text-slate-850 dark:text-slate-200">{longestStreak} {longestStreak === 1 ? 'day' : 'days'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!habit.isArchived && (
            <motion.button
              whileHover={{ scale: 1.15, rotate: -8 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit(habit)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Edit Habit"
            >
              <Edit2 className="h-4 w-4" />
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.15, rotate: 8 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onArchive(habit.id)}
            className={`p-2 rounded-xl transition-colors ${
              habit.isArchived
                ? 'text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/25'
                : 'text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 hover:bg-slate-150 dark:hover:bg-slate-800'
            }`}
            title={habit.isArchived ? 'Unarchive Habit' : 'Archive Habit'}
          >
            {habit.isArchived ? <ArchiveRestore className="h-4 w-4" /> : <Archive className="h-4 w-4" />}
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.15, rotate: -8 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(habit.id)}
            className="p-2 rounded-xl text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
            title="Delete Habit"
          >
            <Trash2 className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
