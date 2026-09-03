'use client';
import { useEffect, useRef, useCallback } from 'react';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

/* ═══════════════════════════════════════════════════════════════════
   MOUSE PARALLAX — elements shift subtly with cursor position
   ═══════════════════════════════════════════════════════════════════ */
export function useMouseParallax(intensity = 30) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 20, mass: 0.8 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20, mass: 0.8 });

  useEffect(() => {
    const onMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) / cx);
      mouseY.set((e.clientY - cy) / cy);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  const getParallaxStyle = useCallback(
    (xFactor = 1, yFactor = 1) => ({
      x: useTransform(springX, [-1, 1], [-intensity * xFactor, intensity * xFactor]),
      y: useTransform(springY, [-1, 1], [-intensity * yFactor, intensity * yFactor]),
    }),
    [springX, springY, intensity]
  );

  return { mouseX, mouseY, springX, springY, getParallaxStyle };
}