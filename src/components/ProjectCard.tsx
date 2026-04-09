import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

// Types for fetched GitHub data
interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

const ProjectCard: React.FC<{ project: GitHubRepo }> = ({ project }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.a
      href={project.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className={twMerge(
        'relative block overflow-hidden rounded-lg border transition-all duration-500 
        bg-monochrome-900 border-monochrome-800 hover:border-monochrome-500 
        hover:shadow-xl cursor-pointer',
        isHovered ? 'scale-105 border-monochrome-500' : ''
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-monochrome-0 hover:text-monochrome-200 transition-colors duration-300">
            {project.name}
          </h3>
          <span className="text-sm text-monochrome-400">{project.language || 'N/A'}</span>
        </div>
        <p className="text-monochrome-300 text-sm mb-4 leading-relaxed line-clamp-3">
          {project.description || 'No description available.'}
        </p>
        <div className="flex items-center gap-4 text-monochrome-400 text-xs">
          <span className="flex items-center gap-1">
            ★ {project.stargazers_count}
          </span>
          <span>View Project →</span>
        </div>
      </div>
      {isHovered && (
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-monochrome-700/50 to-monochrome-800/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      )}
    </motion.a>
  );
};

export default ProjectCard;