import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resolveStageIndex } from './coreTimeline';

gsap.registerPlugin(ScrollTrigger);

export interface ExplodedTimelineOptions {
  sectionEl: HTMLElement | null;
  progressBarEl: HTMLElement | null;
  reducedMotion: boolean;
  isMobile: boolean;
  onProgress: (progress: number) => void;
  onStageChange: (stageIndex: number) => void;
}

/**
 * Coordinates the single normalized [0..1] ScrollTrigger timeline for the
 * signature exploded-view mechanical storytelling sequence.
 * Safe under React StrictMode via gsap.context() cleanup.
 */
export function bindExplodedTimeline({
  sectionEl,
  progressBarEl,
  reducedMotion,
  isMobile,
  onProgress,
  onStageChange,
}: ExplodedTimelineOptions): () => void {
  if (!sectionEl || reducedMotion || isMobile) {
    onProgress(0);
    onStageChange(0);
    return () => {};
  }

  let lastStage = -1;

  const ctx = gsap.context(() => {
    const state = { progress: 0 };

    gsap.to(state, {
      progress: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.08,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          onProgress(p);

          if (progressBarEl) {
            progressBarEl.style.transform = `scaleX(${p.toFixed(4)})`;
          }

          const stage = resolveStageIndex(p);
          if (stage !== lastStage) {
            lastStage = stage;
            onStageChange(stage);
          }
        },
      },
    });
  }, sectionEl);

  return () => {
    ctx.revert();
  };
}
