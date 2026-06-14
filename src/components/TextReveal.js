import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TextReveal = ({ children, as = 'h2', className = '', delay = 0 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.35'],
  });

  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const Tag = motion[as];

  return (
    <div ref={ref} className={`text-reveal-wrap ${className}`}>
      <Tag
        style={{
          backgroundImage: 'linear-gradient(90deg, var(--ink) 50%, var(--ink-faint) 50%)',
          backgroundSize: '200% 100%',
          backgroundPosition: '100% 0%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          color: 'transparent',
        }}
        className="text-reveal-content"
        initial={{ backgroundPosition: '100% 0%' }}
        animate={{ backgroundPosition: '0% 0%' }}
        transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1], delay }}
      >
        {children}
      </Tag>
    </div>
  );
};

const SplitReveal = ({ children, as = 'p', className = '', delay = 0, stagger = 0.06 }) => {
  const text = typeof children === 'string' ? children : '';
  const lines = text.split('\n').filter(Boolean);

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const lineItem = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] },
    },
  };

  const Tag = motion[as];

  return (
    <Tag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {lines.map((line, i) => (
        <motion.span
          key={i}
          variants={lineItem}
          style={{ display: 'block', overflow: 'hidden' }}
        >
          {line}
        </motion.span>
      ))}
    </Tag>
  );
};

export { TextReveal, SplitReveal };
export default TextReveal;
