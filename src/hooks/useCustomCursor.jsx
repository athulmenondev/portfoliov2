'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

/* ═══════════════════════════════════════════════════════════════════
   SPRING CURSOR — follows mouse with spring physics, morphs on hover
   ═══════════════════════════════════════════════════════════════════ */
export function SpringCursor({ children }) {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const rafRef = useRef(null);

  // Spring for smooth trailing
  const springX = useSpring(cursorX, { stiffness: 200, damping: 25, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 200, damping: 25, mass: 0.5 });

  // Also spring the scale
  const scaleX = useSpring(1, { stiffness: 300, damping: 28 });
  const scaleY = useSpring(1, { stiffness: 300, damping: 28 });

  useEffect(() => {
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      // Check if hovering interactive elements
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const isInteractive = el?.closest('button, a, .code-line-row, .stack-badge, .hero-sticker');
      setHovered(!!isInteractive);

      // Scale morph
      const isText = el?.closest('p, h1, h2, h3, .code-body');
      scaleX.set(isText ? 1.6 : isInteractive ? 2.2 : 1);
      scaleY.set(isText ? 0.6 : isInteractive ? 2.2 : 1);
    };

    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [cursorX, cursorY, scaleX, scaleY, visible]);

  return (
    <>
      <motion.div
        className="spring-cursor"
        style={{
          x: springX,
          y: springY,
          scaleX,
          scaleY,
          opacity: visible ? 1 : 0,
        }}
        transition={{ scaleX: { type: 'spring', stiffness: 300, damping: 28 }, scaleY: { type: 'spring', stiffness: 300, damping: 28 } }}
      >
        <div className={`cursor-dot${hovered ? ' cursor-hover' : ''}`} />
        <div className="cursor-ring" />
      </motion.div>
      {children}
    </>
  );
}