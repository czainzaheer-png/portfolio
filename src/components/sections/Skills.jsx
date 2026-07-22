import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import ProgressBar from '../ui/ProgressBar';
import { skillCategories } from '../../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeading
        eyebrow="02 — Skills"
        title="My technical toolkit."
        description="Technologies I use to design, build, and ship software — from the language layer up to the cloud."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category, i) => (
          <GlassCard key={category.id} delay={(i % 3) * 0.1}>
            <h3 className="mb-6 font-display text-base font-semibold text-ink-hi">
              {category.title}
            </h3>
            {category.skills.map((skill) => (
              <ProgressBar key={skill.name} label={skill.name} level={skill.level} icon={skill.icon} />
            ))}
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
