import { motion } from 'framer-motion';

/* ─── FOOTER ─────────────────────────────────────────────────── */
const Footer = ({ data }) => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
    >
      <div className="footer-top">
        <motion.div
          className="footer-brand"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.8 }}
        >
          athul<span style={{ color: 'var(--orange)' }}>.dev</span>
        </motion.div>
        <div className="footer-grid">
          <motion.div
            className="footer-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            <h4>Socials</h4>
            <ul>
              <li><a href="https://github.com/athulmenondev" target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href="https://www.linkedin.com/in/athul-s-menon-a22857296/" target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="https://www.instagram.com/linuxid_/" target="_blank" rel="noreferrer">Instagram</a></li>
            </ul>
          </motion.div>
          <motion.div
            className="footer-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.32, duration: 0.7 }}
          >
            <h4>Menu</h4>
            <ul>
              <li><a href="#work">Work</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
            </ul>
          </motion.div>
          <motion.div
            className="footer-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.39, duration: 0.7 }}
          >
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:athulmenon@gmail.com">Email Me</a></li>
            </ul>
          </motion.div>
        </div>
      </div>
      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <div className="fb-left">
          {data.name} | All rights reserved.
        </div>
        <div className="fb-right" dangerouslySetInnerHTML={{ __html: data.builtWith }} />
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
