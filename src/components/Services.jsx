import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, Server, Cpu } from 'lucide-react';

const ICONS = {
  'Globe': <Globe size={24} />,
  'Server': <Server size={24} />,
  'Cpu': <Cpu size={24} />,
};

const cardVariants = {
  hidden: { y: 50, opacity: 0, scale: 0.96 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.15,
      duration: 1.1,
      ease: [0.25, 1, 0.5, 1],
    },
  }),
};

const Services = ({ data }) => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <div className="section-wrap" id="services" ref={sectionRef}>
      <motion.div
        className="section-top"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
      >
        <div>
          <div className="section-eyebrow">{data.eyebrow}</div>
          <h2 className="section-heading" dangerouslySetInnerHTML={{ __html: data.heading }} />
        </div>
      </motion.div>
      <div className="services-grid">
        {data.items.map((item, i) => (
          <motion.div
            key={i}
            className="service-card"
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            whileHover={{ y: -4, transition: { duration: 0.3 } }}
          >
            <motion.div
              className="service-icon"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {ICONS[item.icon] || item.icon}
            </motion.div>
            <h3 className="service-title">{item.title}</h3>
            <p className="service-desc">{item.desc}</p>
            <ul className="service-skills">
              {item.skills.map((skill, j) => (
                <motion.li
                  key={j}
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.15 + j * 0.06, duration: 0.4 }}
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;
