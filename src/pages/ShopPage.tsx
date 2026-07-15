import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { products, categories } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import { cn } from '../lib/utils';

interface Props {
  category?: string;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export default function ShopPage({ category }: Props) {
  const [active, setActive] = useState<string | undefined>(category);
  const [sort, setSort] = useState<SortKey>('featured');

  const filtered = useMemo(() => {
    let list = active ? products.filter((p) => p.category === active) : products;
    list = [...list];
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [active, sort]);

  const tabs = [{ id: undefined as string | undefined, name: 'All' }, ...categories.map((c) => ({ id: c.id, name: c.name }))];

  return (
    <div className="pt-28">
      {/* Header */}
      <div className="section-shell py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">
            <span className="h-px w-8 bg-gold-400/60" />
            The Collection
          </p>
          <h1 className="mt-4 font-display text-5xl font-medium text-sand-50 md:text-6xl">
            Shop the <span className="gold-text italic">house</span>
          </h1>
          <p className="mt-4 max-w-md text-base font-light text-sand-300/70">
            Every piece is selected for the way it ages, the way it feels, and the way it earns its place.
          </p>
        </motion.div>
      </div>

      {/* Filter bar */}
      <div className="section-shell sticky top-20 z-30 -mx-6 px-6 py-4 backdrop-blur-xl md:-mx-10 md:px-10">
        <div className="flex flex-col gap-4 border-y border-white/[0.06] py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.name}
                onClick={() => setActive(tab.id)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm transition-all',
                  active === tab.id
                    ? 'bg-gold-400 text-ink-950'
                    : 'text-sand-300/70 hover:bg-white/5 hover:text-sand-50',
                )}
              >
                {tab.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-light text-sand-400/50">
              {filtered.length} pieces
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-full border border-white/10 bg-ink-800 px-4 py-2 text-sm text-sand-200 focus:border-gold-400/50 focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="section-shell py-12">
        <motion.div
          layout
          className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
