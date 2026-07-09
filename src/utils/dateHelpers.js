/**
 * Returns today's date formatted as a local YYYY-MM-DD string.
 * This avoids timezone shifts that happen with toISOString().
 * 
 * @param {Date} [date] - Optional date object, defaults to today
 * @returns {string} - 'YYYY-MM-DD' local date
 */
export const getLocalDateString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Formats a YYYY-MM-DD date string into a human-readable format.
 * 
 * @param {string} dateStr - 'YYYY-MM-DD'
 * @param {object} [options] - Intl.DateTimeFormat options
 * @returns {string} - e.g., 'Jul 9, 2026'
 */
export const formatLocalDate = (dateStr, options = { month: 'short', day: 'numeric', year: 'numeric' }) => {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', options);
};

/**
 * Helper to add or subtract days from a YYYY-MM-DD string and return a new YYYY-MM-DD string.
 * 
 * @param {string} dateStr - 'YYYY-MM-DD'
 * @param {number} days - Number of days to add (negative to subtract)
 * @returns {string} - 'YYYY-MM-DD'
 */
export const addDays = (dateStr, days) => {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return getLocalDateString(date);
};

/**
 * Generates an array of all date strings (YYYY-MM-DD) between startDateStr and endDateStr (inclusive).
 * 
 * @param {string} startDateStr - 'YYYY-MM-DD'
 * @param {string} endDateStr - 'YYYY-MM-DD'
 * @returns {string[]} - Array of 'YYYY-MM-DD' strings
 */
export const generateDateRange = (startDateStr, endDateStr) => {
  const dates = [];
  let current = startDateStr;
  while (current <= endDateStr) {
    dates.push(current);
    current = addDays(current, 1);
  }
  return dates;
};
