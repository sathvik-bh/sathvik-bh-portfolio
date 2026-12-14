import { useEffect, useRef, useState } from 'react';
import { Monogram } from './Monogram';
import {
  hasSeenIntroThisSession,
  markIntroSeen,
  runHeroIntroTimeline,
} from '../../animations/heroTimeline';

interface IntroCurtainProps {
  reducedMotion: boolean;
  onFinish: () => void;
}

export function IntroCurtain({ reducedMotion, onFinish }: IntroCurtainProps) {
  const [dismissed, setDismissed] = useState<boolean>(
    () => typeof window === 'undefined' || reducedMotion || hasSeenIntroThisSession()
  );
  const [loadPct, setLoadPct] = useState<number>(45);
  const [loadLabel, setLoadLabel] = useState<string>('LOADING TYPOGRAPHY');
  const overlayRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (dismissed) {
      onFinish();
      return;
    }

    let cancelled = false;

    const startExit = () => {
      if (cancelled) return;
      setLoadPct(100);
      setLoadLabel('READY');

      const maskItems = Array.from(
        document.querySelectorAll<HTMLElement>('[data-hero-reveal]')
      );

      timelineRef.current = runHeroIntroTimeline(
        {
          overlay: overlayRef.current,
          monogram: monogramRef.current,
          line: lineRef.current,
          heroMaskItems: maskItems,
        },
        () => {
          setDismissed(true);
          onFinish();
        }
      );
    };

    // Tie intro transition to real local font readiness, capped safely at 260ms
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const safetyCap = new Promise<void>((resolve) =>
      window.setTimeout(resolve, 260)
    );

    Promise.race([fontsReady, safetyCap]).then(() => {
      if (!cancelled) startExit();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelled = true;
        timelineRef.current?.kill();
        markIntroSeen();
        setDismissed(true);
        onFinish();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKeyDown);
      timelineRef.current?.kill();
    };
  }, [dismissed, onFinish]);

  if (dismissed) return null;

  const handleSkip = () => {
    timelineRef.current?.kill();
    markIntroSeen();
    setDismissed(true);
    onFinish();
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[var(--bg-primary)] px-6"
      role="dialog"
      aria-label="Portfolio introduction"
    >
      <div className="flex w-full max-w-md flex-col items-center gap-6">
        <div ref={monogramRef} className="flex flex-col items-center gap-3">
          <Monogram size={56} className="text-[var(--text-primary)]" />
          <span className="tech-label text-[var(--text-secondary)]">
            SATHVIK B H · DIGITAL CRAFTSMANSHIP
          </span>
        </div>

        <div className="h-px w-full overflow-hidden bg-[var(--border)]">
          <div
            ref={lineRef}
            className="h-full w-full origin-left bg-[var(--accent)]"
          />
        </div>

        <div className="flex w-full items-center justify-between text-[var(--text-muted)]">
          <span className="tech-label text-[10px]">{loadLabel}</span>
          <span className="tech-label text-[10px] tabular-nums">{loadPct}%</span>
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="tech-label mt-10 rounded-full border border-[var(--border)] px-4 py-1.5 text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
      >
        Skip intro
      </button>
    </div>
  );
}
