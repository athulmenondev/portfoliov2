import { useEffect, useState } from 'react';
import { ArrowUp, Sun, Moon, Menu } from 'lucide-react';
import MobileNav from './MobileNav';
import { useTheme } from '../theme/ThemeContext';

const Nav = ({ data }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { isDark, toggle } = useTheme();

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
      <nav className={`nav-pill${scrolled ? ' scrolled' : ''}`} id="nav">
        <div className="nav-brand">
          {data.name.replace('_', '').replace('.', '')}<span className="accent">.dev</span>
        </div>

        <ul className="nav-links">
          {data.links.map((link) => (
            <li key={link.id} className={activeSection === link.id ? 'active' : ''}>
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
          <button
            className="theme-btn"
            onClick={toggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <MobileNav links={data.links} isDark={isDark} onToggleTheme={toggle} />
        </div>
      </nav>

      <button
        className={`scroll-top-btn ${scrolled ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        style={{
          position: 'fixed', bottom: '1.5rem', right: '1.5rem',
          width: '40px', height: '40px', borderRadius: '50%',
          background: 'var(--bg-secondary)', border: '1px solid var(--border)',
          color: 'var(--text-muted)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 200, opacity: scrolled ? 1 : 0,
          pointerEvents: scrolled ? 'auto' : 'none',
          transition: 'opacity 0.2s, color 0.15s',
        }}
      >
        <ArrowUp size={18} />
      </button>
    </>
  );
};

export default Nav;
