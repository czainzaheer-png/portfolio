import { motion } from 'framer-motion';

/**
 * Generic vertical timeline. Pass an array of items, each rendered with
 * `renderItem`, so it can be reused for both Experience and Education.
 */
export default function Timeline({ items, renderItem }) {
  return (
    <div className="relative">
      <div className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-violet via-cyan to-transparent sm:left-[19px]" />
      <div className="space-y-10">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative pl-10 sm:pl-14"
          >
            <span className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-void ring-4 ring-void sm:h-10 sm:w-10">
              <span className="h-3 w-3 rounded-full bg-grad-primary shadow-glow" />
            </span>
            {renderItem(item)}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
