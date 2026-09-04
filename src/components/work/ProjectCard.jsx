import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  const stripArrows = (s) => s.replace(/[↗→]/g, '').trim();

  return (
    <motion.div
      ref={ref}
      className="project-card"
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
      variants={variants}
    >
      <div
        className="project-card-image"
        onClick={() => project.links?.[0]?.url && window.open(project.links[0].url, '_blank')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && project.links?.[0]?.url && window.open(project.links[0].url, '_blank')}
        aria-label={`View ${project.title} project`}
      >
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
            No preview
          </div>
        )}
      </div>
      <div className="project-card-body">
        <div className="project-card-meta">
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.tag}</span>
        </div>
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.desc}</p>
        <div className="project-card-tags">
          {project.tech.map((t, i) => (
            <span key={i} className="project-card-tag">{t}</span>
          ))}
        </div>
        <div className="project-card-links">
          {project.links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className={`project-card-link ${link.primary ? 'primary' : ''}`}
            >
              {stripArrows(link.label)}
              {link.label.includes('↗') ? <ArrowUpRight size={13} /> : <ArrowRight size={13} />}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
