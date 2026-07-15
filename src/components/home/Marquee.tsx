import { motion } from 'framer-motion';

const ITEMS = [
  'Free worldwide shipping',
  'Lifetime repairs',
  'Carbon-neutral delivery',
  'Private concierge',
  '30-day returns',
  'Crafted in Europe',
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-ink-900/50 py-5">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center gap-12"
      >
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="text-sm font-light tracking-wide text-sand-300/50">{item}</span>
            <span className="h-1 w-1 rounded-full bg-gold-400/40" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
