import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

const CATEGORY_STYLES = {
  perfumes: {
    card: 'border-amber-200 bg-amber-50 hover:border-amber-400',
    text: 'text-amber-950',
    muted: 'text-amber-800',
    line: 'border-amber-200',
  },
  soap: {
    card: 'border-cyan-200 bg-cyan-50 hover:border-cyan-400',
    text: 'text-cyan-950',
    muted: 'text-cyan-800',
    line: 'border-cyan-200',
  },
  'body-care': {
    card: 'border-rose-200 bg-rose-50 hover:border-rose-400',
    text: 'text-rose-950',
    muted: 'text-rose-800',
    line: 'border-rose-200',
  },
  'gift-sets': {
    card: 'border-violet-200 bg-violet-50 hover:border-violet-400',
    text: 'text-violet-950',
    muted: 'text-violet-800',
    line: 'border-violet-200',
  },
  herbs: {
    card: 'border-emerald-200 bg-emerald-50 hover:border-emerald-400',
    text: 'text-emerald-950',
    muted: 'text-emerald-800',
    line: 'border-emerald-200',
  },
  'book-separator': {
    card: 'border-indigo-200 bg-indigo-50 hover:border-indigo-400',
    text: 'text-indigo-950',
    muted: 'text-indigo-800',
    line: 'border-indigo-200',
  },
};

const FALLBACK_STYLE = {
  card: 'border-sage-200 bg-sage-50 hover:border-sage-400',
  text: 'text-teal-950',
  muted: 'text-teal-800',
  line: 'border-sage-200',
};

