import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '../../data/catalog';
import { useRouter } from '../../store/RouterContext';

export default function Categories() {
  const { navigate } = useRouter();

  return (
    <section className="relative py-24 md:py-32">
      <div className="section-shell">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow justify-center"
          >
            <span className="h-px w-8 bg-gold-400/60" />
            Browse by discipline
            <span className="h-px w-8 bg-gold-400/60" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl font-display text-4xl font-medium leading-tight text-sand-50 text-balance md:text-5xl"
          >
            Four houses, one <span className="gold-text italic">philosophy</span>
          </motion.h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onClick={() => navigate({ name: 'shop', category: cat.id })}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/[0.06] text-left"
              data-cursor="hover"
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent transition-opacity duration-500 group-hover:from-ink-950/95" />

              {/* Animated gold border on hover */}
              <motion.div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gold-400/0 transition-all duration-500 group-hover:ring-gold-400/40" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.25em] text-gold-300/80">
                      {cat.count} pieces
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-sand-50">{cat.name}</h3>
                    <p className="mt-1 text-xs font-light text-sand-300/60">{cat.tagline}</p>
                  </div>
                  <span className="flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-sand-50/90 text-ink-950 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
