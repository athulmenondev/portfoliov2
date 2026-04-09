import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

interface Skill {
  name: string;
  icon: React.ElementType;
  color?: string;
}

const skillList: Skill[] = [
  { name: 'React', icon: Github, color: '#61DAFB' }, // Example color
  { name: 'TypeScript', icon: Linkedin, color: '#007ACC' },
  { name: 'Tailwind CSS', icon: Mail, color: '#38BDF8' },
  { name: 'Framer Motion', icon: Github }, // No color example
  { name: 'JavaScript', icon: Linkedin },
  { name: 'HTML', icon: Mail },
  { name: 'CSS', icon: Github },
  { name: 'Node.js', icon: Linkedin },
  { name: 'Git', icon: Mail },
  { name: 'Vite', icon: Github },
];

const SkillsSection = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const cardVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section id="skills" className="relative py-32 px-6 min-h-screen flex flex-col items-center justify-center bg-monochrome-900">
      <div className="container mx-auto">
        <motion.h2 
          className="text-5xl font-bold text-monochrome-0 text-center mb-16 tracking-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Toolkit
        </motion.h2>

        <motion.div 
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-8"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {skillList.map((skill) => (
            <motion.div 
              key={skill.name}
              variants={itemVariants}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              className={twMerge(
                'flex flex-col items-center justify-center p-4 rounded-lg shadow-lg transition-all duration-300 ease-in-out cursor-pointer',
                hoveredSkill === skill.name 
                  ? 'bg-monochrome-700 shadow-xl border border-monochrome-500 scale-105'
                  : 'bg-monochrome-800 border border-monochrome-800 hover:bg-monochrome-700 hover:border-monochrome-600'
              )}
            >
              {React.createElement(skill.icon, {
                size: 40,
                color: skill.color || '#A3A3A3', // Default grey if no color specified
                className: twMerge(
                  'mb-3 transition-transform duration-300 ease-in-out',
                  hoveredSkill === skill.name ? 'scale-110' : ''
                )
              })}
              <span className={twMerge(
                "text-xs font-medium text-center transition-colors duration-300",
                hoveredSkill === skill.name ? 'text-monochrome-0' : 'text-monochrome-300'
              )}>
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;