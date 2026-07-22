import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-void"
        >
          <div className="font-mono text-sm tracking-[0.3em] text-ink-mid">
            <span className="text-cyan">$</span> booting_portfolio<span className="animate-pulse-slow">_</span>
          </div>
          <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full w-full bg-grad-primary"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
