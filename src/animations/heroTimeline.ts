import gsap from 'gsap';

export interface HeroIntroRefs {
  overlay: HTMLElement | null;
  monogram: HTMLElement | null;
  line: HTMLElement | null;
  heroMaskItems: HTMLElement[];
}

export const INTRO_STORAGE_KEY = 'sbh-intro-seen';

export function hasSeenIntroThisSession(): boolean {
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // Ignore storage restriction
  }
}

/**
 * Runs a crisp < 1.8s editorial curtain sequence while keeping hero text
 * immediately visible (opacity 1) underneath so content is never stuck hidden.
 */
export function runHeroIntroTimeline(
  refs: HeroIntroRefs,
  onComplete: () => void
): gsap.core.Timeline {
  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: () => {
      if (refs.heroMaskItems.length > 0) {
        gsap.set(refs.heroMaskItems, { clearProps: 'transform,opacity' });
      }
      markIntroSeen();
      onComplete();
    },
  });

  if (refs.monogram) {
    tl.fromTo(
      refs.monogram,
      { opacity: 0, scale: 0.92 },
      { opacity: 1, scale: 1, duration: 0.38 }
    );
  }

  if (refs.line) {
    tl.fromTo(
      refs.line,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.45, ease: 'power2.inOut' },
      '-=0.12'
    );
  }

  if (refs.overlay) {
    tl.to(
      refs.overlay,
      {
        yPercent: -100,
        duration: 0.56,
        ease: 'power3.inOut',
      },
      '+=0.08'
    );
  }

  if (refs.heroMaskItems.length > 0) {
    tl.fromTo(
      refs.heroMaskItems,
      { y: 14 },
      { y: 0, duration: 0.48, stagger: 0.04, clearProps: 'transform' },
      '-=0.3'
    );
  }

  return tl;
}
