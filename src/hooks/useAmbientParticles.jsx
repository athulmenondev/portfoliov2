'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/* ═══════════════════════════════════════════════════════════════════
   AMBIENT PARTICLES — floating NeoBrutalist shapes
   ═══════════════════════════════════════════════════════════════════ */

/* Deterministic pseudo-random from seed */
function seededRandom(seed) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

const SHAPES = ['■', '●', '▲', '★', '◆', '▲', '■'];

function generateParticles(count = 18) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    char: SHAPES[Math.floor(seededRandom(i * 3.7) * SHAPES.length)],
    x: seededRandom(i * 1.3) * 100,
    y: seededRandom(i * 2.1) * 100,
    size: 10 + seededRandom(i * 4.9) * 22,
    duration: 12 + seededRandom(i * 6.2) * 20,
    delay: seededRandom(i * 5.5) * -20,
    driftX: (seededRandom(i * 7.1) - 0.5) * 80,
    driftY: (seededRandom(i * 8.3) - 0.5) * 60,
    opacity: 0.06 + seededRandom(i * 9.7) * 0.12,
    rotate: Math.floor(seededRandom(i * 2.9) * 4) * 90,
    color: i % 5 === 0 ? 'var(--orange)' : i % 5 === 1 ? 'var(--blue)' : i % 5 === 2 ? 'var(--pink)' : i % 5 === 3 ? 'var(--mint)' : 'var(--yellow)',
  }));
}

const PARTICLES = generateParticles(18);

export function AmbientParticles() {
  return (
    <div className="ambient-particles" aria-hidden="true">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: `${p.size}px`,
            color: p.color,
            opacity: p.opacity,
          }}
          initial={{ y: 0, x: 0, rotate: p.rotate }}
          animate={{
            y: [0, p.driftY, 0],
            x: [0, p.driftX, 0],
            rotate: [p.rotate, p.rotate + 180, p.rotate + 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {p.char}
        </motion.div>
      ))}
    </div>
  );
}