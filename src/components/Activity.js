import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

/* ─── CONSTANTS ─────────────────────────────────────────────── */
const LEVELS = [0, 0, 0, 1, 1, 1, 2, 2, 3, 4];

/* ─── ANIMATED COUNTER ──────────────────────────────────────── */
function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseInt(value) || 0;

  useEffect(() => {
    if (!inView) return;
    let elapsed = 0;
    const duration = 2000;
    const step = 16;
    const totalSteps = duration / step;
    const increment = num / totalSteps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      elapsed += step;
      if (elapsed >= duration) {
        setDisplay(num);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(current));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, num]);

  return <span ref={ref}>{display}{value.toString().includes('+') ? '+' : ''}</span>;
}

/* ─── VARIANTS ──────────────────────────────────────────────── */
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] },
  },
};

/* ─── ACTIVITY COMPONENT ────────────────────────────────────── */
const Activity = ({ data }) => {
  const gridRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  /* Generate heatmap grid on mount */
  useEffect(() => {
    const hm = gridRef.current;
    if (!hm || !inView) return;
    hm.innerHTML = '';
    for (let w = 0; w < 52; w++) {
      const col = document.createElement('div');
      col.className = 'hm-col';
      for (let d = 0; d < 7; d++) {
        const cell = document.createElement('div');
        const l = Math.random() < 0.35 ? 0 : LEVELS[Math.floor(Math.random() * LEVELS.length)];
        cell.className = `hm-cell${l > 0 ? ' l' + l : ''}`;
        col.appendChild(cell);
      }
      hm.appendChild(col);
    }
  }, [inView]);

  return (
    <div className="section-wrap">
      <motion.div
        className="activity-section"
        id="activity"
        ref={sectionRef}
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <div className="activity-top">
          <div>
            <div className="activity-eyebrow" style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--ink)', marginBottom: '0.35rem' }}>
              {data.eyebrow}
            </div>
            <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }} dangerouslySetInnerHTML={{ __html: data.heading }} />
          </div>
          <motion.a
            className="activity-link"
            href={data.link.url}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            {data.link.label}
          </motion.a>
        </div>

        <div className="activity-body">
          <motion.div
            className="heatmap-panel"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.25, duration: 1.0 }}
          >
            <div className="hm-grid" ref={gridRef} />
            <div className="heatmap-legend">
              <span>Less</span>
              <div className="legend-cell" style={{ background: '#FFF4DA' }} />
              <div className="legend-cell" style={{ background: '#FFE5A8' }} />
              <div className="legend-cell" style={{ background: '#FFD93D' }} />
              <div className="legend-cell" style={{ background: '#FF6B1A' }} />
              <div className="legend-cell" style={{ background: '#0A0A0A' }} />
              <span>More</span>
            </div>
          </motion.div>

          <motion.div
            className="activity-right"
            initial={{ opacity: 0, x: 25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 1.0 }}
          >
            <div className="activity-stats">
              {data.stats.map((s, i) => {
                const isFull = data.stats.length % 2 !== 0 && i === data.stats.length - 1;
                return (
                  <div key={i} className={`act-stat${isFull ? ' full' : ''}`}>
                    <span className="act-stat-num">
                      <AnimatedNumber value={s.num} />
                    </span>
                    <span className="act-stat-label">{s.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="activity-focus">
              <div className="focus-label">Current Focus</div>
              <p className="focus-text">
                Building scalable systems and shipping code daily.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Activity;
