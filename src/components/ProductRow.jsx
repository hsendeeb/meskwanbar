import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';

export default function ProductRow({ title, description = '', category = '', products = [], loading = false, showAll = true }) {
  const rowRef = useRef(null);
  const scroll = (direction) => {
    rowRef.current?.scrollBy({ left: direction * 320, behavior: 'smooth' });
  };

  return (
    <div>
      <div className="mb-7 flex items-end justify-between gap-5">
        <div>
          <h2 className="text-4xl font-bold sm:text-5xl">{title}</h2>
          {description && <p className="mt-2 max-w-xl text-sm leading-7 text-stone-700">{description}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {category && showAll && <Link to={`/shop?category=${encodeURIComponent(category)}`} className="ml-2 hidden text-xs font-extrabold text-teal-700 underline decoration-teal-300 underline-offset-8 hover:decoration-teal-700 sm:block">عرض الكل</Link>}
          {!loading && products.length > 1 && (
            <>
              <button type="button" onClick={() => scroll(1)} className="icon-btn border border-line bg-cream" aria-label={`المنتجات السابقة في ${title}`}><ArrowRight size={18} /></button>
              <button type="button" onClick={() => scroll(-1)} className="icon-btn border border-line bg-cream" aria-label={`المزيد من منتجات ${title}`}><ArrowLeft size={18} /></button>
            </>
          )}
        </div>
      </div>

      <div ref={rowRef} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:-mx-6 sm:gap-6 sm:px-6 lg:mx-0 lg:px-0" aria-label={`منتجات ${title}`} aria-busy={loading}>
        {loading ? (
          Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="w-[225px] shrink-0 sm:w-[265px]" aria-hidden="true">
              <div className="aspect-[4/5] animate-pulse rounded-xl bg-sage-100" />
              <div className="mt-5 h-6 w-3/4 animate-pulse rounded-full bg-sage-100" />
              <div className="mt-3 h-3 w-full animate-pulse rounded-full bg-sand-300" />
              <div className="mt-3 h-4 w-1/3 animate-pulse rounded-full bg-sage-100" />
            </div>
          ))
        ) : (
          products.map((product) => (
            <div key={product.id} className="w-[225px] shrink-0 snap-start sm:w-[265px] lg:w-[280px]">
              <ProductCard product={product} />
            </div>
          ))
        )}
      </div>
      {category && showAll && <Link to={`/shop?category=${encodeURIComponent(category)}`} className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-teal-700 sm:hidden">عرض كل {title} <ArrowLeft size={15} /></Link>}
    </div>
  );
}
