import { FaAward, FaExternalLinkAlt } from 'react-icons/fa';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { certifications } from '../../data/portfolioData';

export default function Certifications() {
  if (!certifications.length) return null;

  return (
    <section id="certifications" className="section-shell">
      <SectionHeading
        eyebrow="06 — Certifications"
        title="Credentials & coursework."
        description="Certifications that back up the skills above."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <GlassCard key={cert.id} delay={(i % 3) * 0.1} className="flex flex-col">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-primary/20 text-amber">
              <FaAward size={20} />
            </div>
            <h3 className="font-display text-base font-semibold text-ink-hi">{cert.title}</h3>
            <p className="mt-1 text-sm text-cyan">{cert.issuer}</p>
            <p className="mt-1 font-mono text-xs text-ink-low">{cert.date}</p>
            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-hi hover:text-cyan"
              >
                View Credential <FaExternalLinkAlt size={11} />
              </a>
            )}
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
