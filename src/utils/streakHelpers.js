import { getLocalDateString, addDays } from './dateHelpers';

/**
 * Calculates the current streak of a habit.
 * 
 * Logic:
 * 1. Convert completedDates array to a Set for O(1) checks.
 * 2. Start from "today". If today is completed, our streak starts at today.
 * 3. If today is NOT completed, check if yesterday was completed. If yes, the streak starts
 *    at yesterday (since today is still in progress and the user hasn't broken the streak yet).
 * 4. If neither today nor yesterday is completed, the current streak is 0.
 * 5. Track backwards day-by-day. Increment streak for each consecutive day that is completed.
 * 6. Stop and return the count at the first incomplete day.
 * 
 * @param {string[]} completedDates - Array of YYYY-MM-DD strings
 * @param {string} [todayStr] - Optional anchor date (useful for testing)
 * @returns {number} - The active current streak count
 */
export function calculateCurrentStreak(completedDates, todayStr = getLocalDateString()) {
  if (!completedDates || completedDates.length === 0) return 0;

  const dateSet = new Set(completedDates);
  const yesterdayStr = addDays(todayStr, -1);

  let checkDate = null;

  if (dateSet.has(todayStr)) {
    checkDate = todayStr;
  } else if (dateSet.has(yesterdayStr)) {
    checkDate = yesterdayStr;
  } else {
    // Neither today nor yesterday was completed, so the streak is broken
    return 0;
  }

  let streak = 0;
  while (dateSet.has(checkDate)) {
    streak++;
    checkDate = addDays(checkDate, -1);
  }

  return streak;
}

/**
 * Calculates the longest (historical maximum) streak of a habit.
 * 
 * Logic:
 * 1. Filter out duplicate dates and sort chronologically.
 * 2. Loop through the sorted list, measuring the distance in days between adjacent dates.
 * 3. If the distance is exactly 1 day, increment the current running streak.
 * 4. If the distance is greater than 1 day, there is a gap. Record the maximum streak reached,
 *    and reset the running streak to 1.
 * 5. Keep track of the highest streak overall and return it.
 * 
 * @param {string[]} completedDates - Array of YYYY-MM-DD strings
 * @returns {number} - The longest consecutive days streak
 */
export function calculateLongestStreak(completedDates) {
  if (!completedDates || completedDates.length === 0) return 0;

  // Deduplicate and sort chronologically
  const uniqueDates = Array.from(new Set(completedDates)).sort();

  let maxStreak = 1;
  let currentStreak = 1;

  for (let i = 1; i < uniqueDates.length; i++) {
    const prevStr = uniqueDates[i - 1];
    const currStr = uniqueDates[i];

    // Parse to local date objects to find day difference
    const [y1, m1, d1] = prevStr.split('-').map(Number);
    const [y2, m2, d2] = currStr.split('-').map(Number);

    const date1 = new Date(y1, m1 - 1, d1);
    const date2 = new Date(y2, m2 - 1, d2);

    const diffTime = Math.abs(date2 - date1);
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      currentStreak++;
    } else if (diffDays > 1) {
      // Gap detected, update max and reset
      maxStreak = Math.max(maxStreak, currentStreak);
      currentStreak = 1;
    }
    // If diffDays is 0 (same day), ignore duplicates
  }

  return Math.max(maxStreak, currentStreak);
}
