import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Marquee = ({ data }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const full = [...data, ...data, ...data, ...data];

  return (
    <motion.div
      className="marquee-strip"
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="marquee-inner"
        id="marqInner"
        animate={inView ? { x: ['0%', '-100%'] } : {}}
        transition={{
          duration: 28,
          ease: 'linear',
          repeat: Infinity,
        }}
        whileHover={{ animationPlayState: 'paused' }}
      >
        {full.map((item, i) => (
          <span
            key={i}
            className={`marquee-item${item === '✦' ? ' sep' : ''}`}
            style={item === '✦' ? { color: 'var(--accent)' } : {}}
          >
            {item === '✦' ? '✦' : item}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Marquee;
