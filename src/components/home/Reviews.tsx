import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { reviews } from '../../data/catalog';

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    const id = setInterval(() => paginate(1), 6000);
    return () => clearInterval(id);
  }, [paginate]);

  const review = reviews[index];

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* ambient */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/[0.05] blur-[120px]" />

      <div className="section-shell relative">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="eyebrow justify-center"
          >
            <span className="h-px w-8 bg-gold-400/60" />
            Words from our collectors
            <span className="h-px w-8 bg-gold-400/60" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl font-display text-4xl font-medium leading-tight text-sand-50 text-balance md:text-5xl"
          >
            A standard others <span className="gold-text italic">measure</span> against
          </motion.h2>
        </div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <Quote className="mx-auto h-10 w-10 text-gold-400/30" strokeWidth={1} />

          <div className="relative mt-8 min-h-[16rem]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={review.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-gold-300" fill="currentColor" strokeWidth={0} />
                  ))}
                </div>

                <p className="mt-6 font-display text-2xl font-medium leading-relaxed text-sand-50 text-balance md:text-3xl">
                  "{review.title}"
                </p>
                <p className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-sand-300/75">
                  {review.body}
                </p>

                <div className="mt-8 flex items-center justify-center gap-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="h-12 w-12 rounded-full border border-gold-400/30 object-cover"
                  />
                  <div className="text-left">
                    <p className="text-sm font-medium text-sand-50">{review.name}</p>
                    <p className="text-xs font-light text-sand-400/60">{review.location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              onClick={() => paginate(-1)}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sand-300/70 transition-all hover:border-gold-400/50 hover:text-gold-300"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-gold-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => paginate(1)}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sand-300/70 transition-all hover:border-gold-400/50 hover:text-gold-300"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
