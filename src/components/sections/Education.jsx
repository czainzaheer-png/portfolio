import SectionHeading from '../ui/SectionHeading';
import Timeline from '../ui/Timeline';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import { education } from '../../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section-shell">
      <SectionHeading
        eyebrow="05 — Education"
        title="Academic background."
        description="Formal education and the milestones along the way."
      />

      <Timeline
        items={education}
        renderItem={(item) => (
          <GlassCard hover={false} className="!p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-ink-hi">{item.degree}</h3>
                <p className="text-sm text-cyan">{item.institution}</p>
              </div>
              <Badge>{item.period}</Badge>
            </div>
            <p className="mt-3 text-sm text-ink-mid">
              CGPA: <span className="font-mono text-ink-hi">{item.cgpa}</span>
            </p>
            <ul className="mt-4 space-y-2">
              {item.achievements.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm text-ink-mid">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-violet-light" />
                  {a}
                </li>
              ))}
            </ul>
          </GlassCard>
        )}
      />
    </section>
  );
}
