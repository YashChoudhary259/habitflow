import { useState, useEffect } from 'react';

/**
 * A custom hook that behaves like useState but persists state to localStorage.
 * Includes support for functional updates and safety wrapper for JSON parsing.
 * 
 * @param {string} key - The localStorage key
 * @param {any} initialValue - The fallback value if nothing is in storage
 * @returns {[any, Function]} - The state value and its setter function
 */
export function useLocalStorage(key, initialValue) {
  // Read state from localStorage on init
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      // parse stored json or return initialValue
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;

      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}
