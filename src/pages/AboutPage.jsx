import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ProfileCard from '../components/about/ProfileCard';
import BioSection from '../components/about/BioSection';
import SkillsTerminal from '../components/about/SkillsTerminal';
import Timeline from '../components/about/Timeline';

export default function AboutPage({ data }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <div className="about-page" ref={ref}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        <ProfileCard data={data.profile} info={data.info} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        <BioSection quote={data.quote} paragraphs={data.paragraphs} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <SkillsTerminal lines={data.skills?.lines} />
      </motion.div>

      {data.experience && data.experience.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          <Timeline items={data.experience} />
        </motion.div>
      )}
    </div>
  );
}
