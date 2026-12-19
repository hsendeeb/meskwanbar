import { ArrowLeft, Heart, Plus, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { formatNumber, formatPrice, formatRating, getDiscountPercent } from '../lib/format';
import ProductVisual from './ProductVisual';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const variant = product.variants?.[0] || null;
  const hasVariants = Boolean(product.variants?.length);
  const price = variant?.price ?? product.price;
  const compareAtPrice = variant?.compareAtPrice ?? product.compareAtPrice;
  const stock = variant?.stock ?? product.stock;
  const saved = isWishlisted(product.id);
  const discount = getDiscountPercent(price, compareAtPrice);
  const cartLabel = stock <= 0 ? `${product.nameAr} غير متوفر` : `إضافة ${product.nameAr} إلى السلة`;

  const addToCart = () => {
    addItem(product, variant, 1);
    toast({ title: 'أُضيف إلى سلتك', description: product.nameAr, duration: 2400 });
  };

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-white">
      <div className="relative">
        <Link to={`/product/${product.slug}`} aria-label={`عرض ${product.nameAr}`}>
          <ProductVisual
            src={product.imageUrl}
            alt={product.nameAr}
            className="aspect-[4/5] border-b border-line/70 bg-white"
            imageClassName="group-hover:scale-[1.035]"
          />
        </Link>
        <div className="absolute right-3 top-3 flex flex-col items-start gap-1.5">
          {product.isNew && <span className="rounded-md bg-cream px-3 py-1 text-[10px] font-bold text-teal-700">جديد</span>}
          {discount && <span className="rounded-md bg-terracotta-600 px-3 py-1 text-[10px] font-bold text-cream">خصم {formatNumber(discount)}٪</span>}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className={`absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-cream transition-colors ${saved ? 'text-terracotta-600' : 'text-charcoal hover:text-terracotta-600'}`}
          aria-label={saved ? `إزالة ${product.nameAr} من المفضلة` : `إضافة ${product.nameAr} إلى المفضلة`}
          aria-pressed={saved}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} className={saved ? 'animate-pop' : ''} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        {product.categoryNameAr && <p className="mb-1 text-[11px] font-semibold text-sage-600">{product.categoryNameAr}</p>}
        <Link to={`/product/${product.slug}`} className="block font-product text-base font-bold leading-snug transition-colors hover:text-teal-700 sm:text-xl">
          {product.nameAr}
        </Link>
        {(product.notesSummaryAr || product.shortDescriptionAr) && (
          <p className="mt-1.5 line-clamp-2 min-h-6 text-xs leading-6 text-stone-700">{product.notesSummaryAr || product.shortDescriptionAr}</p>
        )}
        {product.reviewsCount > 0 && (
          <div className="mt-2 flex items-center gap-1 text-[11px] text-stone-700">
            <Star size={13} className="fill-terracotta-400 text-terracotta-400" aria-hidden="true" />
            <span>{formatRating(product.rating)}</span>
            <span>({formatNumber(product.reviewsCount)})</span>
          </div>
        )}
        <div className="mt-3 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-sm font-extrabold text-teal-800">{formatPrice(price)}</span>
          {variant?.label && <span className="text-[11px] font-semibold text-stone-700">· {variant.label}</span>}
          {compareAtPrice > price && <del className="text-[11px] text-stone">{formatPrice(compareAtPrice)}</del>}
        </div>
        {stock <= 0 && <p className="mt-2 text-[11px] font-semibold text-terracotta-700">نفدت الكمية مؤقتاً</p>}
        <div className="mt-auto pt-3">
          <div className="flex justify-end border-t border-line/70 pt-3">
            {hasVariants ? (
              <Link
                to={`/product/${product.slug}`}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 text-xs font-extrabold text-cream transition-colors hover:bg-teal-800"
                aria-label={`عرض خيارات ${product.nameAr}`}
              >
                عرض الخيارات
                <ArrowLeft size={17} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={addToCart}
                disabled={stock <= 0}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-cream transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={cartLabel}
                title={cartLabel}
              >
                <span className="relative flex items-center justify-center" aria-hidden="true">
                  <ShoppingCart size={20} strokeWidth={1.9} />
                  <span className="absolute -left-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-cream text-teal-800 ring-2 ring-teal-700">
                    <Plus size={11} strokeWidth={2.8} />
                  </span>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
