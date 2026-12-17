import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useToast } from './ToastContext';

const WishlistContext = createContext(null);

const STORAGE_KEY = 'meskwanbar_wishlist_v1';
const LEGACY_STORAGE_KEY = 'nabta_wishlist_v1';

function readStoredIds() {
  if (typeof window === 'undefined') return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem(LEGACY_STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(readStoredIds);
  const { toast } = useToast();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      /* ignore storage errors */
    }
  }, [ids]);

  const isWishlisted = useCallback((productId) => ids.includes(productId), [ids]);

  const toggleWishlist = useCallback(
    (product) => {
      let added = false;
      setIds((prev) => {
        if (prev.includes(product.id)) {
          added = false;
          return prev.filter((id) => id !== product.id);
        }
        added = true;
        return [...prev, product.id];
      });
      // Determine the resulting state synchronously for the toast copy.
      const currentlySaved = ids.includes(product.id);
      toast({
        variant: currentlySaved ? 'info' : 'success',
        title: currentlySaved ? 'أُزيل من المفضلة' : 'أُضيف إلى المفضلة',
        description: currentlySaved ? product.nameAr : `احتفظنا بـ «${product.nameAr}» في قائمتك.`,
        duration: 2600,
      });
      return !currentlySaved && added !== false;
    },
    [ids, toast]
  );

  const clearWishlist = useCallback(() => setIds([]), []);

  const value = useMemo(
    () => ({ ids, count: ids.length, isWishlisted, toggleWishlist, clearWishlist }),
    [ids, isWishlisted, toggleWishlist, clearWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within a WishlistProvider');
  return ctx;
}
