import { Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Logo({ light = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="inline-flex shrink-0 items-center gap-2" aria-label="مسك و عنبر — الرئيسية">
      <span className={`flex h-8 w-8 items-center justify-center rounded-lg sm:h-10 sm:w-10 ${light ? 'bg-amber-100 text-teal-800' : 'bg-teal-700 text-cream'}`}>
        <Leaf size={19} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <span className={`whitespace-nowrap font-display text-[21px] font-bold leading-none sm:text-[32px] ${light ? 'text-cream' : 'text-teal-800'}`}>مسك <span className="text-amber-600">و</span> عنبر</span>
    </Link>
  );
}
