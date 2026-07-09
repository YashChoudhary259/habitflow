import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, fadeUpItem, springSnappy } from '../utils/motionPresets';

const CATEGORIES = [
  { value: 'Fitness', label: '🏃‍♂️ Fitness' },
  { value: 'Mind', label: '🧠 Mind & Mental' },
  { value: 'Productivity', label: '💼 Productivity' },
  { value: 'Nutrition', label: '🥗 Nutrition' },
  { value: 'Lifestyle', label: '🌟 Lifestyle' }
];

const COLORS = [
  { name: 'emerald', class: 'bg-emerald-500 ring-emerald-300' },
  { name: 'indigo', class: 'bg-indigo-500 ring-indigo-300' },
  { name: 'rose', class: 'bg-rose-500 ring-rose-300' },
  { name: 'amber', class: 'bg-amber-500 ring-amber-300' },
  { name: 'blue', class: 'bg-blue-500 ring-blue-300' }
];

/**
 * HabitForm Modal Component
 * Used for both Creating (Add) and Updating (Edit) habits.
 */
export default function HabitForm({ isOpen, onClose, onSubmit, habitToEdit = null }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].value);
  const [color, setColor] = useState(COLORS[0].name);
  const [error, setError] = useState('');

  // Sync state if editing an existing habit
  useEffect(() => {
    if (habitToEdit) {
      setName(habitToEdit.name || '');
      setDescription(habitToEdit.description || '');
      setCategory(habitToEdit.category || CATEGORIES[0].value);
      setColor(habitToEdit.color || COLORS[0].name);
    } else {
      // Reset form if adding a new habit
      setName('');
      setDescription('');
      setCategory(CATEGORIES[0].value);
      setColor(COLORS[0].name);
    }
    setError('');
  }, [habitToEdit, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Habit name is required');
      return;
    }

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      category,
      color,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 text-left z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {habitToEdit ? 'Edit Habit' : 'Create New Habit'}
              </h3>
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              className="space-y-4"
              variants={staggerContainer(0.07, 0.12)}
              initial="hidden"
              animate="show"
            >
              {/* Name */}
              <motion.div variants={fadeUpItem}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Habit Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., Read 30 minutes, Drink 3L water"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  className={`w-full px-4 py-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${error ? 'border-red-500 focus:ring-red-500' : 'border-slate-200 dark:border-slate-700'
                    }`}
                  maxLength={50}
                />
                {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
              </motion.div>

              {/* Description */}
              <motion.div variants={fadeUpItem}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description / Motivation (Optional)
                </label>
                <textarea
                  placeholder="e.g., Read Atomic Habits. Self-growth is crucial."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all min-h-[70px] resize-none"
                  maxLength={120}
                />
              </motion.div>

              {/* Category */}
              <motion.div variants={fadeUpItem}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </motion.div>

              {/* Color Selector */}
              <motion.div variants={fadeUpItem}>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Theme Color
                </label>
                <div className="flex gap-3">
                  {COLORS.map((col) => (
                    <motion.button
                      key={col.name}
                      type="button"
                      whileHover={{ scale: 1.2, rotate: 8 }}
                      whileTap={{ scale: 0.9 }}
                      transition={springSnappy}
                      onClick={() => setColor(col.name)}
                      className={`h-8 w-8 rounded-full cursor-pointer ${col.class
                        } ${color === col.name
                          ? 'ring-4 ring-offset-2 ring-slate-400 dark:ring-offset-slate-950'
                          : ''
                        }`}
                      aria-label={`Select ${col.name} color`}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Buttons */}
              <motion.div variants={fadeUpItem} className="flex gap-3 pt-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors"
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold shadow-md shadow-emerald-500/10 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
                >
                  {habitToEdit ? 'Save Changes' : 'Create Habit'}
                </motion.button>
              </motion.div>
            </motion.form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
