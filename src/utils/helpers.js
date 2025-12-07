// Debounce utility
export const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Generate unique ID
export const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Storage helper functions
export const storage = {
  async get(key) {
    try {
      if (window.storage && typeof window.storage.get === 'function') {
        return await window.storage.get(key);
      }
      return null;
    } catch (error) {
      console.error('Storage get error:', error);
      return null;
    }
  },
  async set(key, value, shared = false) {
    try {
      if (window.storage && typeof window.storage.set === 'function') {
        await window.storage.set(key, value, shared);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Storage set error:', error);
      return false;
    }
  }
};

