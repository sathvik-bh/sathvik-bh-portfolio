import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates editorial hairline section dividers across the page on scroll entry.
 */
export function bindSectionDividers(
  root: HTMLElement | null,
  reducedMotion: boolean
): () => void {
  if (!root || reducedMotion) return () => {};

  const ctx = gsap.context(() => {
    const dividers = root.querySelectorAll<HTMLElement>('[data-divider-draw]');
    dividers.forEach((line) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: line,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });
  }, root);

  return () => ctx.revert();
}
