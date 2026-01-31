import { memo } from 'react';

/**
 * Custom comparison function for React.memo
 * Only re-render if relevant props change
 */
export function arePropsEqual<T extends Record<string, any>>(
  prevProps: T,
  nextProps: T,
  keys?: (keyof T)[]
): boolean {
  if (keys) {
    return keys.every((key) => prevProps[key] === nextProps[key]);
  }

  // Default shallow comparison
  const prevKeys = Object.keys(prevProps);
  const nextKeys = Object.keys(nextProps);

  if (prevKeys.length !== nextKeys.length) {
    return false;
  }

  return prevKeys.every((key) => prevProps[key] === nextProps[key]);
}

/**
 * Memoize component with custom comparison
 */
export function memoWithKeys<P extends Record<string, any>>(
  Component: React.ComponentType<P>,
  keys?: (keyof P)[]
) {
  return memo(Component, (prev, next) => arePropsEqual(prev, next, keys));
}
