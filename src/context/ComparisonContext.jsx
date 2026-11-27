import React, { useState, useMemo, useCallback } from 'react';
import { sound } from '../utils/soundEngine';
import { ComparisonContext } from './useComparison';

export function ComparisonProvider({ children }) {
  const [selectedVehicles, setSelectedVehicles] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  const toggleVehicle = useCallback((vehicle) => {
    sound.playClick();
    setSelectedVehicles((prev) => {
      const exists = prev.some((v) => v.id === vehicle.id);
      if (exists) {
        return prev.filter((v) => v.id !== vehicle.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), vehicle];
      }
      return [...prev, vehicle];
    });
  }, []);

  const removeVehicle = useCallback((id) => {
    sound.playClick();
    setSelectedVehicles((prev) => prev.filter((v) => v.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    sound.playClick();
    setSelectedVehicles([]);
  }, []);

  const openCompareModal = useCallback(() => {
    sound.playChime();
    setIsCompareModalOpen(true);
  }, []);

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

