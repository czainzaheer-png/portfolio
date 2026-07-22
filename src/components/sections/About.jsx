import { motion } from 'framer-motion';
import { HiOutlineDownload } from 'react-icons/hi';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { aboutMe, personalInfo } from '../../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading
        eyebrow="01 — About"
        title="The engineer behind the code."
        description="A quick look at who I am, how I got here, and where I'm headed."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
          <GlassCard delay={0}>
            <h3 className="mb-3 font-display text-lg font-semibold text-ink-hi">Summary</h3>
            <p className="leading-relaxed text-ink-mid">{aboutMe.summary}</p>
          </GlassCard>

          <GlassCard delay={0.1}>
            <h3 className="mb-3 font-display text-lg font-semibold text-ink-hi">My Journey</h3>
            <p className="leading-relaxed text-ink-mid">{aboutMe.journey}</p>
          </GlassCard>

          <GlassCard delay={0.2}>
            <h3 className="mb-3 font-display text-lg font-semibold text-ink-hi">Career Objective</h3>
            <p className="leading-relaxed text-ink-mid">{aboutMe.objective}</p>
          </GlassCard>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a href={personalInfo.resumeUrl} download className="btn-primary">
              <HiOutlineDownload size={18} />
              Download Full CV
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 gap-4 content-start">
          {aboutMe.stats.map((stat, i) => (
            <GlassCard key={stat.label} delay={i * 0.1} className="text-center" hover={true}>
              <p className="gradient-text font-display text-4xl font-bold">{stat.value}</p>
              <p className="mt-2 text-xs uppercase tracking-wide text-ink-mid">{stat.label}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
