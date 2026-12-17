import { ArrowLeft, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import { SHOP_FILTERS, SORT_OPTIONS } from '../lib/constants';
import { productCountLabel } from '../lib/format';
import { getCategories, getProducts, isLiveBackend } from '../services/api';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const requestedSort = searchParams.get('sort') || 'featured';
  const sort = SORT_OPTIONS.some((option) => option.value === requestedSort) ? requestedSort : 'featured';
  const [searchInput, setSearchInput] = useState(query);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(isLiveBackend);
  const [error, setError] = useState('');

  useEffect(() => setSearchInput(query), [query]);

  useEffect(() => {
    let active = true;
    getCategories().then((items) => { if (active) setCategories(items); }).catch(() => {});
    return () => { active = false; };
  }, []);

  const loadProducts = useCallback(async () => {
    if (!isLiveBackend) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      setProducts(await getProducts({ category: category || null, search: query, sort }));
    } catch (requestError) {
      setProducts([]);
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [category, query, sort]);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  const filters = useMemo(() => {
    if (!categories.length) return SHOP_FILTERS;
    return [{ id: 'all', label: 'الكل', category: null }, ...categories.map((item) => ({ id: item.slug, label: item.nameAr, category: item.slug }))];
  }, [categories]);

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    setSearchParams(next);
  };

  const submitSearch = (event) => {
    event.preventDefault();
    updateParams({ q: searchInput.trim() });
  };

  const reset = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const activeCategory = filters.find((filter) => filter.category === category);
  const heading = query ? `نتائج البحث عن «${query}»` : activeCategory?.category ? activeCategory.label : 'كل ما تحتاجه لطقوسك';
  const hasFilters = Boolean(query || category || requestedSort !== 'featured');

  return (
    <>
      <section className="border-b border-line bg-sage-50">
        <div className="container py-12 sm:py-16">
          <nav className="mb-5 flex items-center gap-2 text-xs text-stone-700" aria-label="مسار التنقل"><Link to="/" className="hover:text-teal-700">الرئيسية</Link><ArrowLeft size={13} /><span className="text-teal-800">المتجر</span></nav>
          <p className="text-xs font-bold tracking-[0.15em] text-terracotta-700">المجموعة</p>
          <h1 className="mt-3 max-w-4xl text-5xl font-bold leading-tight sm:text-6xl">{heading}</h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-stone-700">اختر على مهل، وقارن التفاصيل والمكونات لتجد ما يناسبك.</p>
        </div>
      </section>

      <section className="container py-10 sm:py-14">
        {!isLiveBackend && (
          <div className="mb-8 rounded-2xl border border-sage-200 bg-sage-50 px-5 py-4 text-xs leading-7 text-teal-800" role="status">
            المتجر مرتبط بواجهة بيانات Supabase ولا يحتوي على منتجات تجريبية. أضف إعدادات مشروعك وبياناتك ليظهر الكتالوج هنا.
          </div>
        )}

        <div className="surface-card p-4 sm:p-5">
          <form onSubmit={submitSearch} className="relative" role="search">
            <Search size={19} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone" aria-hidden="true" />
            <label htmlFor="shop-search" className="sr-only">البحث في المنتجات</label>
            <input id="shop-search" type="search" value={searchInput} onChange={(event) => setSearchInput(event.target.value)} className="field h-12 bg-sand pl-24 pr-11" placeholder="ابحث بالاسم أو الوصف..." maxLength={100} />
            {searchInput && <button type="button" onClick={() => { setSearchInput(''); if (query) updateParams({ q: '' }); }} className="absolute left-16 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-stone hover:bg-sage-100" aria-label="مسح البحث"><X size={16} /></button>}
            <button type="submit" className="absolute left-1.5 top-1/2 flex h-9 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-teal-700 hover:bg-sage-100" aria-label="تنفيذ البحث"><ArrowLeft size={18} /></button>
          </form>
        </div>

        <div className="mt-7 flex flex-col gap-5 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1" aria-label="تصفية حسب التصنيف">
            <SlidersHorizontal size={17} className="ml-1 shrink-0 text-sage-600" aria-hidden="true" />
            {filters.map((filter) => {
              const active = filter.category ? category === filter.category : !category;
              return <button key={filter.id} type="button" onClick={() => updateParams({ category: filter.category || '' })} className={`pill h-10 shrink-0 px-4 text-xs ${active ? 'pill-active' : ''}`} aria-pressed={active}>{filter.label}</button>;
            })}
          </div>
          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <p className="shrink-0 text-xs text-stone-700" aria-live="polite">{loading ? 'جارٍ التحميل...' : productCountLabel(products.length)}</p>
            <div className="relative">
              <label htmlFor="product-sort" className="sr-only">ترتيب المنتجات</label>
              <select id="product-sort" value={sort} onChange={(event) => updateParams({ sort: event.target.value === 'featured' ? '' : event.target.value })} className="h-10 appearance-none rounded-lg border border-line bg-cream py-0 pl-9 pr-4 text-xs font-semibold text-stone-800 outline-none transition-colors hover:border-sage-400 focus:border-primary">
                {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
            </div>
          </div>
        </div>

        {hasFilters && !loading && (
          <div className="mt-5 flex items-center justify-between gap-4 text-xs">
            <p className="text-stone-700">يتم عرض نتائج مخصصة حسب اختيارك.</p>
            <button type="button" onClick={reset} className="flex items-center gap-1.5 font-bold text-terracotta-700 hover:text-terracotta-800"><X size={14} /> مسح الكل</button>
          </div>
        )}

        <div className="mt-8">
          <ProductGrid
            products={products}
            loading={loading}
            error={error}
            onRetry={loadProducts}
            emptyTitle={hasFilters ? 'لم نجد نتائج مطابقة' : isLiveBackend ? 'لا توجد منتجات منشورة بعد' : 'بانتظار بيانات متجرك'}
            emptyDescription={hasFilters ? 'جرّب عبارة بحث أقصر أو تصنيفاً آخر، أو امسح عوامل التصفية لعرض المجموعة كاملة.' : isLiveBackend ? 'أضف منتجاتك إلى جدول products في Supabase وستظهر هنا تلقائياً.' : 'اربط مشروع Supabase من ملف .env ثم أضف منتجاتك وتصنيفاتك.'}
            emptyAction={hasFilters ? <button type="button" onClick={reset} className="btn-primary btn-md">عرض كل المنتجات</button> : null}
          />
        </div>
      </section>
    </>
  );
}
