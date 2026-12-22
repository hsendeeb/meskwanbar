import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FACEBOOK_URL } from '../lib/constants';
import Logo from './Logo';

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06C2 17.08 5.66 21.24 10.44 22v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22C18.34 21.24 22 17.08 22 12.06Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-sand-200">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] lg:gap-12 lg:py-20">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-8 text-sand-300">تفاصيل صغيرة من الطبيعة، تتحول إلى طقوس يومية تحبها. عطور وصابون وعناية مصنوعة بروح هادئة.</p>
          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 transition-colors hover:bg-cream hover:text-charcoal" aria-label="فيسبوك"><FacebookIcon size={18} /></a>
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
