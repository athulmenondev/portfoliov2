import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const MobileNav = ({ links, hireMe }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleClick = (id) => {
    setOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  return (
    <>
      <button
        className="mobile-menu-btn"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      {open && (
        <div className="mobile-nav-overlay">
          <button
            className="mobile-nav-close"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>

          <div className="mobile-nav-content">
            {links.map((link) => (
              <button
                key={link.id}
                className="mobile-nav-link"
                onClick={() => handleClick(link.id)}
              >
                <span className="mobile-nav-num">{link.num}</span>
                {link.label}
              </button>
            ))}

            <a
              className="mobile-nav-cta"
              href="#contact"
              onClick={() => setOpen(false)}
            >
              {hireMe}
            </a>

            <div className="mobile-nav-footer">@athulmenondev</div>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNav;
