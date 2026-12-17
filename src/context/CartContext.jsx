import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST } from '../lib/constants';

const CartContext = createContext(null);

const STORAGE_KEY = 'meskwanbar_cart_v1';
const LEGACY_STORAGE_KEY = 'nabta_cart_v1';

/** Read and sanitize a persisted cart from localStorage. */
function readStoredCart() {
  if (typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem(LEGACY_STORAGE_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item) =>
          item &&
          typeof item.key === 'string' &&
          typeof item.productId === 'string' &&
          typeof item.price === 'number' &&
          typeof item.quantity === 'number' &&
          item.quantity > 0
      )
      .map((item) => ({ ...item, quantity: Math.max(1, Math.min(99, Math.floor(item.quantity))) }));
  } catch {
    return [];
  }
}

/** Build a cart line from a product + selected variant (matches the future cart_items table). */
function buildLine(product, variant, quantity) {
  const v = variant || product.variants?.[0] || {
    id: 'default',
    label: '',
    price: product.price,
    compareAtPrice: product.compareAtPrice ?? null,
    stock: product.stock,
  };
  const stock = Math.max(0, Math.min(v.stock ?? product.stock ?? 99, 99));
  return {
    key: `${product.id}::${v.id}`,
    productId: product.id,
    variantId: v.id,
    slug: product.slug,
    nameAr: product.nameAr,
    variantLabel: v.label || '',
    notesSummaryAr: product.notesSummaryAr || product.shortDescriptionAr || '',
    price: Number(v.price),
    compareAtPrice: v.compareAtPrice ? Number(v.compareAtPrice) : null,
    imageUrl: product.imageUrl,
    quantity: Math.max(1, Math.min(quantity, Math.max(1, stock))),
    stock,
  };
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedKey, setLastAddedKey] = useState(null);

  // Persist every change (until Supabase cart_items sync replaces this).
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable (private mode) — cart still works in memory */
    }
  }, [items]);

  const addItem = useCallback((product, variant = null, quantity = 1) => {
    const line = buildLine(product, variant, quantity);
    setItems((prev) => {
      const existing = prev.find((item) => item.key === line.key);
      if (existing) {
        return prev.map((item) =>
          item.key === line.key
            ? { ...item, quantity: Math.min(item.quantity + line.quantity, Math.max(1, line.stock)) }
            : item
        );
      }
      return [...prev, line];
    });
    setLastAddedKey(line.key);
    return line;
  }, []);

  const updateQuantity = useCallback((key, quantity) => {
    setItems((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.max(1, Math.min(Number(quantity) || 1, Math.max(1, item.stock ?? 99))) }
          : item
      )
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((open) => !open), []);

  const getItemQuantity = useCallback(
    (productId, variantId) => {
      const found = items.find((item) => item.productId === productId && item.variantId === variantId);
      return found ? found.quantity : 0;
    },
    [items]
  );

  const summary = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const compareTotal = items.reduce(
      (sum, item) => sum + (item.compareAtPrice || item.price) * item.quantity,
      0
    );
    const savings = Math.max(0, compareTotal - subtotal);
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
    const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const freeShippingProgress =
      subtotal >= FREE_SHIPPING_THRESHOLD
        ? 100
        : Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    return {
      count,
      subtotal,
      savings,
      shipping,
      total: subtotal + shipping,
      freeShippingRemaining,
      freeShippingProgress,
      qualifiesForFreeShipping: subtotal > 0 && subtotal >= FREE_SHIPPING_THRESHOLD,
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      isOpen,
      lastAddedKey,
      ...summary,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
      getItemQuantity,
    }),
    [
      items,
      isOpen,
      lastAddedKey,
      summary,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
      getItemQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
