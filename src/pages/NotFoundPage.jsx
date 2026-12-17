import { ArrowRight, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="container flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-sage-100 text-teal-700"><SearchX size={34} strokeWidth={1.3} /></span>
      <p className="mt-7 font-display text-7xl font-bold text-sage-300">٤٠٤</p>
      <h1 className="mt-3 text-4xl font-bold sm:text-5xl">يبدو أن هذه الصفحة غير موجودة</h1>
      <p className="mt-4 max-w-md text-sm leading-8 text-stone-700">ربما تغيّر الرابط أو كُتب بشكل غير صحيح. يمكنك العودة والمتابعة من البداية.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary btn-md"><ArrowRight size={17} /> العودة للرئيسية</Link>
        <Link to="/shop" className="btn-outline btn-md">تصفح المتجر</Link>
      </div>
    </section>
  );
}
