import React, { useState } from 'react';
import HabitCard from './HabitCard';
import { Search, Plus, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, scaleInItem, springSnappy } from '../utils/motionPresets';

const CATEGORIES = ['All', 'Fitness', 'Mind', 'Productivity', 'Nutrition', 'Lifestyle'];

export default function HabitList({ habits, onToggleComplete, onEdit, onDelete, onArchive, onAddClick, todayStr }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('active');

  const activeCount = habits.filter(h => !h.isArchived).length;
  const archivedCount = habits.filter(h => h.isArchived).length;

  const filteredHabits = habits.filter((habit) => {
    const matchesViewMode = viewMode === 'active' ? !habit.isArchived : habit.isArchived;
    const matchesSearch = habit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (habit.description && habit.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || habit.category === selectedCategory;
    return matchesViewMode && matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            placeholder="Search habits..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm transition-all"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAddClick}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold shadow-md shadow-emerald-500/10 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
        >
          <Plus className="h-5 w-5" />
          Add Habit
        </motion.button>
      </div>

      <div className="flex gap-4 border-b border-slate-100 dark:border-slate-800 pb-2 pt-1 select-none">
        <button
          onClick={() => {
            setViewMode('active');
            setSelectedCategory('All');
          }}
          className={`pb-1 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            viewMode === 'active'
              ? 'border-emerald-500 text-slate-900 dark:text-white'
              : 'border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-400'
          }`}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => {
            setViewMode('archived');
            setSelectedCategory('All');
          }}
          className={`pb-1 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            viewMode === 'archived'
              ? 'border-emerald-500 text-slate-900 dark:text-white'
              : 'border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-400'
          }`}
        >
          Archived ({archivedCount})
        </button>
      </div>

      <motion.div
        variants={staggerContainer(0.06)}
        initial="hidden"
        animate="show"
        className="flex gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {CATEGORIES.map((cat) => (
          <motion.button
            key={cat}
            variants={scaleInItem}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={springSnappy}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer border ${
              selectedCategory === cat
                ? 'bg-slate-900 dark:bg-slate-100 border-slate-900 dark:border-slate-100 text-white dark:text-slate-900 shadow-sm'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredHabits.length > 0 ? (
            filteredHabits.map((habit, index) => {
              const isCompletedToday = habit.completedDates.includes(todayStr);
              return (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggleComplete={onToggleComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onArchive={onArchive}
                  isCompletedToday={isCompletedToday}
                  index={index}
                />
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center justify-center py-12 px-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 text-center"
            >
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-full text-slate-400 dark:text-slate-500 mb-4">
                <ClipboardList className="h-10 w-10" />
              </div>
              <h5 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                {habits.length === 0 ? 'No habits added yet' : 'No habits matched your filters'}
              </h5>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mb-6">
                {habits.length === 0
                  ? 'Start building positive routines by adding your first daily habit.'
                  : 'Try adjusting your search query or selecting a different category filter.'}
              </p>
              {habits.length === 0 && (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onAddClick}
                  className="px-5 py-2.5 rounded-xl border border-emerald-500 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 font-bold hover:bg-emerald-50 dark:hover:bg-emerald-950/20 transition-all cursor-pointer"
                >
                  Create Your First Habit
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
