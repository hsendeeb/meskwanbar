import { AlertCircle, Leaf, RotateCcw } from 'lucide-react';
import ProductCard from './ProductCard';

function ProductSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="aspect-[4/5] animate-pulse rounded-2xl bg-sage-100" />
      <div className="space-y-3 px-1 pt-5">
        <div className="h-3 w-1/4 animate-pulse rounded-full bg-sand-300" />
        <div className="h-6 w-3/4 animate-pulse rounded-full bg-sage-100" />
        <div className="h-3 w-full animate-pulse rounded-full bg-sand-300" />
        <div className="h-4 w-1/3 animate-pulse rounded-full bg-sage-100" />
      </div>
    </div>
  );
}

export default function ProductGrid({ products = [], loading = false, error = '', onRetry, emptyTitle = 'لا توجد منتجات هنا بعد', emptyDescription = 'ستظهر المنتجات فور إضافتها إلى Supabase.', emptyAction = null, className = '' }) {
  if (loading) {
    return (
      <div className={`grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7 ${className}`} aria-label="جارٍ تحميل المنتجات" aria-busy="true">
        {Array.from({ length: 8 }, (_, index) => <ProductSkeleton key={index} />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="surface-card flex flex-col items-center px-6 py-16 text-center" role="alert">
        <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-700"><AlertCircle size={25} /></span>
        <h2 className="text-3xl font-bold">تعذّر عرض المنتجات</h2>
        <p className="mt-3 max-w-md text-sm leading-7 text-stone-700">{error}</p>
        {onRetry && <button type="button" onClick={onRetry} className="btn-outline btn-md mt-6"><RotateCcw size={17} /> حاول مرة أخرى</button>}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="surface-card flex flex-col items-center border-dashed px-6 py-16 text-center sm:py-20">
        <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-sage-50 text-sage-600"><Leaf size={28} strokeWidth={1.4} /></span>
        <h2 className="text-3xl font-bold">{emptyTitle}</h2>
        <p className="mt-3 max-w-md text-sm leading-7 text-stone-700">{emptyDescription}</p>
        {emptyAction && <div className="mt-6">{emptyAction}</div>}
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7 ${className}`}>
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}
