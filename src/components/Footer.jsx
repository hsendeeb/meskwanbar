import { Camera, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-sand-200">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:gap-12 lg:py-20">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-8 text-sand-300">تفاصيل صغيرة من الطبيعة، تتحول إلى طقوس يومية تحبها. عطور وصابون وعناية مصنوعة بروح هادئة.</p>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 transition-colors hover:bg-cream hover:text-charcoal" aria-label="إنستغرام"><Camera size={18} /></a>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold text-cream">تسوّق</h2>
          <div className="mt-5 flex flex-col items-start gap-3 text-sm">
            <Link className="transition-colors hover:text-cream" to="/shop">كل المنتجات</Link>
            <Link className="transition-colors hover:text-cream" to="/shop?category=perfumes">العطور</Link>
            <Link className="transition-colors hover:text-cream" to="/shop?category=soap">الصابون الطبيعي</Link>
            <Link className="transition-colors hover:text-cream" to="/shop?category=body-care">العناية بالجسم</Link>
          </div>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold text-cream">مسك و عنبر</h2>
          <div className="mt-5 flex flex-col items-start gap-3 text-sm">
            <Link className="transition-colors hover:text-cream" to="/">الرئيسية</Link>
            <Link className="transition-colors hover:text-cream" to="/wishlist">قائمة المفضلة</Link>
            <Link className="transition-colors hover:text-cream" to="/checkout">إتمام الطلب</Link>
            <a className="transition-colors hover:text-cream" href="mailto:raniaassociation0@gmail.com">تواصل معنا</a>
          </div>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold text-cream">نحن قريبون</h2>
          <div className="mt-5 space-y-4 text-sm leading-6">
            <a href="mailto:raniaassociation0@gmail.com" className="flex items-center gap-3 transition-colors hover:text-cream"><Mail size={17} className="text-sage-300" /><span dir="ltr">raniaassociation0@gmail.com</span></a>
            <a href="tel:+96103059524" className="flex items-center gap-3 transition-colors hover:text-cream"><Phone size={17} className="text-sage-300" /><span dir="ltr">+961 03 059524</span></a>
            <p className="flex items-center gap-3"><MapPin size={17} className="text-sage-300" />جباع، جنوب لبنان</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-[11px] text-sand-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} مسك و عنبر. جميع الحقوق محفوظة.</p>
          <p>تسوّق مباشر، واختيارات تليق بك وبمن تحب.</p>
        </div>
      </div>
    </footer>
  );
}
