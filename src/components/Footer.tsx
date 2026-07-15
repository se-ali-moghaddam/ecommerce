import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, ArrowRight, Check } from 'lucide-react';
import { useRouter, type Route } from '../store/RouterContext';

const FOOTER_COLUMNS: { title: string; links: { label: string; route: Route }[] }[] = [
  {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', route: { name: 'shop' } },
      { label: 'Fashion', route: { name: 'shop', category: 'fashion' } },
      { label: 'Electronics', route: { name: 'shop', category: 'electronics' } },
      { label: 'Accessories', route: { name: 'shop', category: 'accessories' } },
    ],
  },
  {
    title: 'Maison',
    links: [
      { label: 'Our Story', route: { name: 'home' } },
      { label: 'Craftsmanship', route: { name: 'home' } },
      { label: 'Sustainability', route: { name: 'home' } },
      { label: 'Careers', route: { name: 'home' } },
    ],
  },
  {
    title: 'Client Care',
    links: [
      { label: 'Shipping & Returns', route: { name: 'home' } },
      { label: 'Size Guide', route: { name: 'home' } },
      { label: 'Private Concierge', route: { name: 'home' } },
      { label: 'Contact Us', route: { name: 'home' } },
    ],
  },
];

export default function Footer() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-900">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-gold-400/[0.06] blur-[120px]" />

      <div className="section-shell relative py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + newsletter */}
          <div className="max-w-sm">
            <button
              onClick={() => navigate({ name: 'home' })}
              className="font-display text-3xl font-semibold tracking-[0.2em] text-sand-50"
            >
              MAISON
            </button>
            <p className="mt-5 text-sm font-light leading-relaxed text-sand-300/70">
              A curated house of objects designed to be lived with. Considered materials,
              honest craft, and a quiet belief that luxury is a feeling, not a logo.
            </p>

            <form onSubmit={subscribe} className="mt-7">
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-gold-300/70">
                Join our exclusive community
              </p>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1.5 pl-5 transition-colors focus-within:border-gold-400/50">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 bg-transparent text-sm text-sand-50 placeholder:text-sand-400/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-sheen text-ink-950 transition-transform hover:scale-105"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                  ) : (
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  )}
                </button>
              </div>
              {subscribed && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 text-xs text-gold-300"
                >
                  Welcome to the house. Check your inbox.
                </motion.p>
              )}
            </form>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-medium uppercase tracking-[0.3em] text-gold-300/70">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => navigate(link.route)}
                      className="link-underline text-sm font-light text-sand-300/70 transition-colors hover:text-sand-50"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-8 md:flex-row">
          <p className="text-xs font-light text-sand-400/50">
            © {new Date().getFullYear()} MAISON. Crafted with intention.
          </p>

          <div className="flex items-center gap-3">
            {[Instagram, Twitter, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-sand-300/70 transition-all hover:border-gold-400/50 hover:text-gold-300"
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5 text-xs font-light text-sand-400/50">
            <a href="#" className="link-underline">Privacy</a>
            <a href="#" className="link-underline">Terms</a>
            <a href="#" className="link-underline">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
