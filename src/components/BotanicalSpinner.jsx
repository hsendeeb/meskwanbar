/**
 * Artisanal botanical loading indicator tailored to مسك و عنبر's warm sand,
 * botanical teal, sage, and terracotta palette.
 */
export default function BotanicalSpinner({ label = 'نحضّر المزيد من المنتجات...' }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3.5 py-6 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3.5" aria-hidden="true">
        <span className="h-px w-10 bg-gradient-to-l from-sage-400 to-transparent sm:w-16" />
        <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-terracotta-500" />

        <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-sage-300 bg-white shadow-soft">
          {/* Soft breathing botanical halo */}
          <span className="absolute inset-1.5 rounded-full bg-sage-50 animate-pulse" />

          {/* Outer primary botanical teal arc */}
          <svg
            viewBox="0 0 56 56"
            className="absolute inset-0 h-full w-full animate-[spin_1.8s_linear_infinite]"
          >
            <circle
              cx="28"
              cy="28"
              r="22.5"
              fill="none"
              stroke="#DCF1E5"
              strokeWidth="2"
            />
            <circle
              cx="28"
              cy="28"
              r="22.5"
              fill="none"
              stroke="#0F766E"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="46 100"
            />
          </svg>

          {/* Inner counter-rotating warm terracotta aromatic orbit */}
          <svg
            viewBox="0 0 56 56"
            className="absolute inset-0 h-full w-full animate-[spin_2.7s_linear_infinite_reverse]"
          >
            <circle
              cx="28"
              cy="28"
              r="17"
              fill="none"
              stroke="#B37656"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="22 88"
            />
            <circle cx="28" cy="11" r="2.1" fill="#B37656" />
          </svg>

          {/* Center botanical sprig emblem */}
          <svg
            viewBox="0 0 24 24"
            className="relative h-5 w-5 text-teal-800"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 20V10.5" />
            <path
              d="M12 14.2c-4.2 0-6.8-2.4-7-6.5 4.2-.2 6.8 2.2 7 6.5Z"
              fill="#BBE2CC"
            />
            <path
              d="M12 12c0-4.4 2.6-7 7-7.2-.2 4.4-2.8 7-7 7.2Z"
              fill="#8DC9A8"
            />
          </svg>
        </div>

        <span className="h-1.5 w-1.5 rotate-45 rounded-[1px] bg-terracotta-500" />
        <span className="h-px w-10 bg-gradient-to-r from-sage-400 to-transparent sm:w-16" />
      </div>

      {label && (
        <p className="text-xs font-bold tracking-wide text-teal-800">
          {label}
        </p>
      )}
    </div>
  );
}
