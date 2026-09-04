import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeroContent({ data }) {
  return (
    <div className="hero-content">
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {data?.badge || 'available for opportunities'}
      </motion.div>

      <motion.h1
        className="hero-name"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        athul
        <span className="hero-name-accent">.menon</span>
      </motion.h1>

      <motion.p
        className="hero-handle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.5 }}
      >
        @athulmenondev · Fullstack Developer · Kerala, India
      </motion.p>

      <motion.p
        className="hero-tagline"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        {data?.tagline?.comment || '// Fullstack Developer · Kerala, India'}
      </motion.p>

      <motion.div
        className="hero-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="/work" className="btn-primary hero-cta">
          View Work
          <ArrowRight size={16} />
        </a>
        <a href="/contact" className="btn-outline hero-cta-secondary">
          Get in Touch
        </a>
      </motion.div>

      <motion.div
        className="hero-stack"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.5 }}
      >
        {(data?.stack || []).map((item, i) => (
          <span key={i} className="stack-tag">{item}</span>
        ))}
      </motion.div>
    </div>
  );
}
