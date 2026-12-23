import {useEffect, useRef, useState, type ReactNode} from 'react';

interface MaskedHeadlineProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delayMs?: number;
  immediate?: boolean;
}

/**
 * GPU-only masked headline reveal using clip-path + translate3d on an inner span.
 * The outer heading element is never clipped so IntersectionObserver always measures
 * its real layout box reliably, with zero layout shift from frame 0.
 * Automatically disabled under prefers-reduced-motion.
 */
export function MaskedHeadline({
  children,
  as = 'h2',
  className = '',
  delayMs = 0,
  immediate = false,
}: MaskedHeadlineProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState(immediate);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    if (immediate) {
      const raf = window.requestAnimationFrame(() => setRevealed(true));
      return () => window.cancelAnimationFrame(raf);
    }

    const el = ref.current;
    if (!el) return;

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.98 && rect.bottom > 0;
    };

    if (checkInView()) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      {threshold: 0.01, rootMargin: '0px 0px 40px 0px'}
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const Tag = as;

  return (
    <Tag ref={ref} className={`masked-headline-host ${className}`}>
      <span
        style={delayMs > 0 ? {transitionDelay: `${delayMs}ms`} : undefined}
        className={`masked-headline-inner ${revealed ? 'is-revealed' : ''}`}
      >
        {children}
      </span>
    </Tag>
  );
}
