import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-display text-5xl tracking-[0.3em] text-sand-50"
      >
        MAISON
      </motion.div>
      <motion.div
        className="mt-6 h-px w-40 overflow-hidden bg-white/10"
      >
        <motion.div
          className="h-full bg-gold-sheen"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-5 text-[10px] uppercase tracking-[0.4em] text-sand-400/60"
      >
        Curating your experience
      </motion.p>
    </motion.div>
  );
}
