import { useEffect, useState, type RefObject } from 'react';

export interface VisibilityState {
  inViewport: boolean;
  tabVisible: boolean;
  isActive: boolean;
}

/**
 * Suspends expensive work (such as WebGL rendering) when the target element
 * is offscreen or the browser tab is hidden.
 */
export function useVisibility(
  ref: RefObject<HTMLElement | null>,
  rootMargin = '120px 0px'
): VisibilityState {
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry) setInViewport(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);

  useEffect(() => {
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  return {
    inViewport,
    tabVisible,
    isActive: inViewport && tabVisible,
  };
}
