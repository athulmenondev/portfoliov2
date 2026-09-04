import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import useCursorBlob from '../../hooks/useCursorBlob';
import { generateBlobPath } from '../../hooks/useBlobPath';

/**
 * Signature interaction component.
 * Renders a real photo with an anime overlay revealed by an organic blob mask
 * that follows the cursor. The blob expands when the cursor moves.
 *
 * Props:
 *   realPhoto — URL/path to the real photo (e.g. "/athulsmenon.jpg")
 *   animePhoto — URL/path to the anime illustration (same dimensions)
 */
export default function HeroPortrait({ realPhoto, animePhoto }) {
  const { x, y, radius } = useCursorBlob({
    restRadius: 3,
    activeRadius: 140,
    stiffness: 180,
    damping: 18,
  });

  const blobTimeRef = useRef(0);
  const containerRef = useRef(null);

  // Animate noise time for organic morphing
  useEffect(() => {
    let raf;
    const animate = (t) => {
      blobTimeRef.current = t;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Resolve motion values to numbers for the path generator
  const cursorX = x.get();
  const cursorY = y.get();
  const r = radius.get();
  const pathD = generateBlobPath(cursorX, cursorY, Math.max(r, 2), blobTimeRef.current);

  // Fallback: show anime fully if image fails to load
  const [animeLoaded, setAnimeLoaded] = useState(false);
  const [realLoaded, setRealLoaded] = useState(false);

  return (
    <div
      ref={containerRef}
      className="hero-portrait"
      role="img"
      aria-label="Athul Menon — move cursor to reveal anime illustration"
    >
      {/* Base layer: real photo */}
      {!realLoaded && (
        <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)' }} />
      )}
      <img
        src={realPhoto}
        alt="Athul Menon"
        className="hero-portrait-real"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: realLoaded ? 'block' : 'none' }}
        onLoad={() => setRealLoaded(true)}
      />

      {/* Reveal layer: anime photo with SVG blob mask */}
      {/* Only render when anime image is loaded */}
      {animePhoto && (
        <>
          {!animeLoaded && (
            <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)' }} />
          )}
          <svg
            className="hero-portrait-mask"
            viewBox="0 0 420 525"
            preserveAspectRatio="xMidYMid slice"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              display: animeLoaded ? 'block' : 'none',
            }}
          >
            <defs>
              <mask id="anime-mask-v3">
                <rect width="100%" height="100%" fill="white" />
                <path d={pathD} fill="black" />
              </mask>
            </defs>
            <image
              href={animePhoto}
              width="420"
              height="525"
              preserveAspectRatio="xMidYMid slice"
              mask="url(#anime-mask-v3)"
              onLoad={() => setAnimeLoaded(true)}
            />
          </svg>
          {/* Hidden img to detect load */}
          <img src={animePhoto} alt="" aria-hidden="true" onLoad={() => setAnimeLoaded(true)} />
        </>
      )}

      {/* Hint text */}
      <motion.div
        className="hero-portrait-hint"
        initial={{ opacity: 0.7 }}
        animate={{ opacity: [0.7, 0.25, 0.7] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        move to reveal
      </motion.div>
    </div>
  );
}
