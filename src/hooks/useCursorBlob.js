import { useRef, useEffect } from 'react';
import { useSpring, useMotionValue, useAnimationFrame } from 'framer-motion';

/**
 * Tracks mouse position and animates blob radius with spring physics.
 * Returns { x, y, radius } as Framer Motion motion values for use in HeroPortrait.
 *
 * @param {Object} [opts]
 * @param {number} [opts.restRadius=3]       — radius (px) when cursor is still
 * @param {number} [opts.activeRadius=140]   — radius (px) when cursor is moving (~3-4cm on screen)
 * @param {number} [opts.stiffness=180]      — spring stiffness
 * @param {number} [opts.damping=18]         — spring damping
 */
export default function useCursorBlob(opts) {
  const {
    restRadius = 3,
    activeRadius = 140,
    stiffness = 180,
    damping = 18,
  } = opts || {};

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const radius = useSpring(restRadius, { stiffness, damping });

  const velocity = useRef(0);
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMouseMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      velocity.current = Math.sqrt(dx * dx + dy * dy);
      lastPos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [x, y]);

  useAnimationFrame((_time, delta) => {
    const targetRadius = velocity.current > 0.5 ? activeRadius : restRadius;
    radius.set(targetRadius);
    velocity.current *= 0.92; // smooth contraction
  });

  return { x, y, radius };
}
