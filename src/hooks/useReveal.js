import { useEffect, useRef } from 'react';

/**
 * CSS-class-driven scroll reveal using IntersectionObserver.
 *
 * Usage:
 *   const [ref] = useReveal();
 *   return <div ref={ref} data-reveal>...</div>;
 *
 * The hook attaches an observer that adds `.revealed` when
 * the element enters the viewport. CSS handles the animation.
 *
 * @param {number} threshold - fraction visible to trigger (0–1, default 0.12)
 * @param {boolean} once - stop observing after first reveal (default true)
 */
export function useReveal(threshold = 0.12, once = true) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If user prefers reduced motion, reveal immediately
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('revealed');
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed');
          if (once) observer.unobserve(el);
        } else if (!once) {
          el.classList.remove('revealed');
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  return [ref];
}

/**
 * Staggered reveal helper — adds transition-delay to children.
 * Use in a parent element: style={{ ...staggerDelay(i) }}
 */
export function staggerDelay(index, gap = 80) {
  return { transitionDelay: `${index * gap}ms` };
}
