import { useState, useEffect, useRef } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window !== 'undefined') {
      try {
        const savedTasks = localStorage.getItem(key);
        return savedTasks ? JSON.parse(savedTasks) : initialValue;
      } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error)
        return initialValue
      }
    }
    return initialValue;
  });

  const setValue = (value: T | ((val: T) => T )) => {
    try {
      const valueToSave = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToSave)
      if (typeof window !== 'undefined') { 
        localStorage.setItem(key, JSON.stringify(valueToSave));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }
  return [storedValue, setValue] as const;
}