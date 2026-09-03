import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ─────────────────────────────────────────────────────────
   STACK GRID DATA
───────────────────────────────────────────────────────── */
const STACK = [
  { label: 'Dart',                        icon: '◆', cat: 'Mobile',    color: '#54C5F8' },
  { label: 'Flutter',                     icon: '⬡', cat: 'Mobile',    color: '#54C5F8' },
  { label: 'Python',                      icon: '🐍', cat: 'Backend',   color: '#10B981' },
  { label: 'Node.js',                     icon: '◉', cat: 'Backend',   color: '#10B981' },
  { label: 'Data Structures & Algorithms',icon: '∑', cat: 'CS Core',   color: '#F59E0B' },
  { label: 'Web Exploitation / Crypto',   icon: '🔑', cat: 'Security',  color: '#EF4444' },
];

/* ─────────────────────────────────────────────────────────
   VARIANTS
───────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 1.1, ease: [0.25, 1, 0.5, 1] },
  },
};

const stackCard = {
  hidden: { y: 40, opacity: 0, scale: 0.95 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.25, 1, 0.5, 1] },
  }),
};

/* ─────────────────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────────────────── */
const About = ({ data }) => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const stackRef = useRef(null);
  const stackInView = useInView(stackRef, { once: true, amount: 0.1 });
  const termRef = useRef(null);
  const termInView = useInView(termRef, { once: true, amount: 0.2 });

  return (
    <section id="about" ref={sectionRef}>
      {/* LEFT — profile card + info list */}
      <motion.div
        className="about-left"
        initial={{ opacity: 0, x: -30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 1.0, ease: [0.25, 1, 0.5, 1] }}
      >
        <div className="profile-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <motion.div
            className="profile-avatar"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            <img src="/athulsmenon.jpg" alt="Athul Menon" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
          <motion.div
            className="profile-name"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            {data.profile.name}
          </motion.div>
          <motion.div
            className="profile-handle"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {data.profile.handle}
          </motion.div>
          <motion.div
            className="status-row"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            <div className="status-dot" />
            {data.profile.status}
          </motion.div>
          <motion.p
            className="profile-bio"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {data.profile.bio}
          </motion.p>
        </div>

        <div className="info-list">
          {data.info.map((item, i) => (
            <motion.div
              key={i}
              className="info-item"
              initial={{ opacity: 0, x: -12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
            >
              <span className="info-key">{item.key}</span>
              <span className="info-val" dangerouslySetInnerHTML={{ __html: item.val }} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* RIGHT — animated content */}
      <div className="about-right">
        <motion.div
          className="section-eyebrow"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {data.eyebrow}
        </motion.div>

        <motion.blockquote
          className="about-quote"
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {data.quote}
        </motion.blockquote>

        <div className="about-heading-wrap">
          <motion.h2
            className="about-gsap-heading"
            initial={{ y: 60, opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={inView ? { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)' } : {}}
            transition={{ duration: 1.1, ease: [0.25, 1, 0.5, 1] }}
          >
            About Me
          </motion.h2>
        </div>

        {/* Stack Grid */}
        <div className="about-stack-section" ref={stackRef}>
          <motion.p
            className="about-stack-label"
            initial={{ opacity: 0 }}
            animate={stackInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4 }}
          >
            {'// core stack'}
          </motion.p>
          <div className="about-stack-grid">
            {STACK.map((item, i) => (
              <motion.div
                key={item.label}
                className="about-stack-card"
                style={{ '--sc': item.color }}
                custom={i}
                variants={stackCard}
                initial="hidden"
                animate={stackInView ? 'visible' : 'hidden'}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <span className="asc-icon">{item.icon}</span>
                <div className="asc-body">
                  <span className="asc-cat">{item.cat}</span>
                  <span className="asc-label">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Body paragraphs */}
        <div className="about-body-row">
          <div className="about-text-col">
            {(data.paragraphs || []).map((p, i) => (
              <motion.p
                key={i}
                className="about-text"
                dangerouslySetInnerHTML={{ __html: p }}
                initial={{ y: 40, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.9 }}
              />
            ))}
          </div>
          <motion.div
            className="about-cube-col"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <div className="cube-container">
              <div className="cube">
                <div className="cube-face front">React</div>
                <div className="cube-face back">Next.js</div>
                <div className="cube-face right">Tailwind</div>
                <div className="cube-face left">Node</div>
                <div className="cube-face top">Linux</div>
                <div className="cube-face bottom">Git</div>
              </div>
            </div>
            <div className="cube-decor">
              <div className="cd-title">Tech Stack</div>
              <div className="cd-badges">
                <span className="cd-badge">Frontend</span>
                <span className="cd-badge">Backend</span>
                <span className="cd-badge">Systems</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Terminal skills */}
        <motion.div
          className="skills-terminal"
          style={{ marginTop: '1.5rem' }}
          ref={termRef}
          initial={{ y: 30, opacity: 0 }}
          animate={termInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        >
          <div className="st-bar">
            <div className="dot red" />
            <div className="dot amber" />
            <div className="dot green" />
            <span className="st-title">{data.skills?.title || 'skills.sh'}</span>
          </div>
          <div className="st-body">
            {(data.skills?.lines || []).map((line, i) => (
              <div key={i} style={{ display: 'contents' }}>
                <motion.div
                  className="st-line"
                  initial={{ opacity: 0, x: -10 }}
                  animate={termInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.12, duration: 0.3 }}
                >
                  <motion.span
                    className="prompt"
                    initial={{ opacity: 0 }}
                    animate={termInView ? { opacity: 1 } : {}}
                    transition={{ delay: i * 0.12 + 0.1, duration: 0.2 }}
                  >
                    $
                  </motion.span>{' '}
                  <span className="st-cmd" dangerouslySetInnerHTML={{ __html: line.cmd }} />
                </motion.div>
                <motion.div
                  className="st-line"
                  initial={{ opacity: 0 }}
                  animate={termInView ? { opacity: 1 } : {}}
                  transition={{ delay: i * 0.12 + 0.2, duration: 0.3 }}
                >
                  <span className="st-output">{line.out}</span>
                </motion.div>
                {i < data.skills.lines.length - 1 && <div className="st-divider" />}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience timeline */}
        {data.experience && data.experience.length > 0 && (
          <div className="timeline" style={{ marginTop: '2rem' }}>
            {data.experience.map((exp, i) => (
              <motion.div
                key={i}
                className="tl-item"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 + i * 0.12, duration: 0.5 }}
              >
                <div className="tl-date">{exp.date}</div>
                <div>
                  <div className="tl-role">{exp.role}</div>
                  <div className="tl-company">{exp.company}</div>
                  <div className="tl-desc">{exp.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default About;
