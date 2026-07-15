import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { useRouter } from '../../store/RouterContext';
import { products } from '../../data/catalog';

const HERO_PRODUCTS = [products[0], products[3], products[4]];

export default function Hero() {
  const { navigate } = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacityText = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const yImages = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const card0 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -140]), {
    stiffness: 120,
    damping: 30,
  });
  const card1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -60]), {
    stiffness: 120,
    damping: 30,
  });
  const card2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -200]), {
    stiffness: 120,
    damping: 30,
  });
  const cardY = [card0, card1, card2];

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      {/* Ambient gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-gold-400/[0.07] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[30rem] w-[40rem] rounded-full bg-gold-700/[0.08] blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.05),transparent_60%)]" />
      </div>

      <div className="section-shell relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        {/* Left: copy */}
        <motion.div style={{ y: yText, opacity: opacityText }} className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="eyebrow"
          >
            <span className="h-px w-8 bg-gold-400/60" />
            Autumn / Winter Collection
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight text-sand-50 text-balance sm:text-6xl lg:text-7xl"
          >
            Experience Luxury
            <br />
            Shopping <span className="gold-text italic">Reimagined</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-7 max-w-md text-base font-light leading-relaxed text-sand-300/75"
          >
            A curated house of objects designed to be lived with. Considered materials,
            honest craft, and a quiet belief that luxury is a feeling — not a logo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button onClick={() => navigate({ name: 'shop' })} className="btn-gold">
              Explore Collection
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
            <button
              onClick={() => navigate({ name: 'shop' })}
              className="btn-ghost"
            >
              Shop Now
            </button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            className="mt-12 flex items-center gap-5"
          >
            <div className="flex -space-x-3">
              {[
                'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80',
                'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80',
                'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80',
                'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80',
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Customer"
                  className="h-9 w-9 rounded-full border-2 border-ink-950 object-cover"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1 text-gold-300">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                ))}
                <span className="ml-1.5 font-medium text-sand-100">4.9</span>
              </div>
              <p className="text-xs font-light text-sand-400/60">
                Loved by 12,000+ collectors
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: floating product cards */}
        <motion.div
          style={{ y: yImages }}
          className="relative h-[34rem] hidden lg:block"
        >
          {HERO_PRODUCTS.map((product, i) => {
            const positions = [
              'left-0 top-4 w-56',
              'right-4 top-0 w-52',
              'left-16 bottom-0 w-60',
            ];
            const rotations = ['-6deg', '5deg', '2deg'];
            return (
              <motion.button
                key={product.id}
                onClick={() => navigate({ name: 'product', id: product.id })}
                style={{ y: cardY[i] }}
                initial={{ opacity: 0, scale: 0.85, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.5 + i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scale: 1.04, rotate: 0, zIndex: 10 }}
                className={`absolute ${positions[i]} group`}
                data-cursor="hover"
              >
                <div
                  className="overflow-hidden rounded-2xl border border-white/10 shadow-card"
                  style={{ rotate: rotations[i] }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-gold-300/80">
                        {product.categoryName}
                      </p>
                      <p className="mt-1 font-display text-lg text-sand-50">{product.name}</p>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}

          {/* Decorative ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-400/20"
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.06]"
          />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-1.5 w-1 rounded-full bg-gold-400"
          />
        </div>
      </motion.div>
    </section>
  );
}
