import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scrolltide-pattern [data-reveal] IntersectionObserver.
 * Keeps elements visible without JS and reveals each element once.
 */
export function watchReveals(root: HTMLElement | Document = document): () => void {
  const selector = '[data-reveal], [data-portrait-reveal]';
  const targets = Array.from(root.querySelectorAll<HTMLElement>(selector));
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
    return () => {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
  );

  const observeAll = () => {
    root
      .querySelectorAll<HTMLElement>(
        '[data-reveal]:not(.is-in), [data-portrait-reveal]:not(.is-in)'
      )
      .forEach((el) => io.observe(el));
  };

  observeAll();

  const targetNode = root === document ? document.body : root;
  const mo = new MutationObserver(observeAll);
  mo.observe(targetNode, { childList: true, subtree: true });

  // Safety net: ensure no element remains permanently hidden if observer lags
  const safetyTimer = window.setTimeout(() => {
    root
      .querySelectorAll<HTMLElement>(
        '[data-reveal]:not(.is-in), [data-portrait-reveal]:not(.is-in)'
      )
      .forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add('is-in');
        }
      });
  }, 1800);

  return () => {
    window.clearTimeout(safetyTimer);
    mo.disconnect();
    io.disconnect();
  };
}

/**
 * Controlled subtle vertical parallax for editorial media frames using GSAP ScrollTrigger.
 */
export function bindParallaxFrame(
  triggerEl: HTMLElement | null,
  mediaEl: HTMLElement | null,
  reducedMotion: boolean
): () => void {
  if (!triggerEl || !mediaEl || reducedMotion) return () => {};

  const ctx = gsap.context(() => {
    gsap.fromTo(
      mediaEl,
      { yPercent: -4 },
      {
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  }, triggerEl);

  return () => ctx.revert();
}
