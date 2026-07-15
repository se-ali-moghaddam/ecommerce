import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useStore } from '../store/StoreContext';
import { useRouter } from '../store/RouterContext';
import { formatPrice } from '../lib/utils';

const SHIPPING_THRESHOLD = 250;
const FREE_SHIPPING = true;

export default function CartDrawer() {
  const { cart, cartOpen, closeCart, updateQuantity, removeFromCart, subtotal, cartCount } =
    useStore();
  const { navigate } = useRouter();

  const shipping = subtotal > 0 && subtotal < SHIPPING_THRESHOLD ? 25 : 0;
  const total = subtotal + shipping;
  const progress = Math.min((subtotal / SHIPPING_THRESHOLD) * 100, 100);

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80]"
        >
          <div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
            onClick={closeCart}
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ink-900"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-gold-300" strokeWidth={1.5} />
                <h2 className="font-display text-xl text-sand-50">
                  Your Cart
                </h2>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-sand-300/70">
                  {cartCount}
                </span>
              </div>
              <button
                onClick={closeCart}
                aria-label="Close cart"
                className="rounded-full p-2 text-sand-300/70 transition-colors hover:bg-white/5 hover:text-sand-50"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {cart.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-1 flex-col items-center justify-center px-6 text-center"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]"
                >
                  <ShoppingBag className="h-8 w-8 text-sand-400/40" strokeWidth={1} />
                </motion.div>
                <p className="mt-6 font-display text-2xl text-sand-50">Your cart is empty</p>
                <p className="mt-2 text-sm font-light text-sand-400/60">
                  Discover pieces worth keeping.
                </p>
                <button
                  onClick={() => {
                    closeCart();
                    navigate({ name: 'shop' });
                  }}
                  className="btn-gold mt-7"
                >
                  Explore collection <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </button>
              </motion.div>
            ) : (
              <>
                {/* Free shipping progress */}
                <div className="border-b border-white/[0.06] px-6 py-4">
                  {subtotal < SHIPPING_THRESHOLD ? (
                    <p className="text-xs font-light text-sand-300/70">
                      Add{' '}
                      <span className="font-medium text-gold-300">
                        {formatPrice(SHIPPING_THRESHOLD - subtotal)}
                      </span>{' '}
                      more for free express shipping
                    </p>
                  ) : (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-gold-300">
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                      You've unlocked free express shipping
                    </p>
                  )}
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full bg-gold-sheen"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}-${item.color}`}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4 border-b border-white/[0.04] py-4"
                      >
                        <button
                          onClick={() => {
                            closeCart();
                            navigate({ name: 'product', id: item.product.id });
                          }}
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-white/[0.06]"
                        >
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </button>

                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-base text-sand-50">
                                {item.product.name}
                              </p>
                              <p className="mt-0.5 text-xs font-light text-sand-400/60">
                                {item.product.categoryName} · {item.size}
                              </p>
                              <div className="mt-1.5 flex items-center gap-1.5">
                                <span
                                  className="h-3 w-3 rounded-full border border-white/20"
                                  style={{ backgroundColor: item.color }}
                                />
                              </div>
                            </div>
                            <button
                              onClick={() =>
                                removeFromCart(item.product.id, item.size, item.color)
                              }
                              aria-label="Remove item"
                              className="text-sand-400/40 transition-colors hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>

                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center gap-1 rounded-full border border-white/10 p-0.5">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.color,
                                    item.quantity - 1,
                                  )
                                }
                                aria-label="Decrease"
                                className="flex h-7 w-7 items-center justify-center rounded-full text-sand-300/70 hover:bg-white/5 hover:text-sand-50"
                              >
                                <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                              <span className="w-7 text-center text-sm font-medium text-sand-50">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.size,
                                    item.color,
                                    item.quantity + 1,
                                  )
                                }
                                aria-label="Increase"
                                className="flex h-7 w-7 items-center justify-center rounded-full text-sand-300/70 hover:bg-white/5 hover:text-sand-50"
                              >
                                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                              </button>
                            </div>
                            <span className="text-sm font-medium text-sand-100">
                              {formatPrice(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Summary */}
                <div className="border-t border-white/[0.06] px-6 py-5">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between font-light text-sand-300/70">
                      <span>Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between font-light text-sand-300/70">
                      <span>Shipping</span>
                      <span>
                        {shipping === 0 ? (
                          <span className="text-gold-300">Free</span>
                        ) : (
                          formatPrice(shipping)
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-white/[0.06] pt-3 font-medium text-sand-50">
                      <span>Total</span>
                      <span className="font-display text-lg">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <button className="btn-gold mt-5 w-full">
                    Checkout <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                  <p className="mt-3 text-center text-xs font-light text-sand-400/40">
                    Secure checkout · {FREE_SHIPPING && 'Free returns within 30 days'}
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
