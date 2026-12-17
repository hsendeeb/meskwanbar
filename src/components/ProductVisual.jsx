import { Leaf } from 'lucide-react';
import { useEffect, useState } from 'react';

/** Renders supplied Supabase imagery, or a neutral brand placeholder when absent. */
export default function ProductVisual({ src, alt = '', className = '', imageClassName = '' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  return (
    <div className={`relative overflow-hidden bg-sage-50 ${className}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out-soft ${imageClassName}`}
        />
      ) : (
        <div className="flex h-full min-h-28 w-full flex-col items-center justify-center gap-3 text-sage-500" aria-hidden="true">
          <span className="flex h-14 w-14 items-center justify-center rounded-lg border border-sage-200 bg-cream">
            <Leaf size={25} strokeWidth={1.25} />
          </span>
          <span className="whitespace-nowrap font-display text-lg font-bold text-teal-700">مسك و عنبر</span>
        </div>
      )}
    </div>
  );
}
