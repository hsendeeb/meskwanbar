import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { FREE_SHIPPING_THRESHOLD } from '../lib/constants';
import { formatNumber, formatPrice } from '../lib/format';
import Logo from './Logo';
import SearchDialog from './SearchDialog';

const links = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/shop', label: 'المتجر' },
  { to: '/shop?category=perfumes', label: 'العطور' },
  { to: '/shop?category=soap', label: 'الصابون الطبيعي' },
  { to: '/shop?category=body-care', label: 'العناية بالجسم' },
  { to: '/shop?category=gift-sets', label: 'الهدايا' },
];

function CountBadge({ count }) {
  if (!count) return null;
  return <span className="absolute -left-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-terracotta-600 px-1 text-[10px] font-bold text-cream">{formatNumber(count)}</span>;
}

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();
  const wishlist = useWishlist();
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname, location.search]);

  return (
    <>
      <div className="bg-teal-800 px-4 py-2.5 text-center text-[11px] font-semibold tracking-wide text-sand-100 sm:text-xs">
        شحن مجاني للطلبات فوق {formatPrice(FREE_SHIPPING_THRESHOLD)} <span className="mx-2 text-sage-300">•</span> صُنع بعناية، وصل بلطف
      </div>
      <header className="sticky top-0 z-50 border-b border-line bg-sand">
        <div className="container flex h-[76px] items-center justify-between gap-3">
          <div className="flex items-center gap-2 lg:hidden">
            <button type="button" className="icon-btn" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <Logo />
          </div>
          <div className="hidden lg:block"><Logo /></div>

          <nav className="hidden items-center gap-4 lg:flex xl:gap-7" aria-label="التنقل الرئيسي">
            {links.map((link) => (
              <NavLink key={link.label} to={link.to} end={link.end} className={({ isActive }) => `relative py-2 text-[13px] font-semibold transition-colors after:absolute after:bottom-0 after:right-0 after:h-px after:bg-teal-700 after:transition-all ${isActive && !link.to.includes('?') ? 'text-teal-800 after:w-full' : 'text-stone-700 after:w-0 hover:text-teal-700 hover:after:w-full'}`}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-1">
            <button type="button" className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="البحث في المتجر"><Search size={20} strokeWidth={1.7} /></button>
            <Link to="/wishlist" className="icon-btn hidden sm:inline-flex" aria-label={`المفضلة، ${wishlist.count} منتجات`}><Heart size={20} strokeWidth={1.7} /><CountBadge count={wishlist.count} /></Link>
            <button type="button" className="icon-btn" onClick={openCart} aria-label={`سلة التسوق، ${count} منتجات`}><ShoppingBag size={20} strokeWidth={1.7} /><CountBadge count={count} /></button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="border-t border-line bg-cream px-5 py-5 lg:hidden animate-fade-in" aria-label="التنقل على الجوال">
            <div className="container flex flex-col p-0">
              {links.map((link) => <NavLink key={link.label} to={link.to} end={link.end} className="border-b border-line py-3.5 font-display text-2xl font-bold text-teal-800 last:border-0">{link.label}</NavLink>)}
              <Link to="/wishlist" className="mt-3 flex items-center gap-2 text-sm font-semibold text-stone-700"><Heart size={18} /> المفضلة ({formatNumber(wishlist.count)})</Link>
            </div>
          </nav>
        )}
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
