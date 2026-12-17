import { ArrowLeft, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatNumber, formatPrice } from '../lib/format';
import ProductVisual from './ProductVisual';
import QuantityPicker from './QuantityPicker';

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    count,
    subtotal,
    shipping,
    total,
    freeShippingRemaining,
    freeShippingProgress,
    qualifiesForFreeShipping,
  } = useCart();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart();
      if (event.key === 'Tab') {
        const dialog = closeRef.current?.closest('[role="dialog"]');
        const focusable = dialog?.querySelectorAll('button:not([disabled]), a[href], input:not([disabled])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] animate-fade-in">
      <button type="button" className="absolute inset-0 h-full w-full cursor-default bg-charcoal/45 backdrop-blur-[2px]" onClick={closeCart} aria-label="إغلاق سلة التسوق" tabIndex={-1} />
      <aside role="dialog" aria-modal="true" aria-labelledby="cart-title" className="absolute inset-y-0 left-0 flex w-full max-w-md flex-col bg-sand shadow-lift animate-fade-up">
        <header className="flex h-20 shrink-0 items-center justify-between border-b border-line px-5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-teal-700"><ShoppingBag size={19} /></span>
            <div>
              <h2 id="cart-title" className="font-display text-2xl font-bold">سلة التسوق</h2>
              <p className="text-[11px] text-stone-700">{formatNumber(count)} {count === 1 ? 'منتج' : 'منتجات'}</p>
            </div>
          </div>
          <button ref={closeRef} type="button" className="icon-btn" onClick={closeCart} aria-label="إغلاق السلة"><X size={22} /></button>
        </header>

        {items.length > 0 ? (
          <>
            <div className="border-b border-line bg-cream px-5 py-4 sm:px-6">
              <p className="text-xs font-semibold leading-6 text-teal-800">
                {qualifiesForFreeShipping ? 'رائع! حصلت على الشحن القياسي المجاني.' : `أضف ${formatPrice(freeShippingRemaining)} لتحصل على شحن قياسي مجاني.`}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sage-100" aria-hidden="true">
                <div className="h-full origin-right rounded-full bg-sage-600 transition-transform duration-500" style={{ transform: `scaleX(${freeShippingProgress / 100})` }} />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-2 sm:px-6">
              {items.map((item) => (
                <article key={item.key} className="flex gap-4 border-b border-line py-5 last:border-0">
                  <Link to={`/product/${item.slug}`} onClick={closeCart} className="shrink-0">
                    <ProductVisual src={item.imageUrl} alt={item.nameAr} className="h-28 w-24 rounded-xl border border-line/70" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link to={`/product/${item.slug}`} onClick={closeCart} className="block font-display text-xl font-bold leading-snug hover:text-teal-700">{item.nameAr}</Link>
                        {item.variantLabel && <p className="mt-1 text-[11px] text-stone-700">{item.variantLabel}</p>}
                      </div>
                      <button type="button" onClick={() => removeItem(item.key)} className="rounded-md p-1.5 text-stone transition-colors hover:bg-terracotta-50 hover:text-terracotta-700" aria-label={`حذف ${item.nameAr} من السلة`}><Trash2 size={16} /></button>
                    </div>
                    <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                      <QuantityPicker small value={item.quantity} max={Math.max(1, item.stock ?? 99)} onChange={(quantity) => updateQuantity(item.key, quantity)} />
                      <span className="text-sm font-extrabold text-teal-800">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <footer className="shrink-0 border-t border-line bg-cream px-5 pb-6 pt-5 sm:px-6">
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between gap-4"><dt className="text-stone-700">المجموع الفرعي</dt><dd className="font-bold">{formatPrice(subtotal)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-stone-700">الشحن القياسي</dt><dd className="font-bold">{shipping === 0 ? 'مجاني' : formatPrice(shipping)}</dd></div>
                <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3 text-base"><dt className="font-bold">الإجمالي</dt><dd className="font-extrabold text-teal-800">{formatPrice(total)}</dd></div>
              </dl>
              <Link to="/checkout" onClick={closeCart} className="btn-primary btn-lg mt-5 w-full">إتمام الطلب <ArrowLeft size={18} /></Link>
              <p className="mt-3 text-center text-[10px] text-stone-700">الأسعار شاملة ضريبة القيمة المضافة</p>
            </footer>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-100 text-sage-600"><ShoppingBag size={30} strokeWidth={1.3} /></span>
            <h3 className="mt-6 text-3xl font-bold">سلتك تنتظر اختياراتك</h3>
            <p className="mt-3 max-w-xs text-sm leading-7 text-stone-700">اكتشف ما يناسب طقوسك اليومية، واحفظه هنا حتى تكون جاهزاً.</p>
            <Link to="/shop" onClick={closeCart} className="btn-primary btn-md mt-7">تصفح المتجر <ArrowLeft size={17} /></Link>
          </div>
        )}
      </aside>
    </div>
  );
}
