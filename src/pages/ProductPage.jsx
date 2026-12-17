import { ArrowLeft, ArrowRight, Check, ChevronDown, Heart, Leaf, LoaderCircle, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import ProductVisual from '../components/ProductVisual';
import QuantityPicker from '../components/QuantityPicker';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useWishlist } from '../context/WishlistContext';
import { formatNumber, formatPrice, formatRating, getDiscountPercent } from '../lib/format';
import { getProductBySlug, getRelatedProducts, isLiveBackend } from '../services/api';

export default function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(isLiveBackend);
  const [error, setError] = useState('');
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const { addItem } = useCart();
  const { toast } = useToast();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const loadProduct = useCallback(async () => {
    setProduct(null);
    setRelated([]);
    setError('');
    if (!isLiveBackend) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const result = await getProductBySlug(slug);
      setProduct(result);
      if (result) setRelated(await getRelatedProducts(result, 4));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => { loadProduct(); }, [loadProduct]);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants?.[0] || null);
    setQuantity(1);
    setActiveImage(product.imageUrl || product.gallery?.[0] || '');
    document.title = `${product.nameAr} | مسك و عنبر`;
    return () => { document.title = 'مسك و عنبر | عطور وصابون طبيعي مصنوع يدوياً'; };
  }, [product]);

  if (loading) {
    return (
      <section className="container py-12 sm:py-20" aria-busy="true" aria-label="جارٍ تحميل تفاصيل المنتج">
        <div className="mb-10 flex items-center gap-2 text-sm text-stone-700"><LoaderCircle size={17} className="animate-spin" /> نحضر تفاصيل المنتج...</div>
        <div className="grid animate-pulse gap-10 lg:grid-cols-2 lg:gap-16"><div className="aspect-[4/5] rounded-4xl bg-sage-100" /><div className="space-y-5 py-8"><div className="h-4 w-24 rounded-full bg-sand-300" /><div className="h-14 w-3/4 rounded-full bg-sage-100" /><div className="h-4 w-full rounded-full bg-sand-300" /><div className="h-4 w-2/3 rounded-full bg-sand-300" /><div className="h-12 w-40 rounded-full bg-sage-100" /></div></div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center" role="alert">
        <h1 className="text-4xl font-bold">تعذّر تحميل المنتج</h1><p className="mt-4 text-sm text-stone-700">{error}</p>
        <button type="button" onClick={loadProduct} className="btn-primary btn-md mt-7"><RotateCcw size={17} /> حاول مرة أخرى</button>
      </section>
    );
  }

  if (!product) {
    const needsBackend = !isLiveBackend;
    return (
      <section className="container flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-100 text-teal-700"><Leaf size={32} strokeWidth={1.3} /></span>
        <h1 className="mt-6 text-4xl font-bold sm:text-5xl">{needsBackend ? 'تفاصيل منتجاتك تظهر هنا' : 'لم نعثر على هذا المنتج'}</h1>
        <p className="mt-4 max-w-lg text-sm leading-8 text-stone-700">{needsBackend ? 'اربط Supabase وأضف بيانات المنتج، بما فيها الرابط slug، ثم افتح هذا المسار مجدداً.' : 'ربما تم تغيير رابط المنتج أو لم يعد متاحاً. يمكنك استكشاف بقية المجموعة.'}</p>
        <Link to="/shop" className="btn-primary btn-md mt-7">العودة إلى المتجر <ArrowLeft size={17} /></Link>
      </section>
    );
  }

  const price = selectedVariant?.price ?? product.price;
  const compareAtPrice = selectedVariant?.compareAtPrice ?? product.compareAtPrice;
  const stock = selectedVariant?.stock ?? product.stock;
  const discount = getDiscountPercent(price, compareAtPrice);
  const saved = isWishlisted(product.id);
  const gallery = [...new Set([product.imageUrl, ...(product.gallery || [])].filter(Boolean))];

  const addToCart = () => {
    addItem(product, selectedVariant, quantity);
    toast({ title: 'أُضيف إلى سلتك', description: `${product.nameAr}${selectedVariant?.label ? ` — ${selectedVariant.label}` : ''}`, duration: 2400 });
  };

  return (
    <>
      <section className="container py-8 sm:py-12">
        <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs text-stone-700" aria-label="مسار التنقل">
          <Link to="/" className="hover:text-teal-700">الرئيسية</Link><ArrowLeft size={13} />
          <Link to="/shop" className="hover:text-teal-700">المتجر</Link><ArrowLeft size={13} />
          {product.categoryNameAr && <><Link to={`/shop?category=${encodeURIComponent(product.categorySlug)}`} className="hover:text-teal-700">{product.categoryNameAr}</Link><ArrowLeft size={13} /></>}
          <span className="text-teal-800">{product.nameAr}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <ProductVisual src={activeImage} alt={product.nameAr} className="aspect-[4/5] rounded-4xl border border-line" imageClassName="hover:scale-[1.02]" />
            {gallery.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2" aria-label="صور المنتج">
                {gallery.map((image, index) => <button key={image} type="button" onClick={() => setActiveImage(image)} className={`shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${activeImage === image ? 'border-teal-700' : 'border-transparent opacity-70 hover:opacity-100'}`} aria-label={`عرض الصورة ${formatNumber(index + 1)}`} aria-pressed={activeImage === image}><ProductVisual src={image} alt="" className="h-20 w-20" /></button>)}
              </div>
            )}
          </div>

          <div className="lg:py-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                {product.categoryNameAr && <Link to={`/shop?category=${encodeURIComponent(product.categorySlug)}`} className="text-xs font-bold text-sage-600 hover:text-teal-800">{product.categoryNameAr}</Link>}
                <h1 className="mt-2 font-product text-4xl font-bold leading-tight sm:text-5xl">{product.nameAr}</h1>
                {product.nameEn && <p dir="ltr" className="mt-2 text-left text-xs tracking-wide text-stone">{product.nameEn}</p>}
              </div>
              <button type="button" onClick={() => toggleWishlist(product)} className={`icon-btn shrink-0 border border-line bg-cream ${saved ? 'text-terracotta-600' : ''}`} aria-label={saved ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'} aria-pressed={saved}><Heart size={21} fill={saved ? 'currentColor' : 'none'} /></button>
            </div>

            {product.reviewsCount > 0 && <div className="mt-4 flex items-center gap-2 text-xs text-stone-700"><span className="flex text-terracotta-400">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={14} fill={index < Math.round(product.rating) ? 'currentColor' : 'none'} />)}</span><span>{formatRating(product.rating)}</span><span>·</span><span>{formatNumber(product.reviewsCount)} تقييم</span></div>}

            <div className="mt-6 flex flex-wrap items-baseline gap-3"><span className="text-2xl font-extrabold text-teal-800">{formatPrice(price)}</span>{compareAtPrice > price && <><del className="text-sm text-stone">{formatPrice(compareAtPrice)}</del><span className="rounded-full bg-terracotta-50 px-3 py-1 text-[11px] font-bold text-terracotta-700">وفّر {formatNumber(discount)}٪</span></>}</div>
            <p className="mt-1 text-[11px] text-stone-700">السعر شامل ضريبة القيمة المضافة</p>

            {(product.shortDescriptionAr || product.notesSummaryAr) && <p className="mt-6 text-[15px] leading-9 text-stone-700">{product.shortDescriptionAr || product.notesSummaryAr}</p>}
            {product.scentNotes.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{product.scentNotes.map((note) => <span key={note} className="rounded-full border border-sage-200 bg-sage-50 px-3 py-1.5 text-xs font-semibold text-teal-800">{note}</span>)}</div>}

            {product.variants.length > 0 && (
              <fieldset className="mt-7"><legend className="field-label">اختر الحجم أو النوع</legend><div className="flex flex-wrap gap-2">{product.variants.map((variant) => <button key={variant.id} type="button" onClick={() => { setSelectedVariant(variant); setQuantity(1); }} disabled={variant.stock <= 0} className={`min-h-11 rounded-xl border px-4 py-2 text-xs font-bold transition-all disabled:cursor-not-allowed disabled:opacity-40 ${selectedVariant?.id === variant.id ? 'border-teal-700 bg-teal-700 text-cream' : 'border-line bg-cream text-stone-800 hover:border-sage-400'}`} aria-pressed={selectedVariant?.id === variant.id}>{variant.label}{variant.stock <= 0 && ' — نفد'}</button>)}</div></fieldset>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuantityPicker value={quantity} max={Math.max(1, stock)} onChange={setQuantity} />
              <button type="button" onClick={addToCart} disabled={stock <= 0} className="btn-primary h-[54px] w-full shrink-0 sm:flex-1"><ShoppingBag size={19} />{stock > 0 ? 'أضف إلى السلة' : 'نفدت الكمية مؤقتاً'}</button>
            </div>
            {stock > 0 && stock <= 5 && <p className="mt-3 text-xs font-semibold text-terracotta-700">بقي {formatNumber(stock)} فقط — اطلبه قبل نفاد الكمية.</p>}

            <div className="mt-8 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-cream p-5 text-xs leading-6 text-stone-700">
              <p className="flex items-center gap-2"><Truck size={18} className="shrink-0 text-sage-600" /> توصيل إلى جميع المناطق اللبنانية</p>
              <p className="flex items-center gap-2"><ShieldCheck size={18} className="shrink-0 text-sage-600" /> تغليف آمن وأنيق</p>
            </div>

            <div className="mt-8 divide-y divide-line border-y border-line">
              {product.descriptionAr && <details className="group py-1" open><summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-extrabold">عن المنتج <ChevronDown size={17} className="transition-transform group-open:rotate-180" /></summary><p className="whitespace-pre-line pb-5 text-sm leading-8 text-stone-700">{product.descriptionAr}</p></details>}
              {product.ingredients.length > 0 && <details className="group py-1"><summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-extrabold">المكونات <ChevronDown size={17} className="transition-transform group-open:rotate-180" /></summary><ul className="space-y-2 pb-5 text-sm leading-7 text-stone-700">{product.ingredients.map((ingredient) => <li key={ingredient} className="flex gap-2"><Check size={16} className="mt-1 shrink-0 text-sage-600" />{ingredient}</li>)}</ul></details>}
              {product.howToUseAr && <details className="group py-1"><summary className="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-extrabold">طريقة الاستخدام <ChevronDown size={17} className="transition-transform group-open:rotate-180" /></summary><p className="whitespace-pre-line pb-5 text-sm leading-8 text-stone-700">{product.howToUseAr}</p></details>}
            </div>
            {product.sku && <p className="mt-4 text-[10px] text-stone">رقم المنتج: <span dir="ltr">{product.sku}</span></p>}
          </div>
        </div>
      </section>

      {related.length > 0 && <section className="mt-10 bg-cream py-20"><div className="container"><div className="mb-10 flex items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-[0.14em] text-terracotta-700">قد يعجبك أيضاً</p><h2 className="mt-3 text-4xl font-bold">اختيارات تكمل تجربتك</h2></div><Link to="/shop" className="hidden items-center gap-2 text-xs font-bold text-teal-700 sm:flex">كل المنتجات <ArrowLeft size={16} /></Link></div><ProductGrid products={related} /></div></section>}
      <div className="container py-10"><Link to="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-teal-700"><ArrowRight size={17} /> العودة إلى كل المنتجات</Link></div>
    </>
  );
}
