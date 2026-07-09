import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocalStorage } from './hooks/useLocalStorage';
import { getLocalDateString, addDays, formatLocalDate } from './utils/dateHelpers';
import { Sparkles, Calendar as CalendarIcon, Download, Upload } from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  staggerContainer,
  fadeUpItem,
  scaleInItem,
  slideInItem,
  viewportOnce,
  springSnappy,
} from './utils/motionPresets';
import ThemeToggle from './components/ThemeToggle';
import HabitList from './components/HabitList';
import StatsPanel from './components/StatsPanel';
import Heatmap from './components/Heatmap';
import HabitForm from './components/HabitForm';

const getSeedHabits = () => {
  const today = getLocalDateString();
  const seed = [
    {
      id: 'seed-1',
      name: 'Morning Workout',
      description: '30 mins of strength or cardio training',
      category: 'Fitness',
      color: 'indigo',
      isArchived: false,
      createdAt: addDays(today, -25),
      completedDates: []
    },
    {
      id: 'seed-2',
      name: 'Read 30 pages',
      description: 'Atomic Habits or self-development books',
      category: 'Mind',
      color: 'emerald',
      isArchived: false,
      createdAt: addDays(today, -15),
      completedDates: []
    },
    {
      id: 'seed-3',
      name: 'Drink 3L Water',
      description: 'Keep hydration levels high',
      category: 'Nutrition',
      color: 'blue',
      isArchived: false,
      createdAt: addDays(today, -10),
      completedDates: []
    }
  ];

  for (let i = 25; i >= 0; i--) {
    const dStr = addDays(today, -i);
    if (i % 4 !== 0) {
      seed[0].completedDates.push(dStr);
    }
  }

  for (let i = 15; i >= 0; i--) {
    const dStr = addDays(today, -i);
    if (i !== 3) {
      seed[1].completedDates.push(dStr);
    }
  }

  for (let i = 8; i >= 0; i--) {
    const dStr = addDays(today, -i);
    seed[2].completedDates.push(dStr);
  }

  return seed;
};

export default function App() {
  const [habits, setHabits] = useLocalStorage('habit-flow-habits', getSeedHabits());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [habitToEdit, setHabitToEdit] = useState(null);

  const todayStr = getLocalDateString();

  const handleToggleComplete = (habitId) => {
    let firedConfetti = false;

    setHabits(prevHabits => {
      const activeHabits = prevHabits.filter(h => !h.isArchived);
      const targetHabit = activeHabits.find(h => h.id === habitId);
      
      // If completing the last active habit for today, prepare to fire confetti
      if (targetHabit && !targetHabit.completedDates.includes(todayStr)) {
        const otherIncompleted = activeHabits.filter(h => 
          h.id !== habitId && !h.completedDates.includes(todayStr)
        );
        if (otherIncompleted.length === 0) {
          firedConfetti = true;
        }
      }

      return prevHabits.map((habit) => {
        if (habit.id !== habitId) return habit;

        const isCompleted = habit.completedDates.includes(todayStr);
        return {
          ...habit,
          completedDates: isCompleted
            ? habit.completedDates.filter(d => d !== todayStr)
            : [...habit.completedDates, todayStr]
        };
      });
    });

    if (firedConfetti) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const handleAddHabit = (habitData) => {
    const newHabit = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      name: habitData.name,
      description: habitData.description,
      category: habitData.category,
      color: habitData.color,
      isArchived: false,
      createdAt: todayStr,
      completedDates: []
    };
    setHabits(prevHabits => [...prevHabits, newHabit]);
  };

  const handleEditHabit = (habitData) => {
    setHabits(prevHabits =>
      prevHabits.map(h => (h.id === habitToEdit.id ? { ...h, ...habitData } : h))
    );
    setHabitToEdit(null);
  };

  const handleDeleteHabit = (habitId) => {
    if (window.confirm('Are you sure you want to delete this habit? All history will be lost.')) {
      setHabits(prevHabits => prevHabits.filter(h => h.id !== habitId));
    }
  };

  const handleToggleArchive = (habitId) => {
    setHabits(prevHabits =>
      prevHabits.map(h => h.id === habitId ? { ...h, isArchived: !h.isArchived } : h)
    );
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(habits, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    
    const link = document.createElement('a');
    link.setAttribute('href', dataUri);
    link.setAttribute('download', `habitflow-backup-${getLocalDateString()}.json`);
    link.click();
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (Array.isArray(parsed) && parsed.every(h => h.id && h.name && Array.isArray(h.completedDates))) {
          setHabits(parsed);
          alert('Backup imported successfully!');
        } else {
          alert('Invalid backup file structure.');
        }
      } catch (err) {
        console.error(err);
        alert('Error parsing JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const handleOpenEditModal = (habit) => {
    setHabitToEdit(habit);
    setIsFormOpen(true);
  };

  const handleOpenAddModal = () => {
    setHabitToEdit(null);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        <motion.header
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate="show"
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-900 pb-6"
        >
          <motion.div variants={fadeUpItem} className="space-y-1">
            <div className="flex items-center gap-2.5">
              <motion.div
                whileHover={{ rotate: [0, -12, 12, -6, 0], scale: 1.08 }}
                transition={{ duration: 0.6 }}
                className="p-2.5 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl text-white shadow-md shadow-emerald-500/10"
              >
                <Sparkles className="h-6 w-6 animate-pulse-fast" />
              </motion.div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                HabitFlow
              </h1>
            </div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Build tiny habits, accomplish massive consistency.
            </p>
          </motion.div>

          <motion.div variants={fadeUpItem} className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-600 dark:text-slate-300 shadow-sm select-none">
              <CalendarIcon className="h-4.5 w-4.5 text-emerald-500" />
              <span>{formatLocalDate(todayStr, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.92 }}
                transition={springSnappy}
                onClick={handleExport}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 shadow-sm transition-colors cursor-pointer"
                title="Export Backup"
              >
                <Download className="h-4.5 w-4.5" />
              </motion.button>

              <motion.label
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.92 }}
                transition={springSnappy}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 shadow-sm transition-colors cursor-pointer"
                title="Import Backup"
              >
                <Upload className="h-4.5 w-4.5" />
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              </motion.label>
            </div>

            <ThemeToggle />
          </motion.div>
        </motion.header>

        <StatsPanel habits={habits} />

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.section
            variants={slideInItem('left')}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-7 space-y-6"
          >
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800/60">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Your Routines</h3>
                  <span className="text-xs text-slate-400 dark:text-slate-500">Track and manage daily goals</span>
                </div>
              </div>
              <HabitList
                habits={habits}
                onToggleComplete={handleToggleComplete}
                onEdit={handleOpenEditModal}
                onDelete={handleDeleteHabit}
                onArchive={handleToggleArchive}
                onAddClick={handleOpenAddModal}
                todayStr={todayStr}
              />
            </div>
          </motion.section>

          <motion.section
            variants={slideInItem('right')}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-5 space-y-6"
          >
            <Heatmap habits={habits} />
          </motion.section>
        </main>

        <motion.footer
          variants={scaleInItem}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="pt-8 border-t border-slate-250 dark:border-slate-900 text-center flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-400 dark:text-slate-500 font-medium"
        >
          <p>© {new Date().getFullYear()} HabitFlow Dashboard. Built for CS Portfolio.</p>
          <p>
            Stay consistent. One check at a time.
          </p>
        </motion.footer>
      </div>

      <HabitForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={habitToEdit ? handleEditHabit : handleAddHabit}
        habitToEdit={habitToEdit}
      />
    </div>
  );
}
