import {useEffect, useRef, type RefObject} from 'react';
import {computeTwoLayerParallax} from './parallaxMath';

interface UseDepthParallaxOptions {
  /** Max pixel translation for background/depth layer (negative = opposite drift). */
  bgMaxPx?: number;
  /** Max pixel translation for foreground layer. */
  fgMaxPx?: number;
}

/**
 * Lightweight, zero-re-render 2-layer scroll parallax hook.
 * Updates CSS custom properties (--parallax-bg, --parallax-fg) on the returned ref
 * inside requestAnimationFrame, respecting prefers-reduced-motion.
 */
export function useDepthParallax<T extends HTMLElement>({
  bgMaxPx = -14,
  fgMaxPx = 10,
}: UseDepthParallaxOptions = {}): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.setProperty('--parallax-bg', '0px');
      el.style.setProperty('--parallax-fg', '0px');
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const {bgY, fgY} = computeTwoLayerParallax(
        rect.top,
        rect.height,
        window.innerHeight,
        bgMaxPx,
        fgMaxPx
      );
      node.style.setProperty('--parallax-bg', `${bgY}px`);
      node.style.setProperty('--parallax-fg', `${fgY}px`);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', scheduleUpdate, {passive: true});
    window.addEventListener('resize', scheduleUpdate, {passive: true});

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [bgMaxPx, fgMaxPx]);

  return ref;
}
