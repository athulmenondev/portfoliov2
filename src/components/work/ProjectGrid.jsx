import ProjectCard from './ProjectCard';

export default function ProjectGrid({ projects }) {
  return (
    <div className="project-grid">
      {projects.map((project, i) => (
        <ProjectCard key={i} project={project} index={i} />
      ))}
    </div>
  );
}
