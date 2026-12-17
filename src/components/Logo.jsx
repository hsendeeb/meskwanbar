import { Link } from 'react-router-dom';

export default function Logo({ light = false, onClick }) {
  return (
    <Link to="/" onClick={onClick} className="inline-flex shrink-0 items-center" aria-label="مسك و عنبر — الرئيسية">
      <img
        src="/meskwanbar-logo.png"
        alt="مسك و عنبر"
        width="1601"
        height="596"
        className={`w-auto object-contain ${light ? 'h-16 sm:h-[72px]' : 'h-11 sm:h-12 lg:h-14'}`}
      />
    </Link>
  );
}
