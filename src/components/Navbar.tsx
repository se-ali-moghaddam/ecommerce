import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, User, Menu, X, Heart } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { useRouter, type Route } from '../store/RouterContext';
import { cn } from '../lib/utils';

const NAV_LINKS: { label: string; route: Route }[] = [
  { label: 'Home', route: { name: 'home' } },
  { label: 'Shop', route: { name: 'shop' } },
  { label: 'Fashion', route: { name: 'shop', category: 'fashion' } },
  { label: 'Accessories', route: { name: 'shop', category: 'accessories' } },
  { label: 'Lifestyle', route: { name: 'shop', category: 'lifestyle' } },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, openCart, wishlist } = useStore();
  const { route, navigate } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [route]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            'transition-all duration-500',
            scrolled
              ? 'glass border-b border-white/[0.06] py-3'
              : 'border-b border-transparent py-5',
          )}
        >
          <nav className="section-shell flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => navigate({ name: 'home' })}
              className="group flex items-center gap-2"
              aria-label="MAISON home"
            >
              <span className="font-display text-2xl font-semibold tracking-[0.2em] text-sand-50 transition-colors group-hover:text-gold-300">
                MAISON
              </span>
              <span className="hidden h-1.5 w-1.5 rounded-full bg-gold-400 transition-transform group-hover:scale-150 sm:block" />
            </button>

            {/* Desktop links */}
            <div className="hidden items-center gap-9 lg:flex">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => navigate(link.route)}
                  className="link-underline text-sm font-light tracking-wide text-sand-200/90 transition-colors hover:text-sand-50"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1.5 sm:gap-3">
              <button
                onClick={() => setSearchOpen((s) => !s)}
                aria-label="Search"
                className="rounded-full p-2.5 text-sand-200/80 transition-colors hover:bg-white/[0.05] hover:text-sand-50"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>

              <button
                aria-label="Wishlist"
                onClick={() => navigate({ name: 'shop' })}
                className="relative hidden rounded-full p-2.5 text-sand-200/80 transition-colors hover:bg-white/[0.05] hover:text-sand-50 sm:block"
              >
                <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
                {wishlist.length > 0 && (
                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-gold-400" />
                )}
              </button>

              <button
                aria-label="Account"
                className="hidden rounded-full p-2.5 text-sand-200/80 transition-colors hover:bg-white/[0.05] hover:text-sand-50 sm:block"
              >
                <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
              </button>

              <button
                onClick={openCart}
                aria-label="Cart"
                className="relative rounded-full p-2.5 text-sand-200/80 transition-colors hover:bg-white/[0.05] hover:text-sand-50"
              >
                <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', damping: 15, stiffness: 400 }}
                      className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold-400 text-[9px] font-bold text-ink-950"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Menu"
                className="rounded-full p-2.5 text-sand-200/80 transition-colors hover:bg-white/[0.05] hover:text-sand-50 lg:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </nav>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden glass border-b border-white/[0.06]"
            >
              <div className="section-shell flex items-center gap-3 py-4">
                <Search className="h-5 w-5 text-gold-300/70" strokeWidth={1.5} />
                <input
                  autoFocus
                  placeholder="Search the collection…"
                  className="flex-1 bg-transparent text-lg font-light text-sand-50 placeholder:text-sand-400/40 focus:outline-none"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-sand-400/60 hover:text-sand-50"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink-950/80 backdrop-blur-xl"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-ink-900 p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl tracking-[0.2em] text-sand-50">MAISON</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full p-2 text-sand-200/80 hover:text-sand-50"
                >
                  <X className="h-6 w-6" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-12 flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    onClick={() => navigate(link.route)}
                    className="border-b border-white/[0.06] py-4 text-left font-display text-2xl text-sand-100 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-3 text-sm text-sand-300/70">
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold-300/70">Contact</p>
                <a href="mailto:concierge@maison.studio" className="link-underline w-fit">
                  concierge@maison.studio
                </a>
                <p>+1 (212) 555-0148</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
