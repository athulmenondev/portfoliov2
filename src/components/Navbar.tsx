import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-monochrome-1000/70 border-b border-monochrome-800"
    >
      <div className="text-xl font-bold tracking-tighter text-monochrome-0">
        ATHUL <span className="text-monochrome-400">.</span>
      </div>
      
      <div className="hidden md:flex gap-8 items-center">
        <a 
          href="#about" 
          className="text-sm text-monochrome-400 hover:text-monochrome-0 transition-colors duration-300"
        >
          About
        </a>
        <a 
          href="#skills" 
          className="text-sm text-monochrome-400 hover:text-monochrome-0 transition-colors duration-300"
        >
          Skills
        </a>
        <a 
          href="#projects" 
          className="text-sm text-monochrome-400 hover:text-monochrome-0 transition-colors duration-300"
        >
          Projects
        </a>
        <a 
          href="#experience"
          className="text-sm text-monochrome-400 hover:text-monochrome-0 transition-colors duration-300"
        >
          Experience
        </a>
        <a 
          href="#contact"
          className="text-sm text-monochrome-400 hover:text-monochrome-0 transition-colors duration-300"
        >
          Contact
        </a>
      </div>

      <div className="flex gap-4">
        <a href="https://github.com/athulmenondev" target="_blank" rel="noreferrer" className="p-2 hover:bg-monochrome-800 rounded-full transition-all duration-300">
          <Github size={20} className="text-monochrome-400 hover:text-monochrome-0" />
        </a>
        <a href="https://www.linkedin.com/in/athul-menon/" target="_blank" rel="noreferrer" className="p-2 hover:bg-monochrome-800 rounded-full transition-all duration-300">
          <Linkedin size={20} className="text-monochrome-400 hover:text-monochrome-0" />
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;