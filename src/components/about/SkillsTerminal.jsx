import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SkillsTerminal({ lines }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div className="skills-terminal" ref={ref}>
      <div className="terminal-bar">
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F56', display: 'inline-block' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E', display: 'inline-block' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27C93F', display: 'inline-block' }} />
        <span>skills.sh</span>
      </div>
      <div className="terminal-body">
        {(lines || []).map((line, i) => (
          <motion.div
            key={i}
            className="terminal-line"
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.4 }}
          >
            <div>
              <span className="terminal-prompt">$</span>{' '}
              <span className="terminal-cmd">{line.cmd}</span>
            </div>
            <div className="terminal-output">{line.out}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
