import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import ContactForm from './ContactForm';

/* ─── CONTACT ────────────────────────────────────────────────── */
const Contact = ({ data }) => {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <motion.section
      id="contact"
      ref={sectionRef}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
    >
      <div className="contact-inner">
        <motion.h2
          className="contact-heading"
          dangerouslySetInnerHTML={{ __html: data.heading }}
          initial={{ y: 40, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.9 }}
        />

        <motion.p
          className="contact-sub"
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="c-comment">{data.sub.comment1}</span><br />
          <span className="c-fn" dangerouslySetInnerHTML={{ __html: data.sub.func }}></span><br />
          <span className="c-comment">{data.sub.comment2}</span>
        </motion.p>

        <motion.div
          className="contact-actions"
          initial={{ y: 30, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <motion.a
            className="btn-primary contact-email-btn"
            href={`mailto:${data.email}`}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Mail size={18} />
            {data.email}
            <ArrowUpRight size={18} />
          </motion.a>
        </motion.div>

        <div className="contact-divider">
          <span className="contact-divider-line" />
          <span className="contact-divider-text">or send a message</span>
          <span className="contact-divider-line" />
        </div>

        <ContactForm />

        {data.links && (
          <motion.div
            className="contact-social-links"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {data.links.map((link, i) => (
              <motion.a
                key={i}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="contact-social-link"
                whileHover={{ x: 4 }}
              >
                <span>{link.title}</span>
                <span className="contact-link-meta">{link.meta}</span>
                <span>{link.arrow}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};

export default Contact;
