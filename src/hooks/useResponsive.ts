import { useEffect, useState } from 'react';

export interface ResponsiveState {
  width: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  hasFinePointer: boolean;
}

function readState(): ResponsiveState {
  if (typeof window === 'undefined') {
    return {
      width: 1440,
      isMobile: false,
      isTablet: false,
      isDesktop: true,
      hasFinePointer: true,
    };
  }
  const width = window.innerWidth;
  return {
    width,
    isMobile: width < 768,
    isTablet: width >= 768 && width < 1024,
    isDesktop: width >= 1024,
    hasFinePointer: window.matchMedia?.('(pointer: fine)').matches ?? true,
  };
}

export function useResponsive(): ResponsiveState {
  const [state, setState] = useState<ResponsiveState>(readState);

  useEffect(() => {
    const onResize = () => setState(readState());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return state;
}
