// Gentle Haptic Feedback utility for touch-friendly reassuring practice
export const haptics = {
  // Light reassuring tick for button taps
  tap: () => {
    if (typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator) {
      try {
        navigator.vibrate(10);
      } catch {
        // Ignored if user device doesn't allow vibration
      }
    }
  },

  // Soft double-tap for completing a step or mission
  success: () => {
    if (typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator) {
      try {
        navigator.vibrate([20, 40, 25]);
      } catch {
        // Ignored
      }
    }
  },

  // Subtle alert pulse for safety / security moments
  warning: () => {
    if (typeof window !== 'undefined' && 'navigator' in window && 'vibrate' in navigator) {
      try {
        navigator.vibrate([30, 60, 30]);
      } catch {
        // Ignored
      }
    }
  },
};

export default haptics;
