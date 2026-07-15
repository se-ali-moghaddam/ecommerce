import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { products } from '../../data/catalog';
import ProductCard from '../ProductCard';
import { useRouter } from '../../store/RouterContext';

export default function FeaturedProducts() {
  const { navigate } = useRouter();
  const featured = products.slice(0, 6);

  return (
    <section className="relative py-24 md:py-32">
      <div className="section-shell">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              <span className="h-px w-8 bg-gold-400/60" />
              The Collection
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-5 max-w-xl font-display text-4xl font-medium leading-tight text-sand-50 text-balance md:text-5xl"
            >
              Featured pieces, <span className="gold-text italic">chosen</span> for you
            </motion.h2>
          </div>

          <motion.button
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => navigate({ name: 'shop' })}
            className="group flex items-center gap-2 text-sm font-light text-sand-200/80 transition-colors hover:text-gold-300"
          >
            View all products
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 transition-all group-hover:border-gold-400/50 group-hover:bg-gold-400/10">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </motion.button>
        </div>

        {/* Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
