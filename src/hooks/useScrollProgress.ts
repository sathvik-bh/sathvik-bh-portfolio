import { useEffect, useRef, type RefObject } from 'react';
import { driveSection } from '../utils/scrollEngine';

/**
 * Tracks normalized scroll progress [0..1] for a section in a mutable ref
 * and notifies an optional callback without triggering per-frame React re-renders.
 */
export function useScrollProgress(
  sectionRef: RefObject<HTMLElement | null>,
  onProgress?: (progress: number) => void
) {
  const progressRef = useRef(0);
  const callbackRef = useRef(onProgress);
  callbackRef.current = onProgress;

  useEffect(() => {
    return driveSection(sectionRef.current, (p) => {
      progressRef.current = p;
      callbackRef.current?.(p);
    });
  }, [sectionRef]);

  return progressRef;
}
