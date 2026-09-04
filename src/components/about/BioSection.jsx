import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function BioSection({ quote, paragraphs }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div className="bio-section" ref={ref}>
      <div>
        <motion.blockquote
          className="bio-quote"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {quote}
        </motion.blockquote>
        <div className="bio-paragraphs">
          {(paragraphs || []).map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.6 }}
              dangerouslySetInnerHTML={{ __html: p }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
