import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryScroller from '../components/CategoryScroller';
import ProductGrid from '../components/ProductGrid';
import ProductRow from '../components/ProductRow';
import { getCategories, getProductsPage, isLiveBackend } from '../services/api';

const FALLBACK_CATEGORIES = [
  { slug: 'perfumes', nameAr: 'العطور', tagline: 'روائح يومية وشرقية' },
  { slug: 'soap', nameAr: 'الصابون الطبيعي', tagline: 'عناية لطيفة للاستخدام اليومي' },
  { slug: 'body-care', nameAr: 'العناية بالجسم', tagline: 'زيوت ومرطبات وأساسيات العناية' },
  { slug: 'gift-sets', nameAr: 'مجموعات الهدايا', tagline: 'اختيارات جاهزة لمن تحب' },
];

/** Number of products to preview per category on the home page. */
const HOME_CATEGORY_LIMIT = 10;

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(isLiveBackend);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!isLiveBackend) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      let loadedCategories = [];
      try {
        loadedCategories = await getCategories();
      } catch {
        loadedCategories = [];
      }
      const visibleCategories = loadedCategories.length ? loadedCategories : FALLBACK_CATEGORIES;
      setCategories(loadedCategories);

      const results = await Promise.allSettled(
        visibleCategories.map((category) =>
          getProductsPage({ category: category.slug, sort: 'featured', limit: HOME_CATEGORY_LIMIT, offset: 0 })
        )
      );
      const fulfilled = results.filter((result) => result.status === 'fulfilled');
      if (!fulfilled.length) {
        setSections([]);
        setError('تعذّر تحميل المنتجات. حاول تحديث الصفحة.');
        return;
      }
      setSections(
        visibleCategories
          .map((category, index) => {
            const result = results[index];
            const page = result?.status === 'fulfilled' ? result.value : { items: [], hasMore: false };
            return { ...category, products: page.items, hasMore: page.hasMore };
          })
          .filter((section) => section.products.length > 0)
      );
    } catch (requestError) {
      setSections([]);
      setError(requestError?.message || 'تعذّر تحميل المنتجات. حاول تحديث الصفحة.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const visibleCategories = categories.length ? categories : FALLBACK_CATEGORIES;

  return (
    <>
      <CategoryScroller categories={visibleCategories} />

      {loading && <section className="container py-14 sm:py-20"><ProductRow title="تسوّق المجموعة" loading /></section>}

      {!loading && error && (
        <section className="container py-14 sm:py-20">
          <ProductGrid products={[]} error={error} onRetry={load} />
        </section>
      )}

      {!loading && !error && sections.length === 0 && (
        <section className="container py-14 sm:py-20">
          <ProductGrid
            products={[]}
            emptyTitle={isLiveBackend ? 'أضف منتجاتك لبدء التسوق' : 'المتجر جاهز لبياناتك'}
            emptyDescription={isLiveBackend ? 'أضف المنتجات واربط كل منتج بتصنيفه في Supabase؛ ستظهر هنا في صفوف أفقية حسب التصنيف.' : 'اربط مشروع Supabase وأضف بياناتك؛ لن نعرض منتجات تجريبية مكانها.'}
            emptyAction={<Link to="/shop" className="btn-primary btn-md">الانتقال إلى المتجر <ArrowLeft size={17} /></Link>}
          />
        </section>
      )}

      {!loading && !error && sections.map((category, index) => (
        <section key={category.slug} id={`category-${category.slug}`} className={`${index % 2 ? 'bg-cream' : 'bg-sand'} border-b border-line/70 py-14 last:border-0 sm:py-20`}>
          <div className="container">
            <ProductRow title={category.nameAr} description={category.tagline || category.descriptionAr} category={category.slug} products={category.products} showAll={category.hasMore} />
          </div>
        </section>
      ))}
    </>
  );
}
