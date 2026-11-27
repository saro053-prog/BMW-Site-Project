import { createContext, useContext } from 'react';

// Shared React Context instance for vehicle comparison
export const ComparisonContext = createContext();

/**
 * Custom React hook to access vehicle comparison state and helper actions.
 * Throws a helpful error if called outside ComparisonProvider.
 */
export function useComparison() {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
}
