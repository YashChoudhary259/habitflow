import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, CheckCircle, Activity, Award } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getLocalDateString, addDays, formatLocalDate } from '../utils/dateHelpers';
import { calculateLongestStreak } from '../utils/streakHelpers';
import {
  staggerContainer,
  scaleInItem,
  fadeUpItem,
  viewportOnce,
  hoverLift,
} from '../utils/motionPresets';

/**
 * StatsPanel Component
 * Computes analytics and renders cards + a trend area chart.
 */
export default function StatsPanel({ habits }) {
  const todayStr = getLocalDateString();

  // 1. Calculate general stats metrics
  const stats = useMemo(() => {
    // Scan all habits (active and archived) for the peak streak achievement
    let maxStreak = 0;
    if (habits && habits.length > 0) {
      habits.forEach((habit) => {
        const longestStreak = calculateLongestStreak(habit.completedDates);
        if (longestStreak > maxStreak) {
          maxStreak = longestStreak;
        }
      });
    }

    // Filter to active habits for active metrics
    const activeHabits = habits ? habits.filter(h => !h.isArchived) : [];

    if (activeHabits.length === 0) {
      return {
        completionRate: 0,
        bestStreak: maxStreak,
        mostConsistent: 'N/A',
        activeCount: 0,
      };
    }

    let totalPotentialCompletions = 0;
    let totalActualCompletions = 0;
    let bestHabitName = 'N/A';
    let bestHabitRate = -1;

    activeHabits.forEach((habit) => {
      // Calculate days active since creation
      const [year, month, day] = habit.createdAt.split('-').map(Number);
      const createdDate = new Date(year, month - 1, day);

      const [tYear, tMonth, tDay] = todayStr.split('-').map(Number);
      const todayDate = new Date(tYear, tMonth - 1, tDay);

      const diffTime = Math.abs(todayDate - createdDate);
      const daysActive = Math.round(diffTime / (1000 * 60 * 60 * 24)) + 1; // inclusive of start day

      totalPotentialCompletions += daysActive;
      totalActualCompletions += habit.completedDates.length;

      // Calculate consistency rate for this habit
      const rate = daysActive > 0 ? (habit.completedDates.length / daysActive) * 100 : 0;
      if (rate > bestHabitRate) {
        bestHabitRate = rate;
        bestHabitName = habit.name;
      }
    });

    const completionRate = totalPotentialCompletions > 0
      ? Math.round((totalActualCompletions / totalPotentialCompletions) * 100)
      : 0;

    return {
      completionRate: Math.min(completionRate, 100), // Cap at 100
      bestStreak: maxStreak,
      mostConsistent: bestHabitName,
      activeCount: activeHabits.length,
    };
  }, [habits, todayStr]);

  // 2. Prepare 7-day trend data for Recharts
  const chartData = useMemo(() => {
    const data = [];
    const activeHabits = habits ? habits.filter(h => !h.isArchived) : [];
    // Go back 6 days to get a 7-day range ending today
    for (let i = 6; i >= 0; i--) {
      const dateStr = addDays(todayStr, -i);

      // Count completions on this date
      const completions = activeHabits.filter((habit) =>
        habit.completedDates.includes(dateStr)
      ).length;

      // Rate = (completions / active habits) * 100
      const totalActiveHabits = activeHabits.length;
      const rate = totalActiveHabits > 0
        ? Math.round((completions / totalActiveHabits) * 100)
        : 0;

      data.push({
        date: dateStr,
        label: formatLocalDate(dateStr, { weekday: 'short', month: 'numeric', day: 'numeric' }),
        'Completion Rate (%)': rate,
        Completions: completions,
      });
    }
    return data;
  }, [habits, todayStr]);

  // Styling for metric cards
  const metricCards = [
    {
      title: 'Completion Rate',
      value: `${stats.completionRate}%`,
      description: 'Overall active consistency',
      icon: CheckCircle,
      color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-900/10',
    },
    {
      title: 'Best Streak',
      value: `${stats.bestStreak} ${stats.bestStreak === 1 ? 'day' : 'days'}`,
      description: 'Historical peak streak',
      icon: Trophy,
      color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 border-amber-100 dark:border-amber-900/10',
    },
    {
      title: 'Most Consistent',
      value: stats.mostConsistent,
      description: 'Highest average rate',
      icon: Award,
      color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20 border-indigo-100 dark:border-indigo-900/10',
      truncate: true
    },
    {
      title: 'Active Habits',
      value: stats.activeCount,
      description: 'Habits currently tracked',
      icon: Activity,
      color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20 border-blue-100 dark:border-blue-900/10',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Summary Grid */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {metricCards.map((card, i) => (
          <motion.div
            key={i}
            variants={scaleInItem}
            whileHover={hoverLift}
            className={`border rounded-2xl p-5 bg-white dark:bg-slate-900 flex flex-col justify-between shadow-sm relative overflow-hidden border-slate-200 dark:border-slate-800`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-wider">
                {card.title}
              </span>
              <motion.div
                whileHover={{ rotate: 12, scale: 1.15 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                className={`p-1.5 rounded-lg ${card.color}`}
              >
                <card.icon className="h-4.5 w-4.5" />
              </motion.div>
            </div>
            <div>
              <h4 className={`text-xl sm:text-2xl font-black text-slate-900 dark:text-white mb-0.5 tracking-tight ${card.truncate ? 'truncate max-w-[150px] sm:max-w-none' : ''}`}>
                {card.value}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-none">
                {card.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Chart Section */}
      <motion.div
        variants={fadeUpItem}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Weekly Completion Trend</h3>
            <span className="text-xs text-slate-400 dark:text-slate-500">Completions percentage over the last 7 days</span>
          </div>
        </div>

        {/* Recharts Chart */}
        <div className="h-[260px] w-full text-xs font-medium">
          {habits.length === 0 ? (
            <div className="h-full w-full flex items-center justify-center text-slate-450 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
              Add habits to visualize your weekly completion trend
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  stroke="#94a3b8"
                  className="dark:text-slate-500"
                />
                <YAxis
                  domain={[0, 100]}
                  tickLine={false}
                  axisLine={false}
                  stroke="#94a3b8"
                  ticks={[0, 25, 50, 75, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)'
                  }}
                  itemStyle={{ color: '#10b981' }}
                  labelStyle={{ fontWeight: 'bold', color: '#94a3b8' }}
                />
                <Area
                  type="monotone"
                  dataKey="Completion Rate (%)"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRate)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>
    </div>
  );
}
