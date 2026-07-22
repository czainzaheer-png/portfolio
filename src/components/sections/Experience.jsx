import SectionHeading from '../ui/SectionHeading';
import Timeline from '../ui/Timeline';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import { experience } from '../../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <SectionHeading
        eyebrow="04 — Experience"
        title="Where I've applied what I've learned."
        description="Academic and project-based experience that's shaped how I build."
      />

      <Timeline
        items={experience}
        renderItem={(item) => (
          <GlassCard hover={false} className="!p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-semibold text-ink-hi">{item.role}</h3>
                <p className="text-sm text-cyan">{item.company}</p>
              </div>
              <Badge>{item.period}</Badge>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-mid">{item.description}</p>
            <ul className="mt-4 space-y-2">
              {item.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-ink-mid">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan" />
                  {h}
                </li>
              ))}
            </ul>
          </GlassCard>
        )}
      />
    </section>
  );
}
