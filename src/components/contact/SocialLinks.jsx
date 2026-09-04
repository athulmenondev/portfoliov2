import { motion } from 'framer-motion';

export default function SocialLinks({ links }) {
  return (
    <div className="social-links">
      {(links || []).map((link, i) => (
        <motion.a
          key={i}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="social-link"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
        >
          <span>{link.title}</span>
          <span className="social-link-meta">{link.meta}</span>
          <span className="social-link-arrow">{link.arrow || '↗'}</span>
        </motion.a>
      ))}
    </div>
  );
}
