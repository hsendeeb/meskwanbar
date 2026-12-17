import { ArrowLeft, LoaderCircle, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatPrice } from '../lib/format';
import { getProducts, isLiveBackend } from '../services/api';

export default function SearchDialog({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || query.trim().length < 2 || !isLiveBackend) {
      setResults([]);
      setLoading(false);
      return undefined;
    }
    let active = true;
    setLoading(true);
    const timer = window.setTimeout(async () => {
      try {
        const items = await getProducts({ search: query.trim(), limit: 4 });
        if (active) setResults(items);
      } catch {
        if (active) setResults([]);
      } finally {
        if (active) setLoading(false);
      }
    }, 350);
    return () => { active = false; window.clearTimeout(timer); };
  }, [query, open]);

  if (!open) return null;

  const submit = (event) => {
    event.preventDefault();
    const clean = query.trim();
    if (!clean) return;
    onClose();
    navigate(`/shop?q=${encodeURIComponent(clean)}`);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-charcoal/45 px-4 pt-[8vh] animate-fade-in" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="search-title" className="w-full max-w-2xl rounded-2xl bg-cream p-5 shadow-lift sm:p-7 animate-scale-in">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="search-title" className="font-display text-3xl font-bold">ابحث عن ما تحب</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="إغلاق البحث"><X size={21} /></button>
        </div>
        <form onSubmit={submit} className="relative">
          <Search className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-stone" size={20} />
          <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} className="field h-14 pl-28 pr-12" placeholder="اسم المنتج أو مكوّنه..." aria-label="عبارة البحث" />
          <button type="submit" className="btn-primary btn-sm absolute left-1.5 top-1/2 -translate-y-1/2" disabled={!query.trim()}>بحث</button>
        </form>
        <div className="mt-5 min-h-12">
          {loading && <p className="flex items-center gap-2 py-3 text-sm text-stone"><LoaderCircle size={17} className="animate-spin" /> نبحث في المجموعة...</p>}
          {!loading && results.map((product) => (
            <Link key={product.id} to={`/product/${product.slug}`} onClick={onClose} className="group flex items-center justify-between border-b border-line py-3 last:border-0">
              <span><span className="block text-sm font-bold group-hover:text-teal-700">{product.nameAr}</span><span className="mt-1 block text-xs text-stone">{product.notesSummaryAr || product.categoryNameAr}</span></span>
              <span className="flex items-center gap-2 text-sm font-bold text-teal-700">{formatPrice(product.price)}<ArrowLeft size={15} /></span>
            </Link>
          ))}
          {!loading && query.trim().length >= 2 && isLiveBackend && results.length === 0 && <p className="py-3 text-sm text-stone">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>}
          {!isLiveBackend && <p className="rounded-xl bg-sage-50 px-4 py-3 text-xs leading-6 text-teal-700">سيظهر البحث الفوري هنا بعد ربط Supabase. يمكنك إدخال عبارة والانتقال إلى صفحة المتجر الآن.</p>}
        </div>
      </section>
    </div>
  );
}
