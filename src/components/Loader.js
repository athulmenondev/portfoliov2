import { motion } from 'framer-motion';

const loaderVariants = {
  initial: { opacity: 1 },
  exit: {
    opacity: 0,
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
  },
};

const lineVariants = {
  initial: { opacity: 0, x: -20 },
  animate: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.1 + i * 0.35, duration: 0.4, ease: 'easeOut' },
  }),
};

const barVariants = {
  initial: { scaleX: 0 },
  animate: {
    scaleX: 1,
    transition: { duration: 1.4, ease: [0.25, 1, 0.5, 1], delay: 0.1 },
  },
};

const LINES = [
  '$ ssh athul@portfolio.dev',
  '> Authenticating...',
  '> Connected. Loading workspace',
  '> Welcome back.',
];

const Loader = () => {
  return (
    <motion.div
      className="loader"
      variants={loaderVariants}
      initial="initial"
      animate="initial"
      exit="exit"
    >
      <div className="loader-terminal">
        {LINES.map((line, i) => (
          <motion.div
            key={i}
            className="loader-line"
            custom={i}
            variants={lineVariants}
            initial="initial"
            animate="animate"
          >
            {line}
            {i === 2 && <span className="loader-cursor-blink">▋</span>}
          </motion.div>
        ))}
      </div>
      <div className="loader-bar-wrap">
        <motion.div
          className="loader-bar"
          variants={barVariants}
          initial="initial"
          animate="animate"
          style={{ transformOrigin: 'left' }}
        />
      </div>
    </motion.div>
  );
};

export default Loader;
