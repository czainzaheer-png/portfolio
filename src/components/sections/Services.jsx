import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { services } from '../../data/portfolioData';

export default function Services() {
  return (
    <section id="services" className="section-shell">
      <SectionHeading
        eyebrow="07 — Services"
        title="How I can help."
        description="Whether you're a startup, a software house, or hiring for an internship — here's what I bring to the table."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <GlassCard key={service.id} delay={(i % 3) * 0.1} className="group">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-primary text-void transition-transform duration-300 group-hover:scale-110">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold text-ink-hi">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-mid">{service.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
}
