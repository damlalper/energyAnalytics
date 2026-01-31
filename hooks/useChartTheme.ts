import { useEffect, useState } from 'react';

export function useChartTheme() {
  const getColors = () => {
    if (globalThis.window === undefined) {
      return {
        textPrimary: 'rgba(0, 0, 0, 0.88)',
        textSecondary: 'rgba(0, 0, 0, 0.65)',
        borderColor: 'rgba(0, 0, 0, 0.15)',
      };
    }
    const computedStyle = getComputedStyle(document.documentElement);
    return {
      textPrimary: computedStyle.getPropertyValue('--text-primary').trim() || 'rgba(0, 0, 0, 0.88)',
      textSecondary: computedStyle.getPropertyValue('--text-secondary').trim() || 'rgba(0, 0, 0, 0.65)',
      borderColor: computedStyle.getPropertyValue('--border-color').trim() || 'rgba(0, 0, 0, 0.15)',
    };
  };

  const [colors, setColors] = useState(getColors);

  useEffect(() => {
    const updateColors = () => {
      setColors(getColors());
    };

    // Initial update
    updateColors();

    // Listen for theme changes
    const observer = new MutationObserver(updateColors);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => observer.disconnect();
  }, []);

  return colors;
}
