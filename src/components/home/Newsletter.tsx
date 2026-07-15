import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 4000);
  };

  return (
    <section className="relative py-24 md:py-32">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-800/60 px-6 py-16 text-center backdrop-blur-xl md:px-16 md:py-24">
          {/* ambient */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-gold-400/[0.08] blur-[100px]" />
            <div className="absolute bottom-0 left-0 h-60 w-80 rounded-full bg-gold-700/[0.1] blur-[90px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/[0.06] px-4 py-1.5 text-[11px] uppercase tracking-[0.25em] text-gold-300">
              <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
              Members only
            </span>

            <h2 className="mx-auto mt-7 max-w-2xl font-display text-4xl font-medium leading-tight text-sand-50 text-balance md:text-5xl">
              Join our exclusive <span className="gold-text italic">community</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-base font-light leading-relaxed text-sand-300/70">
              Early access to new arrivals, private events, and the occasional letter
              on craft. No noise — only the things worth knowing.
            </p>

            <form onSubmit={submit} className="mx-auto mt-9 flex max-w-md items-center gap-2 rounded-full border border-white/10 bg-ink-950/50 p-1.5 pl-6 transition-colors focus-within:border-gold-400/50">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 bg-transparent text-sm text-sand-50 placeholder:text-sand-400/40 focus:outline-none"
              />
              <button
                type="submit"
                className="flex items-center gap-2 rounded-full bg-gold-sheen px-5 py-2.5 text-sm font-medium text-ink-950 transition-transform hover:scale-105"
              >
                <AnimatePresence mode="wait">
                  {done ? (
                    <motion.span
                      key="done"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" strokeWidth={2.5} /> Subscribed
                    </motion.span>
                  ) : (
                    <motion.span
                      key="sub"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      Subscribe <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </form>
            <p className="mt-4 text-xs font-light text-sand-400/40">
              By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
