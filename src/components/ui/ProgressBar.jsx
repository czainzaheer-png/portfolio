import { motion } from 'framer-motion';

/**
 * Animated horizontal progress bar for skill levels.
 * @param {string} label - skill name
 * @param {number} level - 0-100
 * @param {React.ComponentType} icon - react-icons component
 */
export default function ProgressBar({ label, level, icon: Icon }) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-medium text-ink-hi">
          {Icon && <Icon className="text-cyan" size={16} aria-hidden="true" />}
          {label}
        </span>
        <span className="font-mono text-xs text-ink-low">{level}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
          className="h-full rounded-full bg-grad-primary"
        />
      </div>
    </div>
  );
}
