import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const MobileNav = ({ links, hireMe }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const routeForLink = (id) => {
    if (id === 'work') return '/work';
    if (id === 'contact') return '/contact';
    if (id === 'about') return '/about';
    return '/';
  };

  const labelClean = (label) => label.replace(/\d+\.\s*/, '');

  return (
    <>
      <button className="mobile-menu-btn" onClick={() => setOpen(true)} aria-label="Open menu">
        <span /><span /><span />
      </button>

      {open && (
        <div className="mobile-nav-overlay">
          <button className="mobile-nav-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
          <div className="mobile-nav-content">
            {links.map((link) => (
              <a
                key={link.id}
                className="mobile-nav-link"
                href={routeForLink(link.id)}
                onClick={() => setOpen(false)}
              >
                {labelClean(link.label)}
              </a>
            ))}
            <a className="mobile-nav-cta" href="mailto:athulmenon@gmail.com" onClick={() => setOpen(false)}>
              {hireMe}
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNav;