function CategoryArtwork({ slug }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

  if (slug === 'soap') {
    return (
      <svg viewBox="0 0 280 150" className="h-full w-full text-cyan-800" aria-hidden="true">
        <path d="M40 126c43 9 137 9 195-1" {...common} opacity=".35" />
        <path d="M78 66h118c13 0 22 9 22 21v22c0 13-9 22-22 22H78c-13 0-22-9-22-22V87c0-12 9-21 22-21Z" fill="#a5f3fc" {...common} />
        <path d="M88 39h91c12 0 20 8 20 19v14H68V58c0-11 8-19 20-19Z" fill="#ecfeff" {...common} />
        <path d="M96 53c15 7 42 7 62 0M89 91c26 12 62 12 94 0" {...common} opacity=".65" />
        <path d="M53 40c-8 9-12 14-12 20a12 12 0 0 0 24 0c0-6-4-11-12-20ZM221 79c-6 7-9 11-9 15a9 9 0 0 0 18 0c0-4-3-8-9-15Z" fill="#67e8f9" {...common} />
        <circle cx="210" cy="35" r="10" {...common} /><circle cx="232" cy="53" r="6" {...common} /><circle cx="43" cy="102" r="7" {...common} />
        <path d="M116 106c8-13 22-14 31-7-3 13-15 20-31 7Z" fill="#14b8a6" stroke="none" opacity=".65" />
      </svg>
    );
  }

  if (slug === 'body-care') {
    return (
      <svg viewBox="0 0 280 150" className="h-full w-full text-rose-800" aria-hidden="true">
        <path d="M38 129c58 7 144 6 204-2" {...common} opacity=".35" />
        <path d="M93 52h84v70c0 7-6 12-13 12h-58c-7 0-13-5-13-12V52Z" fill="#ffe4e6" {...common} />
        <path d="M105 31h60v21h-60z" fill="#fda4af" {...common} />
        <path d="M115 31V19h58c8 0 12 4 12 11" {...common} />
        <path d="M105 78h60v32h-60z" fill="#fff1f2" {...common} />
        <path d="M135 102V86m0 8c-9-9-17-7-20-5 2 8 9 12 20 5Zm0 3c8-10 17-9 21-6-2 8-10 12-21 6Z" {...common} />
        <path d="M57 118c3-31 16-51 38-61-1 29-13 49-38 61Z" fill="#fbcfe8" {...common} />
        <path d="M58 118c11-21 21-36 34-53M203 126c-2-24 8-43 27-55 3 25-6 44-27 55Z" fill="#bbf7d0" {...common} />
        <path d="M204 124c7-19 14-32 24-45" {...common} />
        <circle cx="209" cy="39" r="5" fill="#fb7185" stroke="none" /><circle cx="226" cy="29" r="3" fill="#fb7185" stroke="none" />
      </svg>
    );
  }

  if (slug === 'herbs') {
    return (
      <svg viewBox="0 0 280 150" className="h-full w-full text-emerald-800" aria-hidden="true">
        <path d="M35 130c55 8 151 8 211-1" {...common} opacity=".35" />
        <path d="M60 121C63 83 79 48 105 24M220 122c-2-36-16-67-39-91" {...common} />
        <path d="M79 69C61 69 51 58 51 44c17-1 29 8 28 25Z" {...common} fill="#6ee7b7" />
        <path d="M88 51c2-17 13-27 27-29 2 16-7 28-27 29Z" {...common} fill="#a7f3d0" />
        <path d="M68 94c-17 1-28-7-31-20 15-4 29 3 31 20Z" {...common} fill="#a7f3d0" />
        <path d="M200 72c17 0 27-10 28-23-16-2-28 7-28 23Z" {...common} fill="#6ee7b7" />
        <path d="M190 51c-1-16-11-26-25-28-3 15 5 27 25 28Z" {...common} fill="#a7f3d0" />
        <path d="M213 96c16 2 28-5 32-17-14-5-28 2-32 17Z" {...common} fill="#a7f3d0" />
        <path d="m160 66 38-45" {...common} strokeWidth="14" />
        <path d="m160 66 38-45" {...common} stroke="#a7f3d0" strokeWidth="8" />
        <path d="M91 69h98l-8 43c-2 12-11 20-23 20h-36c-12 0-21-8-23-20Z" {...common} fill="#6ee7b7" />
        <path d="M84 60h112c6 0 10 4 10 9s-4 9-10 9H84c-6 0-10-4-10-9s4-9 10-9Z" {...common} fill="#ecfdf5" />
        <path d="M112 132h57M103 91c19 10 46 12 72 2" {...common} opacity=".65" />
        <path d="M135 108c4-14 15-21 29-19-1 15-11 23-29 19Zm0 0c-9-10-20-11-29-5 5 12 16 15 29 5Z" {...common} fill="#059669" />
        <circle cx="48" cy="35" r="5" {...common} fill="#fcd34d" />
        <circle cx="229" cy="30" r="4" {...common} fill="#fcd34d" />
      </svg>
    );
  }

  if (slug === 'book-separator') {
    return (
      <svg viewBox="0 0 280 150" className="h-full w-full text-indigo-800" aria-hidden="true">
        <path d="M38 131c54 7 151 7 205-1" {...common} opacity=".35" />
        <path d="M160 43h22v91l-11-9-11 9Z" {...common} fill="#c7d2fe" />
        <path d="M140 67c-21-15-46-20-75-15v69c29-5 54 0 75 14Z" {...common} fill="#e0e7ff" />
        <path d="M140 67c21-15 46-20 75-15v69c-29-5-54 0-75 14Z" {...common} fill="#eef2ff" />
        <path d="M140 67v68M75 65c19-3 37 1 53 10M75 78c19-3 37 1 53 10M75 91c19-3 37 1 53 10M152 75c16-9 34-13 53-10M152 88c16-9 34-13 53-10M152 101c16-9 34-13 53-10" {...common} opacity=".55" />
        <path d="M140 135c-24-13-49-18-78-13v-76c30-5 56 1 78 17 22-16 48-22 78-17v76c-29-5-54 0-78 13Z" {...common} />
        <path d="M99 42h18v50l-9-7-9 7Z" {...common} fill="#a5b4fc" />
        <path d="M108 35v7M103.5 38.5h9" {...common} />
        <path d="m48 91 2.5 6.5L57 100l-6.5 2.5L48 109l-2.5-6.5L39 100l6.5-2.5ZM225 29l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#818cf8" stroke="none" />
        <circle cx="223" cy="106" r="5" {...common} fill="#fcd34d" />
      </svg>
    );
  }

  if (slug === 'gift-sets') {
    return (
      <svg viewBox="0 0 280 150" className="h-full w-full text-violet-800" aria-hidden="true">
        <path d="M39 130c52 7 145 6 202-2" {...common} opacity=".35" />
        <path d="M70 66h140v65H70z" fill="#ede9fe" {...common} />
        <path d="M61 51h158v25H61z" fill="#ddd6fe" {...common} />
        <path d="M128 51h25v80h-25z" fill="#c4b5fd" {...common} />
        <path d="M140 51c-24 0-47-6-47-20 0-10 10-15 20-11 14 5 23 19 27 31Zm1 0c24 0 47-6 47-20 0-10-10-15-20-11-14 5-23 19-27 31Z" fill="#f5d0fe" {...common} />
        <path d="m48 31 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8ZM229 85l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="#a78bfa" stroke="none" />
        <path d="M93 94c11 6 22 6 33 0M159 109c12 5 23 5 34-1" {...common} opacity=".45" />
        <path d="M43 99c13-2 22 3 26 15-14 3-23-2-26-15ZM220 25c11 3 16 11 15 22-12-2-18-10-15-22Z" fill="#bbf7d0" {...common} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 150" className="h-full w-full text-amber-800" aria-hidden="true">
      <path d="M38 130c55 7 147 6 204-2" {...common} opacity=".35" />
      <path d="M112 46h58l19 25v50c0 8-6 13-14 13h-68c-8 0-14-5-14-13V71l19-25Z" fill="#fef3c7" {...common} />
      <path d="M119 28h44v20h-44z" fill="#fcd34d" {...common} />
      <path d="M126 16h30v12h-30z" fill="#fde68a" {...common} />
      <path d="M93 72h96M108 94h65v25h-65z" fill="#fffbeb" {...common} />
      <path d="M140 113V98m0 7c-7-7-14-6-17-4 2 7 8 10 17 4Zm0 3c7-8 14-7 17-5-1 6-7 10-17 5Z" {...common} />
      <path d="M62 121c0-29 11-48 32-59 3 27-7 47-32 59Z" fill="#fde68a" {...common} />
      <path d="M62 120c9-20 18-35 29-50M210 125c-4-22 3-39 20-51 6 21 0 39-20 51Z" fill="#bbf7d0" {...common} />
      <path d="M211 122c5-17 11-29 18-41" {...common} />
      <path d="m55 30 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8ZM215 28l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" fill="#f59e0b" stroke="none" />
      <circle cx="214" cy="57" r="4" fill="#f59e0b" stroke="none" opacity=".65" />
    </svg>
  );
}

export default function CategoryScroller({ categories }) {
  const rowRef = useRef(null);
  const scroll = (direction) => rowRef.current?.scrollBy({ left: direction * 310, behavior: 'smooth' });

  return (
    <section className="border-b border-line bg-sand py-7 sm:py-10" aria-labelledby="home-categories-title">
      <div className="container">
        <h1 className="sr-only">مسك و عنبر — عطور وعناية طبيعية وهدايا</h1>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="home-categories-title" className="font-sans text-lg font-extrabold text-charcoal sm:text-xl">تسوّق حسب التصنيف</h2>
          <div className="flex items-center gap-2">
            <Link to="/shop" className="ml-2 hidden text-xs font-extrabold text-teal-700 underline decoration-teal-300 underline-offset-8 hover:decoration-teal-700 sm:block">كل المنتجات</Link>
            {categories.length > 1 && (
              <>
                <button type="button" onClick={() => scroll(1)} className="icon-btn border border-line bg-cream" aria-label="التصنيفات السابقة"><ArrowRight size={18} /></button>
                <button type="button" onClick={() => scroll(-1)} className="icon-btn border border-line bg-cream" aria-label="المزيد من التصنيفات"><ArrowLeft size={18} /></button>
              </>
            )}
          </div>
        </div>

        <div ref={rowRef} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:gap-5 sm:px-6 lg:mx-0 lg:px-0" aria-label="تصنيفات المتجر">
          {categories.map((category) => {
            const style = CATEGORY_STYLES[category.slug] || FALLBACK_STYLE;
            return (
              <Link
                key={category.id || category.slug}
                to={`/shop?category=${encodeURIComponent(category.slug)}`}
                className={`group w-[78vw] max-w-[290px] shrink-0 snap-start overflow-hidden rounded-2xl border transition-colors duration-200 sm:w-[290px] ${style.card}`}
              >
                <div className={`flex h-[142px] items-center justify-center border-b px-3 ${style.line}`}>
                  <CategoryArtwork slug={category.slug} />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className={`text-2xl font-bold ${style.text}`}>{category.nameAr}</h3>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border bg-white/40 ${style.line} ${style.text}`}><ArrowLeft size={17} /></span>
                  </div>
                  <p className={`mt-2 min-h-6 text-xs leading-6 ${style.muted}`}>{category.tagline || category.descriptionAr || 'تصفح المنتجات في هذا التصنيف'}</p>
                </div>
              </Link>
            );
          })}
        </div>
        <Link to="/shop" className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-teal-700 sm:hidden">عرض كل المنتجات <ArrowLeft size={15} /></Link>
      </div>
    </section>
  );
}
