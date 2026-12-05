import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const useGsapTimeline = (callback, dependencies = [], scopeRef = null) => {
  const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const scope = scopeRef?.current || undefined;
    const ctx = gsap.context(() => {
      callback(gsap, ScrollTrigger);
    }, scope);

    return () => {
      ctx.revert();
    };
  }, dependencies);
};

export { gsap, ScrollTrigger };
export default useGsapTimeline;

