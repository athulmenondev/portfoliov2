import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { useMouseParallax } from '../hooks/useMouseParallax';
import { AmbientParticles } from '../hooks/useAmbientParticles';

/* ─── ANIMATION VARIANTS ───────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } },
};

const wordVariants = {
  hidden: { y: 80, opacity: 0, rotateX: -30 },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] },
  },
};

const fadeSlideUp = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
  },
};

const badgeVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { delay: 0.3, duration: 0.5, ease: 'easeOut' },
  },
};

const codeWindowVariants = {
  hidden: { x: 40, opacity: 0, scale: 0.95 },
  visible: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { delay: 0.4, duration: 0.7, ease: [0.25, 1, 0.5, 1] },
  },
};

const particleVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delay: 0.5, duration: 0.8 },
  },
};

/* ─── STICKER DATA ─────────────────────────────────────────── */
const STICKERS = [
  { text: 'OPEN\nTO WORK', className: 'hero-sticker-1', speed: -0.08 },
  { text: 'BUILDER\nMODE', className: 'hero-sticker-2', speed: -0.14 },
  { text: 'v2.0', className: 'hero-sticker-3', speed: -0.05 },
];

/* ─── CODE LINE RENDERER ───────────────────────────────────── */
const CODE_LINE_CLASSES = {
  '//': 'c-cm',
  'const Athul': 'c-k',
  'return': 'c-k',
  '<Developer': null,
  'role=': 'c-pr',
  'based=': 'c-pr',
  'loves=': 'c-pr',
  'open=': 'c-pr',
  '/>': 'c-p',
  '  );': 'c-p',
  '};': 'c-p',
  'export default': 'c-k',
};

function renderCodeLine(line, i) {
  if (line.includes('//')) {
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(255,107,26,0.08)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>
        <span className="c-cm">{line}</span>
      </motion.div>
    );
  }
  if (line.includes('const Athul')) {
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(61,90,254,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>
        <span className="c-k">const</span> <span className="c-f">Athul</span> <span className="c-p">= </span><span className="c-k">()</span> <span className="c-p">{'{'}</span>
      </motion.div>
    );
  }
  if (line.includes('return')) {
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(61,90,254,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>&nbsp;&nbsp;<span className="c-k">return</span> <span className="c-p">(</span>
      </motion.div>
    );
  }
  if (line.includes('<Developer')) {
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(255,92,167,0.12)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-p">{'<'}</span><span className="c-cl">Developer</span>
      </motion.div>
    );
  }
  if (line.includes('role=')) {
    const val = line.split('"')[1] || '';
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(77,214,166,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-pr">role</span><span className="c-p">=</span><span className="c-s">"{val}"</span>
      </motion.div>
    );
  }
  if (line.includes('based=')) {
    const val = line.split('"')[1] || '';
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(77,214,166,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-pr">based</span><span className="c-p">=</span><span className="c-s">"{val}"</span>
      </motion.div>
    );
  }
  if (line.includes('loves=')) {
    const val = line.split('"')[1] || '';
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(77,214,166,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-pr">loves</span><span className="c-p">=</span><span className="c-s">"{val}"</span>
      </motion.div>
    );
  }
  if (line.includes('open=')) {
    const val = line.split('"')[1] || '';
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(77,214,166,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-pr">open</span><span className="c-p">=</span><span className="c-s">"{val}"</span>
      </motion.div>
    );
  }
  if (line.includes('/>')) {
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(255,92,167,0.12)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-p">{'/>'}</span>
      </motion.div>
    );
  }
  if (line.includes('  );')) {
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(61,90,254,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span>&nbsp;&nbsp;<span className="c-p">);</span>
      </motion.div>
    );
  }
  if (line.includes('};')) {
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(61,90,254,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span><span className="c-p">{'}'};</span>
      </motion.div>
    );
  }
  if (line.includes('export default')) {
    return (
      <motion.div
        key={i}
        className="code-line-row"
        data-index={i}
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
        whileHover={{ x: 6, backgroundColor: 'rgba(255,107,26,0.1)', transition: { type: 'spring', stiffness: 400, damping: 25 } }}
      >
        <span className="ln">{i + 1}</span><span className="c-k">export default</span> <span className="c-f">Athul</span><span className="c-p">;</span><span className="type-cursor" />
      </motion.div>
    );
  }
  return (
    <motion.div
      key={i}
      className="code-line-row"
      data-index={i}
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 + i * 0.06, duration: 0.4 }}
      whileHover={{ x: 6, backgroundColor: 'rgba(0,0,0,0.05)', transition: { duration: 0.1 } }}
    >
      <span className="ln">{i + 1}</span>{line}
    </motion.div>
  );
}

