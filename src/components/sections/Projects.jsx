import { useState } from 'react';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from '../projects/ProjectCard';
import { projects } from '../../data/portfolioData';

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.filter((p) => p.featured);

  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="03 — Work"
        title="Featured projects."
        description="A selection of things I've built — full-stack platforms, AI tools, and coursework projects that went further than the assignment."
      />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} delay={(i % 3) * 0.1} />
        ))}
      </div>

      {!showAll && projects.length > visibleProjects.length && (
        <div className="mt-12 text-center">
          <button onClick={() => setShowAll(true)} className="btn-secondary">
            View All Projects
          </button>
        </div>
      )}
    </section>
  );
}
