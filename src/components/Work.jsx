import { useRef, useState, useCallback } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowRight, CheckCircle2 } from 'lucide-react';
import Lightbox from './Lightbox';

/* ─── VARIANTS ──────────────────────────────────────────────── */
const cardReveal = {
  hidden: { y: 60, opacity: 0, scale: 0.97 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] },
  },
};

const gridItem = {
  hidden: { y: 60, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: { delay: i * 0.12, duration: 1.0, ease: [0.25, 1, 0.5, 1] },
  }),
};

/* ─── HELPERS ───────────────────────────────────────────────── */
const handleMouseMove = (e) => {
  const target = e.currentTarget;
  const r = target.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width / 2) * 0.2;
  const y = (e.clientY - r.top - r.height / 2) * 0.2;
  target.style.transform = `translate(${x}px,${y}px)`;
};

const handleMouseLeave = (e) => {
  e.currentTarget.style.transform = '';
};

const ParallaxImage = ({ src, alt, className, speed = 0.15 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, -speed * 100]);

  return (
    <div ref={ref} style={{ overflow: 'hidden', width: '100%', height: '100%' }}>
      <motion.img src={src} alt={alt} className={className} style={{ y, willChange: 'transform' }} />
    </div>
  );
};

/* ─── WORK COMPONENT ────────────────────────────────────────── */
const Work = ({ data }) => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const allImages = [
    data.featured.image,
    ...data.projects.filter((p) => p.image).map((p) => p.image),
  ];

  const openLightbox = useCallback((index) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  }, [allImages.length]);
  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => (prev === allImages.length - 1 ? 0 : prev + 1));
  }, [allImages.length]);

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  return (
    <>
      <Lightbox
        images={allImages}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
      <div className="work-v2-outer section-wrap" id="work" style={{ paddingTop: 0 }}>
        <div className="work-v2-inner" ref={sectionRef}>
          {/* Header */}
          <motion.div
            className="work-v2-hd reveal"
            variants={cardReveal}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <div>
              <div className="section-eyebrow">{data.eyebrow}</div>
              <h2 className="section-heading">{data.heading}</h2>
            </div>
            <div className="work-v2-hd-right">
              <span className="section-link">{data.dateRange}</span>
              <span className="work-v2-count">[{data.projects.length + 1} Projects]</span>
            </div>
          </motion.div>

          {/* Featured project */}
          <motion.div
            className="work-featured"
            style={{ '--ac': data.featured.color || '#10B981' }}
            variants={cardReveal}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {/* Image */}
            <div
              className="work-feat-img-wrap"
              style={{ cursor: 'pointer' }}
              onClick={() => openLightbox(0)}
            >
              <motion.div
                className="work-feat-browser"
                whileHover={{ scale: 1.02, y: -6 }}
                transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              >
                <div className="work-feat-bar">
                  <span className="dot red" />
                  <span className="dot amber" />
                  <span className="dot green" />
                  <span className="work-feat-url">{data.featured.urlName}</span>
                </div>
                <div className="work-feat-screen">
                  <ParallaxImage
                    src={data.featured.image}
                    alt={data.featured.title}
                    className="work-feat-screenshot"
                    speed={0.12}
                  />
                  <div className="work-feat-screen-badge">
                    Click to preview
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Body */}
            <div className="work-feat-body">
              <div className="work-feat-left">
                <motion.div
                  className="work-feat-badge"
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  {data.featured.year}
                  <span style={{ margin: '0 .35rem', opacity: 0.3 }}>|</span>
                  <span>{data.featured.tag}</span>
                </motion.div>

                <motion.h3
                  className="work-feat-title"
                  initial={{ opacity: 0, y: 25 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5, duration: 1.0, ease: [0.25, 1, 0.5, 1] }}
                >
                  {data.featured.title}
                </motion.h3>

                {data.featured.role && (
                  <motion.div
                    className="work-feat-role"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.55, duration: 0.8 }}
                  >
                    {data.featured.role}
                  </motion.div>
                )}

                <motion.p
                  className="work-feat-desc"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6, duration: 0.9 }}
                >
                  {data.featured.longDesc || data.featured.desc}
                </motion.p>

                {data.featured.highlights && (
                  <motion.ul
                    className="work-feat-highlights"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.7, duration: 0.8 }}
                  >
                    {data.featured.highlights.map((hl, i) => (
                      <motion.li
                        key={i}
                        className="work-feat-highlight-item"
                        initial={{ opacity: 0, x: -15 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.8 + i * 0.12, duration: 0.6 }}
                      >
                        <CheckCircle2 size={12} className="work-feat-hl-icon" />
                        <span>{hl}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}

                <motion.div
                  className="work-feat-tags"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.85, duration: 0.8 }}
                >
                  {data.featured.tech.map((t, i) => (
                    <span key={i} className="work-feat-tech">{t}</span>
                  ))}
                </motion.div>

                <div className="work-feat-actions">
                  {data.featured.links.map((link, i) => (
                    <motion.a
                      key={i}
                      className={`wfv2-btn ${link.primary ? 'wfv2-btn--fill' : 'wfv2-btn--ghost'}`}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      onMouseMove={handleMouseMove}
                      onMouseLeave={handleMouseLeave}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      {link.label.replace(/[↗→]/g, '')}
                      {link.label.includes('↗') ? <ArrowUpRight size={14} /> : <ArrowRight size={14} />}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Stats column */}
              {data.featured.stats && (
                <motion.div
                  className="work-feat-stats"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.7, duration: 0.7 }}
                >
                  {data.featured.stats.map((stat, i) => (
                    <div key={i} className="work-feat-stat">
                      <div className="work-feat-stat-num">{stat.num}</div>
                      <div className="work-feat-stat-label">{stat.label}</div>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Project grid */}
          <motion.div
            className="work-proj-grid"
            variants={sectionVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {data.projects.map((proj, i) => (
              <motion.div
                key={i}
                className="work-proj-card"
                style={{ '--ac': proj.color || '#6B4CFF' }}
                custom={i}
                variants={gridItem}
              >
                <div
                  className="work-proj-img-wrap"
                  style={{ cursor: 'pointer', overflow: 'hidden' }}
                  onClick={() => openLightbox(i + 1)}
                >
                  {proj.image && (
                    <motion.div
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                      style={{ width: '100%', height: '100%' }}
                    >
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="work-proj-img"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                      />
                    </motion.div>
                  )}
                  <div className="work-proj-img-overlay" />
                </div>
                <div className="work-proj-body">
                  <div className="work-proj-meta">
                    <span className="work-proj-tag">{proj.tag}</span>
                    <span className="work-proj-year">{proj.year}</span>
                    {proj.num && <span className="work-proj-num">{proj.num}</span>}
                  </div>
                  <h3 className="work-proj-title">{proj.title}</h3>
                  <p className="work-proj-desc">{proj.desc}</p>
                  <div className="work-proj-tags">
                    {proj.tech.map((t, j) => (
                      <span key={j} className="work-proj-tech">{t}</span>
                    ))}
                  </div>
                  <div className="work-proj-links">
                    {proj.links.map((link, j) => (
                      <motion.a
                        key={j}
                        className={`wfv2-btn ${link.primary ? 'wfv2-btn--fill' : 'wfv2-btn--ghost'}`}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        {link.label.replace(/[↗→]/g, '')}
                        {link.label.includes('↗') ? <ArrowUpRight size={14} /> : <ArrowRight size={14} />}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Work;
