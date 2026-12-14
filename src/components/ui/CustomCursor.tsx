import { useEffect, useRef } from 'react';
import { onFrame } from '../../utils/scrollEngine';

interface CustomCursorProps {
  reducedMotion: boolean;
}

const CURSOR_LABELS: Record<string, string> = {
  view: 'VIEW',
  explore: 'EXPLORE',
  drag: 'DRAG',
  open: 'OPEN',
};

/**
 * Subtle precision ring reticle + contextual micro-label for fine-pointer desktop devices only.
 * Native OS cursor remains completely intact and unobstructed.
 */
export function CustomCursor({ reducedMotion }: CustomCursorProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined') return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!ring || !labelEl) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let interactive = false;
    let currentContext = '';

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        ring.style.opacity = '1';
      }
      const target = e.target as HTMLElement | null;
      const contextAttr =
        target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
      const nextLabel = CURSOR_LABELS[contextAttr] ?? '';

      if (nextLabel !== currentContext) {
        currentContext = nextLabel;
        labelEl.textContent = nextLabel;
        labelEl.style.opacity = nextLabel ? '1' : '0';
      }

      interactive = Boolean(
        nextLabel ||
          target?.closest('a, button, [role="button"], input, textarea, select')
      );
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = '0';
      labelEl.style.opacity = '0';
      currentContext = '';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    const stopLoop = onFrame(() => {
      if (!visible) return;
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      const scale = currentContext ? 1.85 : interactive ? 1.45 : 1;
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.borderColor =
        currentContext || interactive ? 'var(--accent)' : 'var(--border)';

      if (currentContext) {
        labelEl.style.transform = `translate3d(${(currentX + 20).toFixed(1)}px, ${(currentY + 18).toFixed(1)}px, 0)`;
      }
    });

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[95] hidden h-7 w-7 rounded-full border border-[var(--border)] opacity-0 transition-[border-color] duration-200 lg:block"
      />
      <span
        ref={labelRef}
        aria-hidden="true"
        className="tech-label pointer-events-none fixed top-0 left-0 z-[95] hidden rounded-[3px] border border-[var(--border)] bg-[var(--bg-primary)]/90 px-1.5 py-0.5 text-[9px] text-[var(--accent)] opacity-0 backdrop-blur-sm transition-opacity duration-150 lg:block"
      />
    </>
  );
}
