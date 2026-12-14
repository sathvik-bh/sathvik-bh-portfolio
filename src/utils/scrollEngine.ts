import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const clamp = (v: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const range = (v: number, a: number, b: number): number =>
  clamp((v - a) / (b - a));

export const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

export const smoothstep = (t: number): number => t * t * (3 - 2 * t);

export interface PinMeasurement {
  p: number;
  rect: DOMRect;
  vh: number;
}

export function pinProgress(el: HTMLElement): PinMeasurement {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect, vh };
}

type FrameSubscriber = (time: number) => void;
const subscribers = new Set<FrameSubscriber>();
let lenisInstance: Lenis | null = null;

export function startScrollEngine(): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    lenisInstance = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenisInstance.on('scroll', ScrollTrigger.update);
  }

  let rafId = 0;
  let paused = document.hidden;

  const loop = (time: number) => {
    if (!paused) {
      lenisInstance?.raf(time);
      subscribers.forEach((fn) => fn(time));
    }
    rafId = requestAnimationFrame(loop);
  };

  const onVisibilityChange = () => {
    paused = document.hidden;
  };

  document.addEventListener('visibilitychange', onVisibilityChange);
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    lenisInstance?.destroy();
    lenisInstance = null;
  };
}

export function onFrame(fn: FrameSubscriber): () => void {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

export function driveSection(
  section: HTMLElement | null,
  render: (p: number, rect: DOMRect, vh: number) => void
): () => void {
  if (!section) return () => {};
  let last = -1;
  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < -120 || rect.top > vh + 120) return;
    if (Math.abs(p - last) < 0.00005) return;
    last = p;
    render(p, rect, vh);
  });
}

export function scrollToTarget(target: string | number): void {
  const el = typeof target === 'number' ? target : document.querySelector(target);
  if (el == null) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el as HTMLElement | number, { duration: 1.25 });
  } else if (typeof el === 'number') {
    window.scrollTo({ top: el, behavior: 'auto' });
  } else {
    (el as HTMLElement).scrollIntoView({ behavior: 'auto' });
  }
}
