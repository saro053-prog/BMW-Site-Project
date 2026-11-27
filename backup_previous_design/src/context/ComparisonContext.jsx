import React, { useState, useMemo, useCallback } from 'react';
import { sound } from '../utils/soundEngine';
import { ComparisonContext } from './useComparison';

/**
 * ComparisonProvider manages side-by-side vehicle comparison state.
 * Allows comparing up to 3 BMW vehicles simultaneously.
 * Memoized to prevent unnecessary re-rendering across all 34 vehicle cards.
 */
export function ComparisonProvider({ children }) {
  const [selectedVehicles, setSelectedVehicles] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  // Add or remove vehicle from comparison list
  const toggleVehicle = useCallback((vehicle) => {
    sound.playClick();
    setSelectedVehicles((prev) => {
      const exists = prev.some((v) => v.id === vehicle.id);
      if (exists) {
        return prev.filter((v) => v.id !== vehicle.id);
      }
      if (prev.length >= 3) {
        // Limit to 3 vehicles maximum (FIFO replacement)
        return [...prev.slice(1), vehicle];
      }
      return [...prev, vehicle];
    });
  }, []);

  // Remove a single vehicle by ID
  const removeVehicle = useCallback((id) => {
    sound.playClick();
    setSelectedVehicles((prev) => prev.filter((v) => v.id !== id));
  }, []);

  // Clear all selected vehicles
  const clearAll = useCallback(() => {
    sound.playClick();
    setSelectedVehicles([]);
  }, []);

  // Open the comparison modal
  const openCompareModal = useCallback(() => {
    sound.playChime();
    setIsCompareModalOpen(true);
  }, []);

  // Close the comparison modal
  const closeCompareModal = useCallback(() => {
    setIsCompareModalOpen(false);
  }, []);

  const isCompared = useCallback(
    (id) => selectedVehicles.some((v) => v.id === id),
    [selectedVehicles]
  );

  const contextValue = useMemo(
    () => ({
      selectedVehicles,
      toggleVehicle,
      removeVehicle,
      clearAll,
      isCompareModalOpen,
      openCompareModal,
      closeCompareModal,
      isCompared,
    }),
    [
      selectedVehicles,
      toggleVehicle,
      removeVehicle,
      clearAll,
      isCompareModalOpen,
      openCompareModal,
      closeCompareModal,
      isCompared,
    ]
  );

  return (
    <ComparisonContext.Provider value={contextValue}>
      {children}
    </ComparisonContext.Provider>
  );
}

export default ComparisonProvider;
