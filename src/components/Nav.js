import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUp } from 'lucide-react';
import MobileNav from './MobileNav';

const navVariants = {
  initial: { y: -40, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 2.2 },
  },
};

const Nav = ({ data }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = data?.links?.map((l) => l.id) || [];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [data?.links]);

  return (
    <>
      <motion.nav
        id="nav"
        className={`brutal-nav${scrolled ? ' scrolled' : ''}`}
        variants={navVariants}
        initial="initial"
        animate="animate"
      >
        <div className="nav-brand">
          <span className="nav-tape">{data.name}</span>
        </div>

        <ul className="nav-links">
          {data.links.map((link) => (
            <li
              key={link.id}
              className={activeSection === link.id ? 'active' : ''}
            >
              <a
                href={`#${link.id}`}
                className={`nav-link${activeSection === link.id ? ' active' : ''}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <motion.a
            className="btn-hire"
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ y: 1 }}
          >
            {data.hireMe.replace('→', '').replace('↗', '')}
            <ArrowRight size={14} />
          </motion.a>
          <MobileNav links={data.links} hireMe={data.hireMe} />
        </div>
      </motion.nav>

      <motion.button
        className={`scroll-top-btn ${scrolled ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        whileTap={{ y: 1 }}
      >
        <ArrowUp size={20} />
      </motion.button>
    </>
  );
};

export default Nav;
