import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './components/ProjectCard';

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
}

const ProjectsSection = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // IMPORTANT: Replace 'athulmenondev' with the actual GitHub username
        const username = 'athulmenondev'; 
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        if (!response.ok) {
          throw new Error(`GitHub API error: ${response.statusText}`);
        }
        const data: GitHubRepo[] = await response.json();
        // Filter out pinned repos or specific ones if needed, e.g., exclude forks or private repos
        // For now, taking the first 6 updated repos
        setRepos(data.slice(0, 6));
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unknown error occurred');
        }
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="relative py-20 px-6 bg-monochrome-950 min-h-screen flex flex-col items-center justify-center">
      <div className="container mx-auto">
        <motion.h2 
          className="text-5xl font-bold text-monochrome-0 text-center mb-16 tracking-tight"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Projects
        </motion.h2>

        {loading && (
          <div className="flex justify-center items-center h-64">
            <p className="text-monochrome-400">Loading projects...</p>
            {/* Add a spinner component here later */}
          </div>
        )}

        {error && (
          <div className="flex justify-center items-center h-64 bg-red-500/10 border border-red-500/30 rounded-md p-4">
            <p className="text-red-400">Error loading projects: {error}</p>
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <div className="flex justify-center items-center h-64">
            <p className="text-monochrome-400">No projects found. Add some to your GitHub!</p>
          </div>
        )}

        {!loading && !error && repos.length > 0 && (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden" 
            animate="visible" 
            variants={{ 
              visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.4 } }, 
              hidden: { opacity: 0 } 
            }}
          >
            {repos.map((repo) => (
              <ProjectCard key={repo.id} project={repo} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;