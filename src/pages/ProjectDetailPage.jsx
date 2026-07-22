import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { HiOutlineLightBulb } from 'react-icons/hi';
import Badge from '../components/ui/Badge';
import GlassCard from '../components/ui/GlassCard';
import { projects } from '../data/portfolioData';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    if (project) document.title = `${project.title} | Zain Zaheer`;
  }, [project]);

  if (!project) return <Navigate to="/" replace />;

  const otherProjects = projects.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="pt-32 pb-24">
      <div className="section-shell !pt-0">
        <Link
          to="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-ink-mid transition-colors hover:text-ink-hi"
        >
          <FaArrowLeft size={13} /> Back to all projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow mb-3">{project.subtitle}</p>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-ink-hi sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-mid sm:text-lg">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <FaGithub size={16} /> View Code
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <FaExternalLinkAlt size={14} /> Live Demo
              </a>
            )}
          </div>
        </motion.div>

        {/* Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass-panel mt-12 aspect-video overflow-hidden"
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextSibling.style.display = 'flex';
            }}
          />
          <div
            className="hidden h-full w-full items-center justify-center bg-gradient-to-br from-panel2 to-panel font-display text-3xl text-ink-low"
            style={{ display: 'none' }}
          >
            {project.title}
          </div>
        </motion.div>

        {/* Content grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <GlassCard>
              <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-ink-hi">
                <FaCheckCircle className="text-cyan" /> Key Features
              </h2>
              <ul className="space-y-3">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-ink-mid">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-grad-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </GlassCard>

            <GlassCard delay={0.1}>
              <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-ink-hi">
                <HiOutlineLightBulb className="text-amber" /> Challenges &amp; Solutions
              </h2>
              <p className="leading-relaxed text-ink-mid">{project.challenges}</p>
            </GlassCard>
          </div>

          <div>
            <GlassCard>
              <h2 className="mb-4 font-display text-base font-semibold text-ink-hi">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Other projects */}
        {otherProjects.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-6 font-display text-2xl font-semibold text-ink-hi">More Projects</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherProjects.map((p) => (
                <Link
                  key={p.slug}
                  to={`/projects/${p.slug}`}
                  className="glass-panel block p-5 transition-colors hover:border-white/25"
                >
                  <p className="font-display font-semibold text-ink-hi">{p.title}</p>
                  <p className="mt-1 text-sm text-ink-mid">{p.subtitle}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
