import { motion } from 'framer-motion';

/**
 * A glassmorphism card with an optional hover-lift effect.
 * Pass `as={motion.div}` behaviour is built in; just use like a normal div.
 */
export default function GlassCard({ children, className = '', hover = true, delay = 0, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      whileHover={hover ? { y: -6, borderColor: 'rgba(255,255,255,0.25)' } : undefined}
      className={`glass-panel p-6 sm:p-8 transition-colors duration-300 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
