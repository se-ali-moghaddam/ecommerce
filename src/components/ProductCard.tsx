import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Plus } from 'lucide-react';
import type { Product } from '../data/types';
import { useStore } from '../store/StoreContext';
import { useRouter } from '../store/RouterContext';
import { formatPrice, cn } from '../lib/utils';

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const { navigate } = useRouter();
  const wished = isWishlisted(product.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col"
    >
      <div
        className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-800"
        data-cursor="hover"
      >
        {/* Image */}
        <button
          onClick={() => navigate({ name: 'product', id: product.id })}
          className="relative block aspect-[4/5] w-full overflow-hidden"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-90" />

          {/* Badge */}
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-ink-950/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-300 backdrop-blur-md">
              {product.badge}
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label="Toggle wishlist"
            className={cn(
              'absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all',
              wished
                ? 'bg-gold-400 text-ink-950'
                : 'bg-ink-950/50 text-sand-200/80 hover:bg-ink-950/70 hover:text-sand-50',
            )}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.5}
              fill={wished ? 'currentColor' : 'none'}
            />
          </button>
        </button>

        {/* Quick add */}
        <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => addToCart(product)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-sand-50/95 py-3 text-sm font-medium text-ink-950 backdrop-blur transition-colors hover:bg-gold-300"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
            Quick add
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <button
            onClick={() => navigate({ name: 'product', id: product.id })}
            className="block truncate text-left font-display text-lg text-sand-50 transition-colors hover:text-gold-300"
          >
            {product.name}
          </button>
          <p className="mt-0.5 text-xs font-light uppercase tracking-[0.15em] text-sand-400/60">
            {product.categoryName}
          </p>
        </div>
        <div className="flex items-center gap-1 text-xs text-gold-300">
          <Star className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
          <span className="font-medium">{product.rating}</span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-medium text-sand-100">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-sand-400/50 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
        <button
          onClick={() => addToCart(product)}
          aria-label="Add to cart"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-sand-300/70 transition-all hover:border-gold-400/50 hover:text-gold-300"
        >
          <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </motion.article>
  );
}
