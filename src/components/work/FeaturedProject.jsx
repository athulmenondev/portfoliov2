import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function FeaturedProject({ project }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  // staggered entry handled by in-view trigger

  const stripArrows = (s) => s.replace(/[↗→]/g, '').trim();

  return (
    <motion.div
      ref={ref}
      className="featured-project"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="featured-image"
        onClick={() => project.links?.[0]?.url && window.open(project.links[0].url, '_blank')}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && project.links?.[0]?.url && window.open(project.links[0].url, '_blank')}
        aria-label={`View ${project.title} project`}
      >
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" />
        ) : (
          <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
            No preview
          </div>
        )}
      </div>

      <div className="featured-body">
        <div>
          <div className="featured-meta">
            {project.year} · {project.tag}
          </div>
          <h2 className="featured-title">{project.title}</h2>
          {project.role && (
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--fg-muted)', marginBottom: 'var(--space-md)' }}>
              {project.role}
            </div>
          )}
          <p className="featured-desc">{project.longDesc || project.desc}</p>

          {project.highlights && project.highlights.length > 0 && (
            <ul style={{ listStyle: 'none', marginBottom: 'var(--space-lg)', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
              {project.highlights.map((h, i) => (
                <li key={i} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--fg-muted)', paddingLeft: 'var(--space-md)', position: 'relative' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--accent)' }}>›</span>
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div className="featured-tags">
            {project.tech.map((t, i) => (
              <span key={i} className="featured-tag">{t}</span>
            ))}
          </div>

          <div className="featured-links">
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

        {project.stats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-lg)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            padding: 'var(--space-lg)',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            borderRadius: '4px',
          }}>
            {project.stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontSize: '1.5rem', color: 'var(--fg)', fontWeight: 600 }}>{s.num}</div>
                <div style={{ color: 'var(--fg-subtle)', marginTop: 'var(--space-xs)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
