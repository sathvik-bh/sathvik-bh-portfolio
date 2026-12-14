import { useEffect, useRef } from 'react';

export interface NormalizedPointer {
  x: number;
  y: number;
  active: boolean;
}

/**
 * Tracks normalized viewport pointer [-1, 1] in a mutable ref so animations
 * and Three.js frames read it at 60fps without triggering React re-renders.
 */
export function useMousePosition() {
  const pointerRef = useRef<NormalizedPointer>({ x: 0, y: 0, active: false });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const handleMove = (event: PointerEvent) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      pointerRef.current.x = (event.clientX / vw) * 2 - 1;
      pointerRef.current.y = -((event.clientY / vh) * 2 - 1);
      pointerRef.current.active = true;
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return pointerRef;
}
