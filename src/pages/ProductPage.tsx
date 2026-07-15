import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  ChevronLeft,
  Truck,
  RefreshCw,
  Shield,
  Check,
} from 'lucide-react';
import { getProductById, getRelatedProducts } from '../data/catalog';
import { useStore } from '../store/StoreContext';
import { useRouter } from '../store/RouterContext';
import { formatPrice, cn } from '../lib/utils';
import ProductCard from '../components/ProductCard';

interface Props {
  id: string;
}

export default function ProductPage({ id }: Props) {
  const product = getProductById(id);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const { navigate } = useRouter();

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(product?.sizes[0] ?? '');
  const [color, setColor] = useState(product?.colors[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-24">
        <div className="text-center">
          <p className="font-display text-3xl text-sand-50">Product not found</p>
          <button onClick={() => navigate({ name: 'shop' })} className="btn-gold mt-6">
            Back to shop
          </button>
        </div>
      </div>
    );
  }

  const wished = isWishlisted(product.id);
  const related = getRelatedProducts(product.id);

  const handleAdd = () => {
    addToCart(product, { size, color, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="pt-24">
      {/* Breadcrumb */}
      <div className="section-shell py-6">
        <button
          onClick={() => navigate({ name: 'shop' })}
          className="flex items-center gap-2 text-xs font-light uppercase tracking-[0.2em] text-sand-400/60 transition-colors hover:text-gold-300"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to collection
        </button>
      </div>

      <div className="section-shell grid gap-12 pb-24 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            key={activeImage}
            initial={{ opacity: 0.3, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.06]"
          >
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.badge && (
              <span className="absolute left-5 top-5 rounded-full bg-ink-950/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold-300 backdrop-blur-md">
                {product.badge}
              </span>
            )}
          </motion.div>

          {/* Thumbnails */}
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={cn(
                  'relative aspect-square w-20 overflow-hidden rounded-xl border transition-all',
                  i === activeImage
                    ? 'border-gold-400/60 ring-1 ring-gold-400/30'
                    : 'border-white/[0.06] opacity-60 hover:opacity-100',
                )}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info — sticky panel */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] uppercase tracking-[0.3em] text-gold-300/80">
              {product.categoryName}
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium leading-tight text-sand-50 md:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-4 w-4',
                      i < Math.floor(product.rating)
                        ? 'text-gold-300'
                        : 'text-white/15',
                    )}
                    fill="currentColor"
                    strokeWidth={0}
                  />
                ))}
                <span className="ml-1.5 text-sm font-medium text-sand-100">
                  {product.rating}
                </span>
              </div>
              <span className="text-sm font-light text-sand-400/50">
                {product.reviewCount} reviews
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-3xl text-sand-50">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-sand-400/50 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-6 max-w-md text-base font-light leading-relaxed text-sand-300/75">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.25em] text-sand-400/60">
                Colour
              </p>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    aria-label={`Select colour ${c}`}
                    className={cn(
                      'relative h-9 w-9 rounded-full transition-all',
                      color === c
                        ? 'ring-2 ring-gold-400 ring-offset-2 ring-offset-ink-950'
                        : 'ring-1 ring-white/15 hover:ring-white/30',
                    )}
                    style={{ backgroundColor: c }}
                  >
                    {color === c && (
                      <Check
                        className="absolute inset-0 m-auto h-4 w-4 text-white mix-blend-difference"
                        strokeWidth={2.5}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.25em] text-sand-400/60">
                Size
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={cn(
                      'rounded-full border px-5 py-2 text-sm transition-all',
                      size === s
                        ? 'border-gold-400/60 bg-gold-400/10 text-gold-300'
                        : 'border-white/10 text-sand-300/70 hover:border-white/25 hover:text-sand-50',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + add */}
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center gap-1 rounded-full border border-white/10 p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-sand-300/70 transition-colors hover:bg-white/5 hover:text-sand-50"
                >
                  <Minus className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <span className="w-8 text-center text-sm font-medium text-sand-50">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-sand-300/70 transition-colors hover:bg-white/5 hover:text-sand-50"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <button onClick={handleAdd} className="btn-gold flex-1">
                <AnimatePresence mode="wait">
                  {added ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" strokeWidth={2.5} /> Added to cart
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.5} /> Add to cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-full border transition-all',
                  wished
                    ? 'border-gold-400/60 bg-gold-400/10 text-gold-300'
                    : 'border-white/10 text-sand-300/70 hover:border-gold-400/40 hover:text-gold-300',
                )}
              >
                <Heart
                  className="h-5 w-5"
                  strokeWidth={1.5}
                  fill={wished ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* Assurances */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/[0.06] pt-8">
              {[
                { icon: Truck, label: 'Free express shipping' },
                { icon: RefreshCw, label: '30-day returns' },
                { icon: Shield, label: 'Lifetime guarantee' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <item.icon className="mx-auto h-5 w-5 text-gold-300/70" strokeWidth={1.5} />
                  <p className="mt-2 text-[11px] font-light leading-tight text-sand-400/60">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="section-shell pb-24">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-3xl font-medium text-sand-50 md:text-4xl">
              You may also <span className="gold-text italic">consider</span>
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
