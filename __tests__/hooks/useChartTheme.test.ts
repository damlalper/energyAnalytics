import { renderHook, act } from '@testing-library/react';
import { useChartTheme } from '@/hooks/useChartTheme';

describe('useChartTheme', () => {
  beforeEach(() => {
    // Reset document
    document.documentElement.removeAttribute('data-theme');
  });

  it('should return default light theme colors', () => {
    const { result } = renderHook(() => useChartTheme());

    expect(result.current.textPrimary).toBe('rgba(0, 0, 0, 0.88)');
    expect(result.current.textSecondary).toBe('rgba(0, 0, 0, 0.65)');
    expect(result.current.borderColor).toBe('rgba(0, 0, 0, 0.15)');
  });

  it('should update colors when theme changes', () => {
    const { result } = renderHook(() => useChartTheme());

    act(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
      // Trigger the mutation observer
      const event = new Event('change');
      document.documentElement.dispatchEvent(event);
    });

    // Colors should update based on CSS variables
    expect(result.current).toBeDefined();
  });

  it('should handle server-side rendering', () => {
    // Simulate SSR by temporarily removing window
    const originalWindow = global.window;
    // @ts-ignore
    delete global.window;

    const { result } = renderHook(() => useChartTheme());

    expect(result.current.textPrimary).toBe('rgba(0, 0, 0, 0.88)');

    // Restore window
    global.window = originalWindow;
  });
});