/* ─── MAGNETIC BUTTON WRAPPER ──────────────────────────────── */
function MagneticButton({ children, onClick, href, className, target, style: extraStyle }) {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = Math.max(rect.width, rect.height);
    const strength = Math.min(dist / maxDist, 1);
    setOffset({ x: dx * 0.3 * (1 - strength), y: dy * 0.3 * (1 - strength) });
  }, []);

  const handleMouseLeave = useCallback(() => setOffset({ x: 0, y: 0 }), []);

  const content = (
    <motion.div
      ref={btnRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      onClick={href ? undefined : onClick}
      style={extraStyle}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }
  return content;
}

/* ─── HERO ───────────────────────────────────────────────────── */
const Hero = ({ data }) => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mouseParallax = useMouseParallax(18);

  // Parallax layers
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const taglineY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const codeWindowY = useTransform(scrollYProgress, [0, 0.65], [0, 90]);
  const codeWindowOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const geoScale = useTransform(scrollYProgress, [0, 0.4], [0.4, 1.3]);
  const geoRotate = useTransform(scrollYProgress, [0, 0.5], [-15, -30]);
  const geoOpacity = useTransform(scrollYProgress, [0.25, 0.65], [0.6, 0]);

  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedTitle, setDisplayedTitle] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!data?.titleParts?.length) return;
    const currentFull = data.titleParts[titleIndex];
    if (!currentFull) return;

    if (isTyping) {
      let i = 0;
      const timer = setInterval(() => {
        i++;
        setDisplayedTitle(currentFull.slice(0, i));
        if (i >= currentFull.length) {
          clearInterval(timer);
          setIsTyping(false);
        }
      }, 50 + Math.random() * 30);
      return () => clearInterval(timer);
    } else {
      const timeout = setTimeout(() => {
        setTitleIndex((prev) => (prev + 1) % data.titleParts.length);
        setDisplayedTitle('');
        setIsTyping(true);
      }, 2200);
      return () => clearTimeout(timeout);
    }
  }, [titleIndex, isTyping, data?.titleParts]);

  const handleMouseMoveMag = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.18}px)`;
  };

  const handleMouseLeaveMag = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="hero" ref={sectionRef}>
      {/* Ambient particle field — fixed behind everything */}
      <AmbientParticles />

      {/* Stickers — each at a different parallax rate */}
      {STICKERS.map((s, i) => {
        const stickerY = useTransform(scrollYProgress, [0, 1], [0, s.speed * 320]);
        return (
          <motion.div
            key={i}
            className={`hero-sticker ${s.className}`}
            style={{ y: stickerY, zIndex: 3 }}
            initial={{ opacity: 0, scale: 0, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: parseInt(s.className.slice(-1)) ? [-8, 12, -5][i] : 0 }}
            transition={{ delay: 1.5 + i * 0.2, duration: 0.5, ease: 'easeOut', type: 'spring', stiffness: 200, damping: 15 }}
            whileHover={{ rotate: 0, scale: 1.15, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
          >
            {s.text.split('\n').map((l, j) => <div key={j}>{l}</div>)}
          </motion.div>
        );
      })}

      {/* Geometric blob — scroll-driven spin + scale + fade */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '2%',
          width: '200px',
          height: '200px',
          background: 'var(--blue)',
          border: '4px solid var(--ink)',
          borderRadius: '40% 60% 60% 40% / 40% 50% 50% 60%',
          boxShadow: '8px 8px 0 0 var(--ink)',
          zIndex: 1,
          scale: geoScale,
          rotate: geoRotate,
          opacity: geoOpacity,
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.6, scale: 0.4 }}
        transition={{ delay: 1.8, duration: 0.8, ease: 'easeOut' }}
      />

      {/* Decorative grid lines — parallax background */}
      <motion.div
        className="hero-grid-lines"
        style={{
          x: useTransform(mouseParallax.springX, [-1, 1], [-12, 12]),
          y: useTransform(mouseParallax.springY, [-1, 1], [-8, 8]),
        }}
        aria-hidden="true"
      />

      <div className="hero-inner">
        {/* ── LEFT: text content with mouse parallax ── */}
        <motion.div
          className="hero-left"
          style={{
            x: useTransform(mouseParallax.springX, [-1, 1], [-14, 14]),
            y: useTransform(mouseParallax.springY, [-1, 1], [-10, 10]),
          }}
        >
          {/* Badge */}
          <motion.div
            className="hero-badge"
            variants={badgeVariants}
            initial="hidden"
            animate="visible"
          >
            <span className="badge-dot" />
            {data.badge}
          </motion.div>

          {/* Title */}
          <motion.h1
            className="hero-title"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ y: titleY }}
          >
            {data.titleParts.map((part, i) => (
              <span key={i} className="word">
                <motion.span
                  className={i === titleIndex ? 'accent' : ''}
                  variants={wordVariants}
                >
                  {i === titleIndex ? (
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={titleIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        {displayedTitle}
                        <span className="title-cursor" />
                      </motion.span>
                    </AnimatePresence>
                  ) : (
                    part
                  )}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="hero-tagline"
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            style={{ y: taglineY }}
          >
            <span className="c-comment">{data.tagline?.comment || data.tagline}</span><br />
            <span className="c-k">const</span> stack = [<span className="c-s">"React"</span>, <span className="c-s">"Node"</span>, <span className="c-s">"TypeScript"</span>];<br />
            <span className="c-fn">buildThingsThat</span>(<span className="c-s">"scale"</span> + <span className="c-s">"delight"</span>);
          </motion.p>

          {/* Actions — magnetic buttons */}
          <motion.div
            className="hero-actions"
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
          >
            {data.buttons.map((btn, i) =>
              btn.primary ? (
                <MagneticButton
                  key={i}
                  onClick={() => document.getElementById(btn.target)?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <motion.button
                    className="btn-primary"
                    onMouseMove={handleMouseMoveMag}
                    onMouseLeave={handleMouseLeaveMag}
                    whileHover={{ scale: 1.04, y: -2, boxShadow: '8px 8px 0 0 var(--ink)' }}
                    whileTap={{ scale: 0.97, y: 0, boxShadow: '3px 3px 0 0 var(--ink)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    <span>{btn.label}</span>
                    {btn.target === 'work' ? <ChevronRight size={16} /> : <ArrowUpRight size={16} />}
                  </motion.button>
                </MagneticButton>
              ) : (
                <MagneticButton key={i} href={`#${btn.target}`}>
                  <motion.a
                    className="btn-outline"
                    onMouseMove={handleMouseMoveMag}
                    onMouseLeave={handleMouseLeaveMag}
                    whileHover={{ scale: 1.04, y: -2, boxShadow: '6px 6px 0 0 var(--ink)' }}
                    whileTap={{ scale: 0.97, y: 0, boxShadow: '2px 2px 0 0 var(--ink)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    <span>{btn.label}</span>
                    {btn.target === 'contact' && <ArrowUpRight size={16} style={{ marginLeft: 4 }} />}
                  </motion.a>
                </MagneticButton>
              )
            )}
          </motion.div>

          {/* Stack */}
          <motion.div
            className="hero-stack"
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
          >
            <span className="hero-stack-label">Stack:</span>
            {(data.stack || []).map((item, i) => (
              <motion.span
                key={i}
                className="stack-badge"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.0 + i * 0.08, duration: 0.3, type: 'spring', stiffness: 300, damping: 20 }}
                whileHover={{
                  scale: 1.15,
                  y: -3,
                  boxShadow: '3px 3px 0 0 var(--ink)',
                  transition: { type: 'spring', stiffness: 400, damping: 15 },
                }}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT: code window ── */}
        <motion.div
          className="hero-right"
          variants={codeWindowVariants}
          initial="hidden"
          animate="visible"
          style={{ y: codeWindowY, opacity: codeWindowOpacity, zIndex: 2 }}
        >
          {/* Pulsing glow ring behind the code window */}
          <div className="code-window-glow" aria-hidden="true" />
          <div className="code-window">
            <div className="window-bar">
              <div className="dot red" />
              <div className="dot amber" />
              <div className="dot green" />
              <span className="window-title">{data.codeWindow?.title || 'portfolio.json'}</span>
            </div>
            <div className="code-body" id="codeBlock">
              <div className="code-window-scanlines" aria-hidden="true" />
              {(data.codeWindow?.lines || []).map((line, i) => renderCodeLine(line, i))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;