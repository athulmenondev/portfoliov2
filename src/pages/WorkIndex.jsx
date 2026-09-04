import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import FeaturedProject from '../components/work/FeaturedProject';
import ProjectGrid from '../components/work/ProjectGrid';

export default function WorkIndex({ data }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <div className="work-page" ref={ref}>
      <motion.div
        className="work-header"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div>
          <div className="work-eyebrow">{data.eyebrow}</div>
          <h1 className="work-title">{data.heading}</h1>
        </div>
        <span className="work-date">{data.dateRange}</span>
      </motion.div>

      {data.featured && <FeaturedProject project={data.featured} />}

      <motion.h2
        style={{
          maxWidth: 'var(--max-width)',
          margin: '0 auto var(--space-xl)',
          padding: '0 var(--space-xl)',
          fontSize: 'clamp(1.25rem, 3vw, 2rem)',
          color: 'var(--fg-muted)',
          fontFamily: 'var(--font-mono)',
          borderBottom: '1px solid var(--border)',
          paddingBottom: 'var(--space-md)',
        }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Other Projects
      </motion.h2>

      <ProjectGrid projects={data.projects || []} />
    </div>
  );
}
