import { ArrowLeft, ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BotanicalSpinner from '../components/BotanicalSpinner';
import ProductGrid from '../components/ProductGrid';
import { SHOP_FILTERS, SHOP_PAGE_SIZE, SORT_OPTIONS } from '../lib/constants';
import { formatNumber, productCountLabel } from '../lib/format';
import { getCategories, getProductsPage, isLiveBackend } from '../services/api';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const requestedSort = searchParams.get('sort') || 'featured';
  const sort = SORT_OPTIONS.some((option) => option.value === requestedSort) ? requestedSort : 'featured';
  const [searchInput, setSearchInput] = useState(query);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(isLiveBackend);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [loadMoreError, setLoadMoreError] = useState('');

  const sentinelRef = useRef(null);
  const requestIdRef = useRef(0);
  const nextOffsetRef = useRef(0);
  const loadingMoreRef = useRef(false);

  useEffect(() => setSearchInput(query), [query]);

  useEffect(() => {
    let active = true;
    getCategories().then((items) => { if (active) setCategories(items); }).catch(() => {});
    return () => { active = false; };
  }, []);

  const loadProducts = useCallback(async () => {
    requestIdRef.current += 1;
    const requestId = requestIdRef.current;
    loadingMoreRef.current = false;
    nextOffsetRef.current = 0;
    setLoadingMore(false);
    setLoadMoreError('');
    setHasMore(false);

    if (!isLiveBackend) {
      setProducts([]);
      setTotalCount(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const page = await getProductsPage({
        category: category || null,
        search: query,
        sort,
        limit: SHOP_PAGE_SIZE,
        offset: 0,
      });
      if (requestId !== requestIdRef.current) return;
      nextOffsetRef.current = page.items.length;
      setProducts(page.items);
      setTotalCount(page.total);
      setHasMore(page.hasMore);
    } catch (requestError) {
      if (requestId !== requestIdRef.current) return;
      setProducts([]);
      setTotalCount(0);
      setHasMore(false);
      setError(requestError.message);
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [category, query, sort]);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  const loadMoreProducts = useCallback(async () => {
    if (!isLiveBackend || loading || loadingMoreRef.current || !hasMore) return;
    const requestId = requestIdRef.current;
    const offset = nextOffsetRef.current;
    loadingMoreRef.current = true;
    setLoadingMore(true);
    setLoadMoreError('');

    try {
      const page = await getProductsPage({
        category: category || null,
        search: query,
        sort,
        limit: SHOP_PAGE_SIZE,
        offset,
      });
      if (requestId !== requestIdRef.current) return;
      nextOffsetRef.current = offset + page.items.length;
      setProducts((current) => {
        const seen = new Set(current.map((item) => item.id));
        const fresh = page.items.filter((item) => !seen.has(item.id));
        return fresh.length ? [...current, ...fresh] : current;
      });
      setTotalCount(page.total);
      setHasMore(page.hasMore && page.items.length > 0);
    } catch (requestError) {
      if (requestId !== requestIdRef.current) return;
      setLoadMoreError(requestError.message || 'تعذّر تحميل المزيد من المنتجات.');
    } finally {
      if (requestId === requestIdRef.current) {
        loadingMoreRef.current = false;
        setLoadingMore(false);
      }
    }
  }, [category, hasMore, loading, query, sort]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || loading || loadingMore || Boolean(error) || Boolean(loadMoreError) || !hasMore) {
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMoreProducts();
        }
      },
      { rootMargin: '0px 0px 300px 0px', threshold: 0 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [error, hasMore, loadMoreError, loadMoreProducts, loading, loadingMore, products.length]);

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
  const countSummary = loading
    ? 'جارٍ التحميل...'
    : totalCount > products.length
      ? `عرض ${formatNumber(products.length)} من ${productCountLabel(totalCount)}`
      : productCountLabel(totalCount || products.length);

  return (
    <>
      <section className="container py-10 sm:py-14">
        <h1 className="sr-only">{heading}</h1>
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
            <p className="shrink-0 text-xs text-stone-700" aria-live="polite">{countSummary}</p>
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

          {!loading && !error && products.length > 0 && (
            <div className="mt-10">
              {hasMore && <div ref={sentinelRef} className="h-1 w-full" aria-hidden="true" />}

              {loadingMore && <BotanicalSpinner />}

              {!loadingMore && loadMoreError && (
                <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border border-terracotta-200 bg-terracotta-50/70 px-5 py-5 text-center" role="alert">
                  <p className="text-xs font-semibold leading-6 text-terracotta-800">{loadMoreError}</p>
                  <button type="button" onClick={loadMoreProducts} className="btn-outline btn-sm border-terracotta-300 text-terracotta-700 hover:border-terracotta-700 hover:bg-terracotta-700">
                    <RotateCcw size={15} /> حاول مرة أخرى
                  </button>
                </div>
              )}

              {!hasMore && products.length > SHOP_PAGE_SIZE && (
                <div className="flex items-center justify-center gap-3 py-4 text-xs font-semibold text-stone-700">
                  <span className="h-px w-10 bg-line sm:w-14" aria-hidden="true" />
                  <span>وصلت إلى نهاية المجموعة</span>
                  <span className="h-px w-10 bg-line sm:w-14" aria-hidden="true" />
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
