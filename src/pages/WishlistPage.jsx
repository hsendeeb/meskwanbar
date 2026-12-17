import { ArrowLeft, Heart, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import { useWishlist } from '../context/WishlistContext';
import { formatNumber } from '../lib/format';
import { getProducts, isLiveBackend } from '../services/api';

export default function WishlistPage() {
  const { ids, count, clearWishlist } = useWishlist();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(isLiveBackend && ids.length > 0);
  const [error, setError] = useState('');

  const loadWishlist = useCallback(async () => {
    if (!isLiveBackend || !ids.length) {
      setProducts([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      setProducts(await getProducts({ ids }));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [ids]);

  useEffect(() => { loadWishlist(); }, [loadWishlist]);

  return (
    <section className="container min-h-[65vh] py-12 sm:py-16">
      <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-terracotta-700"><Heart size={15} /> اختياراتك المحفوظة</p>
          <h1 className="mt-3 text-5xl font-bold sm:text-6xl">قائمة المفضلة</h1>
          <p className="mt-4 text-sm leading-7 text-stone-700">{count ? `لديك ${formatNumber(count)} ${count === 1 ? 'منتج محفوظ' : 'منتجات محفوظة'} على هذا الجهاز.` : 'احتفظ بما يعجبك لتعود إليه في أي وقت.'}</p>
        </div>
        {count > 0 && <button type="button" onClick={clearWishlist} className="btn-outline btn-sm w-fit border-terracotta-200 text-terracotta-700 hover:border-terracotta-700 hover:bg-terracotta-700"><Trash2 size={16} /> مسح القائمة</button>}
      </div>

      <div className="mt-10">
        {!count && !loading ? (
          <div className="surface-card flex flex-col items-center border-dashed px-6 py-20 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600"><Heart size={31} strokeWidth={1.3} /></span>
            <h2 className="mt-6 text-4xl font-bold">قائمتك بانتظار ما تحب</h2>
            <p className="mt-3 max-w-md text-sm leading-8 text-stone-700">اضغط على رمز القلب بجانب أي منتج ليظهر هنا. تُحفظ قائمتك على هذا الجهاز تلقائياً.</p>
            <Link to="/shop" className="btn-primary btn-md mt-7">اكتشف المنتجات <ArrowLeft size={17} /></Link>
          </div>
        ) : (
          <ProductGrid products={products} loading={loading} error={error} onRetry={loadWishlist} emptyTitle="لم نتمكن من عرض العناصر المحفوظة" emptyDescription={isLiveBackend ? 'ربما حُذفت هذه المنتجات من الكتالوج. يمكنك مسح القائمة أو استكشاف المنتجات المتاحة.' : 'اربط Supabase لعرض تفاصيل المنتجات التي حفظتها.'} emptyAction={<Link to="/shop" className="btn-primary btn-md">العودة إلى المتجر</Link>} />
        )}
      </div>
    </section>
  );
}
