import { useEffect, useRef, useState } from 'react';

/* Tiny square paper sticker cursor — flat, brutalist, no GSAP. */
const Cursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let rafId;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
    };

    const onOver = (e) => {
      if (e.target.closest('a, button, .hover-target, input, textarea, select, label')) {
        setHovering(true);
      }
    };
    const onOut = (e) => {
      if (e.target.closest('a, button, .hover-target, input, textarea, select, label')) {
        setHovering(false);
      }
    };

    const render = () => {
      // dot snaps to mouse, ring lerps
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      rx += (x - rx) * 0.2;
      ry += (y - ry) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    rafId = requestAnimationFrame(render);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'normal',
          transition: 'width .15s, height .15s, background .15s',
          width: hovering ? '14px' : '8px',
          height: hovering ? '14px' : '8px',
          background: hovering ? '#FF6B1A' : '#0A0A0A',
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: '-12px', left: '-12px',
          width: '24px', height: '24px',
          border: '2.5px solid #0A0A0A',
          background: hovering ? 'rgba(255, 217, 61, 0.6)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9998,
          mixBlendMode: 'normal',
          transition: 'background .15s',
        }}
      />
    </>
  );
};

export default Cursor;
