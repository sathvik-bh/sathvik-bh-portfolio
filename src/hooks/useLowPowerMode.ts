import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'sbh-low-power';

function readInitialLowPower(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Allows visitors on integrated-graphics laptops or battery-constrained devices
 * to toggle lightweight schematic mode with zero continuous 3D GPU load.
 */
export function useLowPowerMode() {
  const [lowPowerMode, setLowPowerMode] = useState<boolean>(readInitialLowPower);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lowPowerMode ? '1' : '0');
    } catch {
      // Ignore storage restriction
    }
  }, [lowPowerMode]);

  const toggleLowPowerMode = useCallback(() => {
    setLowPowerMode((prev) => !prev);
  }, []);

  return { lowPowerMode, setLowPowerMode, toggleLowPowerMode };
}
