import { Github, Linkedin, Instagram } from 'lucide-react';

const SOCIAL_ICONS = {
  github: <Github size={16} />,
  linkedin: <Linkedin size={16} />,
  instagram: <Instagram size={16} />,
};

const Footer = ({ data }) => {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-copy">{data.name}</div>
        <div className="footer-built" dangerouslySetInnerHTML={{ __html: data.builtWith }} />
        <div className="footer-socials">
          <a href="https://github.com/athulmenondev" target="_blank" rel="noreferrer"
            className="footer-social-link" aria-label="GitHub">
            <Github size={16} />
          </a>
          <a href="https://www.linkedin.com/in/athul-s-menon-a22857296/" target="_blank" rel="noreferrer"
            className="footer-social-link" aria-label="LinkedIn">
            <Linkedin size={16} />
          </a>
          <a href="https://www.instagram.com/linuxid_/" target="_blank" rel="noreferrer"
            className="footer-social-link" aria-label="Instagram">
            <Instagram size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
