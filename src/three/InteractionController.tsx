import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

interface InteractionControllerProps {
  active: boolean;
  reducedMotion: boolean;
  idleFps: number;
  reportFrameDelta?: (delta: number) => void;
  driveTriggerRef?: { current: number };
}

/**
 * Coordinates R3F demand rendering with true idle suspension:
 * - Renders smoothly during pointer activity, scroll, or initial settle (~1.1s)
 * - Drops to 0 GPU/CPU draw calls when idle so laptop fans stay quiet
 */
export function InteractionController({
  active,
  reducedMotion,
  idleFps,
  reportFrameDelta,
  driveTriggerRef,
}: InteractionControllerProps) {
  const { invalidate } = useThree();
  const lastScrollValRef = useRef(-1);
  const lastActivityRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!active) return;

    lastActivityRef.current = Date.now();
    invalidate();

    if (reducedMotion) return;

    const wake = () => {
      lastActivityRef.current = Date.now();
      invalidate();
    };

    window.addEventListener('pointermove', wake, { passive: true });
    window.addEventListener('pointerdown', wake, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });

    const intervalMs = Math.max(24, Math.round(1000 / Math.max(12, idleFps)));
    const timer = window.setInterval(() => {
      // Keep rendering for 1.1s after last pointer/scroll activity so springs settle cleanly, then sleep
      if (Date.now() - lastActivityRef.current < 1100) {
        invalidate();
      }
    }, intervalMs);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pointermove', wake);
      window.removeEventListener('pointerdown', wake);
      window.removeEventListener('scroll', wake);
    };
  }, [active, reducedMotion, idleFps, invalidate]);

  useFrame((_, rawDelta) => {
    if (reportFrameDelta) {
      reportFrameDelta(rawDelta);
    }
    if (driveTriggerRef && driveTriggerRef.current !== lastScrollValRef.current) {
      lastScrollValRef.current = driveTriggerRef.current;
      lastActivityRef.current = Date.now();
      invalidate();
    }
  });

  return null;
}
