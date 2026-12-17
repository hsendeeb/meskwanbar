import { ArrowLeft } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryScroller from '../components/CategoryScroller';
import Newsletter from '../components/Newsletter';
import ProductGrid from '../components/ProductGrid';
import ProductRow from '../components/ProductRow';
import { getCategories, getProducts, isLiveBackend } from '../services/api';

const FALLBACK_CATEGORIES = [
  { slug: 'perfumes', nameAr: 'العطور', tagline: 'روائح يومية وشرقية' },
  { slug: 'soap', nameAr: 'الصابون الطبيعي', tagline: 'عناية لطيفة للاستخدام اليومي' },
  { slug: 'body-care', nameAr: 'العناية بالجسم', tagline: 'زيوت ومرطبات وأساسيات العناية' },
  { slug: 'gift-sets', nameAr: 'مجموعات الهدايا', tagline: 'اختيارات جاهزة لمن تحب' },
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isLiveBackend);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!isLiveBackend) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    const [productResult, categoryResult] = await Promise.allSettled([
      getProducts({ sort: 'featured' }),
      getCategories(),
    ]);
    if (productResult.status === 'fulfilled') setProducts(productResult.value);
    else setError(productResult.reason?.message || 'تعذّر تحميل المنتجات.');
    if (categoryResult.status === 'fulfilled') setCategories(categoryResult.value);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const visibleCategories = categories.length ? categories : FALLBACK_CATEGORIES;
  const productSections = useMemo(() => {
    const sections = visibleCategories.map((category) => ({
      ...category,
      products: products.filter((product) => product.categorySlug === category.slug),
    })).filter((category) => category.products.length > 0);
    if (sections.length || !products.length) return sections;
    return [{ slug: '', nameAr: 'كل المنتجات', tagline: '', products }];
  }, [products, visibleCategories]);

  return (
    <>
      <CategoryScroller categories={visibleCategories} />

      {loading && <section className="container py-14 sm:py-20"><ProductRow title="تسوّق المجموعة" loading /></section>}

      {!loading && error && (
        <section className="container py-14 sm:py-20">
          <ProductGrid products={[]} error={error} onRetry={load} />
        </section>
      )}

      {!loading && !error && products.length === 0 && (
        <section className="container py-14 sm:py-20">
          <ProductGrid
            products={[]}
            emptyTitle={isLiveBackend ? 'أضف منتجاتك لبدء التسوق' : 'المتجر جاهز لبياناتك'}
            emptyDescription={isLiveBackend ? 'أضف المنتجات واربط كل منتج بتصنيفه في Supabase؛ ستظهر هنا في صفوف أفقية حسب التصنيف.' : 'اربط مشروع Supabase وأضف بياناتك؛ لن نعرض منتجات تجريبية مكانها.'}
            emptyAction={<Link to="/shop" className="btn-primary btn-md">الانتقال إلى المتجر <ArrowLeft size={17} /></Link>}
          />
        </section>
      )}

      {!loading && !error && productSections.map((category, index) => (
        <section key={category.slug || 'all-products'} id={category.slug ? `category-${category.slug}` : 'products'} className={`${index % 2 ? 'bg-cream' : 'bg-sand'} border-b border-line/70 py-14 last:border-0 sm:py-20`}>
          <div className="container">
            <ProductRow title={category.nameAr} description={category.tagline || category.descriptionAr} category={category.slug} products={category.products} />
          </div>
        </section>
      ))}

      <Newsletter />
    </>
  );
}
