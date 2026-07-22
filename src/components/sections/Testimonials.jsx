import { FaQuoteLeft } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { testimonials } from '../../data/portfolioData';

export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section id="testimonials" className="section-shell">
      <SectionHeading
        eyebrow="09 — Testimonials"
        title="What people say."
        description="Feedback from teammates and collaborators I've worked with."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <GlassCard key={t.id} delay={i * 0.1} className="relative">
            <FaQuoteLeft className="mb-4 text-2xl text-violet/40" />
            <p className="leading-relaxed text-ink-mid">&ldquo;{t.quote}&rdquo;</p>
            <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-grad-primary font-display text-sm font-semibold text-void">
                <span>{t.name.charAt(0)}</span>
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-ink-hi">{t.name}</p>
                <p className="text-xs text-ink-low">{t.role}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
