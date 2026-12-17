import { ArrowLeft, Droplets, Gift, Heart, PackageCheck, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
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

const CATEGORY_STYLES = [
  { card: 'border-amber-200 bg-amber-50 hover:border-amber-400', icon: 'bg-amber-100 text-amber-800', text: 'text-amber-900' },
  { card: 'border-cyan-200 bg-cyan-50 hover:border-cyan-400', icon: 'bg-cyan-100 text-cyan-800', text: 'text-cyan-900' },
  { card: 'border-rose-200 bg-rose-50 hover:border-rose-400', icon: 'bg-rose-100 text-rose-800', text: 'text-rose-900' },
  { card: 'border-violet-200 bg-violet-50 hover:border-violet-400', icon: 'bg-violet-100 text-violet-800', text: 'text-violet-900' },
];
const CATEGORY_ICONS = [Sparkles, Droplets, Heart, Gift];

const shoppingBenefits = [
  { icon: Truck, title: 'شحن مجاني فوق ٢٥٠ ر.س', text: 'توصيل قياسي مجاني للطلبات المؤهلة.' },
  { icon: ShieldCheck, title: 'الدفع عند الاستلام', text: 'اختر الدفع نقداً أو بالبطاقة عند الوصول.' },
  { icon: PackageCheck, title: 'تغليف آمن', text: 'نجهز طلبك بعناية ليصل إليك بحالة ممتازة.' },
];

function categoryStyleIndex(slug, index) {
  const known = FALLBACK_CATEGORIES.findIndex((category) => category.slug === slug);
  return known >= 0 ? known : index % CATEGORY_STYLES.length;
}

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
      <section className="border-b border-line bg-sand">
        <div className="container py-12 sm:py-16 lg:py-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl animate-fade-up">
              <h1 className="text-6xl font-bold leading-tight text-teal-900 sm:text-7xl">مسك <span className="text-amber-700">و</span> عنبر</h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-stone-700 sm:text-lg">عطور وصابون طبيعي وعناية بالجسم. اختر تصنيفاً وابدأ التسوق مباشرة.</p>
            </div>
            <Link to="/shop" className="btn-primary btn-md w-fit shrink-0">كل المنتجات <ArrowLeft size={18} /></Link>
          </div>

          <h2 className="mt-12 font-sans text-lg font-extrabold text-charcoal">تسوّق حسب التصنيف</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleCategories.map((category, index) => {
              const styleIndex = categoryStyleIndex(category.slug, index);
              const style = CATEGORY_STYLES[styleIndex];
              const Icon = CATEGORY_ICONS[styleIndex];
              return (
                <Link key={category.id || category.slug} to={`/shop?category=${encodeURIComponent(category.slug)}`} className={`rounded-xl border p-5 transition-colors duration-200 sm:p-6 ${style.card}`}>
                  <div className="flex items-start justify-between gap-4">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-lg ${style.icon}`}><Icon size={22} strokeWidth={1.6} /></span>
                    <ArrowLeft size={19} className={`mt-2 ${style.text}`} />
                  </div>
                  <h3 className={`mt-6 text-3xl font-bold ${style.text}`}>{category.nameAr}</h3>
                  <p className={`mt-2 text-xs leading-6 ${style.text}`}>{category.tagline || category.descriptionAr || 'تصفح المنتجات في هذا التصنيف'}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream">
        <div className="container grid divide-y divide-line py-2 sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-y-0">
          {shoppingBenefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 px-2 py-6 sm:px-7">
              <span className="mt-0.5 shrink-0 text-teal-700"><Icon size={22} strokeWidth={1.5} /></span>
              <div><h2 className="font-sans text-sm font-extrabold">{title}</h2><p className="mt-2 text-xs leading-6 text-stone-700">{text}</p></div>
            </div>
          ))}
        </div>
      </section>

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
