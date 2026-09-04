import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function Timeline({ items }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="timeline" ref={ref}>
      {(items || []).map((exp, i) => (
        <motion.div
          key={i}
          className="timeline-item"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
        >
          <div className="timeline-date">{exp.date}</div>
          <div>
            <div className="timeline-role">{exp.role}</div>
            <div className="timeline-company">{exp.company}</div>
            <div className="timeline-desc">{exp.desc}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
