import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { getLocalDateString, formatLocalDate } from '../utils/dateHelpers';
import { Calendar, Info } from 'lucide-react';
import { staggerContainer, popItem, viewportOnce } from '../utils/motionPresets';

/**
 * GitHub-style Contribution Heatmap
 * Shows habit completion activity over the last ~3 months.
 */
export default function Heatmap({ habits }) {
  // 1. Calculate and align the grid dates
  const weeks = useMemo(() => {
    const today = new Date();
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(today.getDate() - 90);

    // Adjust start date to the preceding Sunday to align columns perfectly
    const startDay = ninetyDaysAgo.getDay();
    const startDate = new Date(ninetyDaysAgo);
    startDate.setDate(ninetyDaysAgo.getDate() - startDay);

    // Adjust end date to the succeeding Saturday to complete the last column
    const endDay = today.getDay();
    const endDate = new Date(today);
    endDate.setDate(today.getDate() + (6 - endDay));

    const weeksArray = [];
    const currentDate = new Date(startDate);

    // Iterate day-by-day and chunk into 7-day weeks
    while (currentDate <= endDate) {
      const week = [];
      for (let i = 0; i < 7; i++) {
        week.push(getLocalDateString(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
      }
      weeksArray.push(week);
    }

    return weeksArray;
  }, []);

  // 2. Count completions per date
  const completionsMap = useMemo(() => {
    const counts = {};
    habits.forEach((habit) => {
      habit.completedDates.forEach((dateStr) => {
        counts[dateStr] = (counts[dateStr] || 0) + 1;
      });
    });
    return counts;
  }, [habits]);

  // 3. Determine color intensities based on completed habits count
  const getIntensityClass = (count) => {
    if (!count || count === 0) return 'bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-700/80';
    if (count === 1) return 'bg-emerald-100 dark:bg-emerald-950/40 hover:bg-emerald-200 dark:hover:bg-emerald-900/50';
    if (count === 2) return 'bg-emerald-300 dark:bg-emerald-800/60 hover:bg-emerald-400 dark:hover:bg-emerald-700';
    if (count <= 4) return 'bg-emerald-500 dark:bg-emerald-600 hover:bg-emerald-600 dark:hover:bg-emerald-500';
    return 'bg-emerald-700 dark:bg-emerald-400 hover:bg-emerald-800 dark:hover:bg-emerald-300';
  };

  // 4. Calculate month labels to display above columns
  const monthLabels = useMemo(() => {
    const labels = [];
    let prevMonth = -1;

    weeks.forEach((week, index) => {
      // Look at the middle day of the week to decide month label placement
      const middleDateStr = week[3];
      const [year, month] = middleDateStr.split('-').map(Number);
      const monthIndex = month - 1;

      if (monthIndex !== prevMonth) {
        const monthName = new Date(year, monthIndex, 1).toLocaleDateString('en-US', { month: 'short' });
        labels.push({ text: monthName, index });
        prevMonth = monthIndex;
      }
    });

    return labels;
  }, [weeks]);

  const todayStr = getLocalDateString();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={viewportOnce}
      transition={{ type: 'spring', stiffness: 120, damping: 18, mass: 0.6 }}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      {/* Title */}
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400">
          <Calendar className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-none">Consistency Heatmap</h3>
          <span className="text-xs text-slate-400 dark:text-slate-500">Activity grid over the past 3 months</span>
        </div>
      </div>

      {/* Heatmap Area */}
      <div className="flex">
        {/* Day of Week Labels (Static) */}
        <div className="flex flex-col justify-between text-[10px] font-bold text-slate-450 dark:text-slate-555 h-[122px] pr-2.5 pt-0.5 select-none uppercase mt-6">
          <span>Sun</span>
          <span className="invisible">Mon</span>
          <span>Tue</span>
          <span className="invisible">Wed</span>
          <span>Thu</span>
          <span className="invisible">Fri</span>
          <span>Sat</span>
        </div>

        {/* Scrollable Container for both Month Labels and Grid Columns */}
        <div className="overflow-x-auto pb-2 flex-1 scrollbar-thin">
          {/* Month Labels */}
          <div className="relative h-6 text-xs font-semibold text-slate-400 dark:text-slate-500 select-none">
            {monthLabels.map((label, i) => {
              // Position: column width is 14px (h-3.5/w-3.5) + gap 6px (gap-1.5) = 20px
              const leftOffset = label.index * 20;
              return (
                <span
                  key={i}
                  className="absolute transition-all"
                  style={{ left: `${leftOffset}px` }}
                >
                  {label.text}
                </span>
              );
            })}
          </div>

          {/* Grid columns */}
          <motion.div
            variants={staggerContainer(0.03, 0)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="flex gap-1.5"
          >
            {weeks.map((week, colIndex) => (
              <div key={colIndex} className="flex flex-col gap-1.5 flex-shrink-0">
                {week.map((dateStr) => {
                  const count = completionsMap[dateStr] || 0;
                  const intensityClass = getIntensityClass(count);
                  const isToday = dateStr === todayStr;

                  return (
                    <motion.div
                      key={dateStr}
                      variants={popItem}
                      whileHover={{ scale: 1.4, zIndex: 20 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                      className={`group relative h-3.5 w-3.5 rounded-[3px] transition-colors cursor-pointer ${intensityClass} ${isToday ? 'ring-2 ring-slate-400 dark:ring-slate-500 ring-offset-1 dark:ring-offset-slate-900' : ''
                        }`}
                    >
                      {/* Rich CSS Tooltip */}
                      <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col items-center z-30 shadow-lg">
                        <div className="bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold px-2.5 py-1.5 rounded-lg whitespace-nowrap leading-tight text-center">
                          <p className="font-bold text-slate-200">{formatLocalDate(dateStr)}</p>
                          <p className="text-emerald-400 mt-0.5">
                            {count} habit{count === 1 ? '' : 's'} completed
                          </p>
                        </div>
                        {/* Tooltip caret */}
                        <div className="w-2 h-2 bg-slate-900 dark:bg-slate-800 rotate-45 -mt-1" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Heatmap Footer / Legend */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60">
        <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
          <Info className="h-4 w-4" />
          <span>Hover over cells to see completions per day</span>
        </div>

        {/* Color Legend */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 select-none">
          <span>Less</span>
          <div className="h-3 w-3 rounded-[2px] bg-slate-100 dark:bg-slate-800/60" />
          <div className="h-3 w-3 rounded-[2px] bg-emerald-100 dark:bg-emerald-950/40" />
          <div className="h-3 w-3 rounded-[2px] bg-emerald-300 dark:bg-emerald-800/60" />
          <div className="h-3 w-3 rounded-[2px] bg-emerald-500 dark:bg-emerald-600" />
          <div className="h-3 w-3 rounded-[2px] bg-emerald-700 dark:bg-emerald-400" />
          <span>More</span>
        </div>
      </div>
    </motion.div>
  );
}
