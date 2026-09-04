import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ContactForm from '../components/contact/ContactForm';
import SocialLinks from '../components/contact/SocialLinks';

export default function ContactPage({ data }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <div className="contact-page" ref={ref}>
      <motion.h1
        className="contact-heading"
        dangerouslySetInnerHTML={{ __html: data.heading }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.p
        className="contact-sub"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <span>{data.sub?.comment1}</span><br />
        <span style={{ color: 'var(--accent)' }}>{data.sub?.func}</span><br />
        <span style={{ opacity: 0.6 }}>{data.sub?.comment2}</span>
      </motion.p>

      <motion.a
        className="contact-email-btn"
        href={`mailto:${data.email}`}
        initial={{ opacity: 0, y: 15 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {data.email} →
      </motion.a>

      <div className="contact-divider">or send a message</div>

      <ContactForm email={data.email} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <SocialLinks links={data.links} />
      </motion.div>
    </div>
  );
}
