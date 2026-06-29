/**
 * Tiny typed wrapper around localStorage with JSON (de)serialization.
 * Centralizing this keeps storage keys consistent and parsing safe.
 */

export const setLocalStorageData = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Failed to write "${key}" to localStorage`, error);
  }
};

export const getLocalStorageData = <T = unknown>(key: string): T | null => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch (error) {
    console.error(`Failed to read "${key}" from localStorage`, error);
    return null;
  }
};

export const removeLocalStorageData = (key: string): void => {
  localStorage.removeItem(key);
};
