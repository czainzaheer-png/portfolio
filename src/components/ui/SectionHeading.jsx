import { motion } from 'framer-motion';

/**
 * Consistent section heading used across the site.
 * @param {string} eyebrow - small mono label above the title (e.g. "02 — SKILLS")
 * @param {string} title - main heading text
 * @param {string} description - optional supporting paragraph
 * @param {'left'|'center'} align
 */
export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-14 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-ink-hi">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-ink-mid leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
