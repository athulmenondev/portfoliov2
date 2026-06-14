import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowUpRight } from 'lucide-react';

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

/* ─── STICKER DATA ─────────────────────────────────────────── */
const STICKERS = [
  { text: 'OPEN\nTO WORK', className: 'hero-sticker-1' },
  { text: 'BUILDER\nMODE',  className: 'hero-sticker-2' },
  { text: 'v2.0',          className: 'hero-sticker-3' },
];

/* ─── HERO ───────────────────────────────────────────────────── */
const Hero = ({ data }) => {
  const sectionRef = useRef(null);
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 600], [0, 80]);
  const taglineY = useTransform(scrollY, [0, 600], [0, 40]);
  const opacityFade = useTransform(scrollY, [0, 400], [1, 0.85]);
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedTitle, setDisplayedTitle] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  /* typewriter effect */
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
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [titleIndex, isTyping, data?.titleParts]);

  const handleMouseMoveMag = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.2;
    const y = (e.clientY - r.top - r.height / 2) * 0.2;
    e.currentTarget.style.transform = `translate(${x}px,${y}px)`;
  };

  const handleMouseLeaveMag = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="hero" ref={sectionRef}>
      {/* Decorative stickers */}
      {STICKERS.map((s, i) => (
        <motion.div
          key={i}
          className={`hero-sticker ${s.className}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 + i * 0.2, duration: 0.5, ease: 'easeOut', type: 'spring' }}
          whileHover={{ rotate: 0, scale: 1.1 }}
        >
          {s.text.split('\n').map((l, j) => <div key={j}>{l}</div>)}
        </motion.div>
      ))}

      {/* Bold geometric decorative shape */}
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
          transform: 'rotate(-15deg)',
          boxShadow: '8px 8px 0 0 var(--ink)',
          zIndex: 0,
          opacity: 0.6,
        }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.6, scale: 1 }}
        transition={{ delay: 1.8, duration: 0.8, ease: 'easeOut' }}
      />

      <motion.div className="hero-inner" style={{ opacity: opacityFade }}>
        <div className="hero-left">
          <motion.div
            className="hero-badge"
            variants={badgeVariants}
            initial="hidden"
            animate="visible"
          >
            {data.badge}
          </motion.div>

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
                        <span className="hero-type-cursor" style={{ display: 'inline-block', width: '12px', height: '0.9em', background: 'var(--ink)', marginLeft: '4px', animation: 'blink .7s step-end infinite', verticalAlign: 'text-bottom' }} />
                      </motion.span>
                    </AnimatePresence>
                  ) : (
                    part
                  )}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="hero-tagline reveal"
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
            style={{ y: taglineY }}
          >
            <span className="c-comment">{data.tagline?.comment || data.tagline}</span><br />
            <span className="c-k">const</span> stack = [<span className="c-s">"React"</span>, <span className="c-s">"Node"</span>, <span className="c-s">"TypeScript"</span>];<br />
            <span className="c-fn">buildThingsThat</span>(<span className="c-s">"scale"</span> + <span className="c-s">"delight"</span>);
          </motion.p>

          <motion.div
            className="hero-actions reveal"
            variants={fadeSlideUp}
            initial="hidden"
            animate="visible"
          >
            {data.buttons.map((btn, i) =>
              btn.primary ? (
                <motion.button
                  key={i}
                  className="btn-primary"
                  onClick={() => document.getElementById(btn.target)?.scrollIntoView({ behavior: 'smooth' })}
                  onMouseMove={handleMouseMoveMag}
                  onMouseLeave={handleMouseLeaveMag}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span>{btn.label}</span>
                  {btn.target === 'work' ? <ChevronRight size={16} /> : <ArrowUpRight size={16} />}
                </motion.button>
              ) : (
                <motion.a
                  key={i}
                  className="btn-outline"
                  href={`#${btn.target}`}
                  onMouseMove={handleMouseMoveMag}
                  onMouseLeave={handleMouseLeaveMag}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span>{btn.label}</span>
                  {btn.target === 'contact' && <ArrowUpRight size={16} style={{ marginLeft: 4 }} />}
                </motion.a>
              )
            )}
          </motion.div>

          <motion.div
            className="hero-stack reveal"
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
                transition={{ delay: 1.0 + i * 0.08, duration: 0.3 }}
                whileHover={{ scale: 1.1, borderColor: 'var(--accent)', color: 'var(--accent)' }}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="hero-right"
          variants={codeWindowVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="code-window">
            <div className="window-bar">
              <div className="dot red" />
              <div className="dot amber" />
              <div className="dot green" />
              <span className="window-title">{data.codeWindow?.title || 'portfolio.json'}</span>
            </div>
            <div className="code-body" id="codeBlock">
              {(data.codeWindow?.lines || []).map((line, i) => {
                if (line.includes('//'))           return <div key={i}><span className="ln">{i+1}</span><span className="c-cm">{line}</span></div>;
                if (line.includes('const Athul'))  return <div key={i}><span className="ln">{i+1}</span><span className="c-k">const</span> <span className="c-f">Athul</span> <span className="c-p">=</span> <span className="c-k">()</span> <span className="c-p">=&gt;</span> <span className="c-p">{'{'}</span></div>;
                if (line.includes('return'))       return <div key={i}><span className="ln">{i+1}</span>&nbsp;&nbsp;<span className="c-k">return</span> <span className="c-p">(</span></div>;
                if (line.includes('<Developer'))   return <div key={i}><span className="ln">{i+1}</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-p">&lt;</span><span className="c-cl">Developer</span></div>;
                if (line.includes('role='))        return <div key={i}><span className="ln">{i+1}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-pr">role</span><span className="c-p">=</span><span className="c-s">"{line.split('"')[1]}"</span></div>;
                if (line.includes('based='))       return <div key={i}><span className="ln">{i+1}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-pr">based</span><span className="c-p">=</span><span className="c-s">"{line.split('"')[1]}"</span></div>;
                if (line.includes('loves='))       return <div key={i}><span className="ln">{i+1}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-pr">loves</span><span className="c-p">=</span><span className="c-s">"{line.split('"')[1]}"</span></div>;
                if (line.includes('open='))        return <div key={i}><span className="ln">{i+1}</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-pr">open</span><span className="c-p">=</span><span className="c-s">"{line.split('"')[1]}"</span></div>;
                if (line.includes('/>'))           return <div key={i}><span className="ln">{i+1}</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="c-p">/&gt;</span></div>;
                if (line.includes('  );'))         return <div key={i}><span className="ln">{i+1}</span>&nbsp;&nbsp;<span className="c-p">);</span></div>;
                if (line.includes('};'))           return <div key={i}><span className="ln">{i+1}</span><span className="c-p">{'};'}</span></div>;
                if (line.includes('export default')) return <div key={i}><span className="ln">{i+1}</span><span className="c-k">export default</span> <span className="c-f">Athul</span><span className="c-p">;</span><span className="type-cursor" /></div>;
                return <div key={i}><span className="ln">{i+1}</span>{line}</div>;
              })}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
