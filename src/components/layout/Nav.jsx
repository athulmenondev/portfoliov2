import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MobileNav from './MobileNav';

const Nav = ({ links, hireMe, name }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState('/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    const handleRoute = () => setActivePath(window.location.pathname);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handleRoute);
    handleRoute();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handleRoute);
    };
  }, []);

  const routeForLink = (id) => {
    if (id === 'work') return '/work';
    if (id === 'contact') return '/contact';
    if (id === 'about') return '/about';
    return '/';
  };

  const labelClean = (label) => label.replace(/\d+\.\s*/, '');

  return (
    <motion.nav
      className={`nav${scrolled ? ' scrolled' : ''}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="nav-brand">{name}</div>

      <ul className="nav-links">
        {links.map((link) => (
          <li key={link.id}>
            <a
              href={routeForLink(link.id)}
              className={`nav-link${activePath === routeForLink(link.id) ? ' active' : ''}`}
            >
              {labelClean(link.label)}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-right">
        <a
          className="nav-cta"
          href="mailto:athulmenon@gmail.com"
        >
          {hireMe.replace('→', '').replace('↗', '').trim()}
          <ArrowRight size={14} />
        </a>
        <MobileNav links={links} hireMe={hireMe} />
      </div>
    </motion.nav>
  );
};

export default Nav;
