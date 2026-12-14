import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Subtle masked line-by-line reveal for editorial headings when scrolled into view once.
 * Preserves immediate readability under reduced motion.
 */
export function bindTypographyReveals(
  container: HTMLElement | null,
  reducedMotion: boolean
): () => void {
  if (!container || reducedMotion) return () => {};

  const ctx = gsap.context(() => {
    const targets = container.querySelectorAll<HTMLElement>('[data-type-mask]');
    targets.forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: 18, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });
  }, container);

  return () => ctx.revert();
}
