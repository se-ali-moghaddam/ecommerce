import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import type { Product, CartItem } from '../data/types';

interface StoreState {
  cart: CartItem[];
  cartOpen: boolean;
  wishlist: string[];
  addToCart: (product: Product, opts?: { size?: string; color?: string; quantity?: number }) => void;
  removeFromCart: (id: string, size: string, color: string) => void;
  updateQuantity: (id: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  cartCount: number;
  subtotal: number;
}

const StoreContext = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const addToCart = useCallback<StoreState['addToCart']>((product, opts) => {
    const size = opts?.size ?? product.sizes[0];
    const color = opts?.color ?? product.colors[0];
    const quantity = opts?.quantity ?? 1;
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.size === size && i.color === color,
      );
      if (existing) {
        return prev.map((i) =>
          i === existing ? { ...i, quantity: i.quantity + quantity } : i,
        );
      }
      return [...prev, { product, size, color, quantity }];
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback<StoreState['removeFromCart']>((id, size, color) => {
    setCart((prev) =>
      prev.filter((i) => !(i.product.id === id && i.size === size && i.color === color)),
    );
  }, []);

  const updateQuantity = useCallback<StoreState['updateQuantity']>(
    (id, size, color, quantity) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter((i) => !(i.product.id === id && i.size === size && i.color === color)),
        );
        return;
      }
      setCart((prev) =>
        prev.map((i) =>
          i.product.id === id && i.size === size && i.color === color
            ? { ...i, quantity }
            : i,
        ),
      );
    },
    [],
  );

  const clearCart = useCallback(() => setCart([]), []);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const toggleWishlist = useCallback<StoreState['toggleWishlist']>((id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]));
  }, []);

  const isWishlisted = useCallback<StoreState['isWishlisted']>(
    (id) => wishlist.includes(id),
    [wishlist],
  );

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);
  const subtotal = useMemo(
    () => cart.reduce((s, i) => s + i.product.price * i.quantity, 0),
    [cart],
  );

  const value: StoreState = {
    cart,
    cartOpen,
    wishlist,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    toggleWishlist,
    isWishlisted,
    cartCount,
    subtotal,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
