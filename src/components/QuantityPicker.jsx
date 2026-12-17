import { Minus, Plus } from 'lucide-react';
import { formatNumber } from '../lib/format';

export default function QuantityPicker({ value, onChange, max = 99, small = false }) {
  const size = small ? 'h-9 w-9' : 'h-11 w-11';
  return (
    <div className={`inline-flex items-center rounded-lg border border-line bg-cream ${small ? 'p-0.5' : 'p-1'}`} aria-label="الكمية">
      <button type="button" className={`${size} flex items-center justify-center rounded-lg text-teal-700 transition-colors hover:bg-sage-100 disabled:opacity-35`} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="زيادة الكمية">
        <Plus size={small ? 14 : 17} />
      </button>
      <span className={`${small ? 'w-7 text-xs' : 'w-10 text-sm'} text-center font-bold tabular-nums`} aria-live="polite">{formatNumber(value)}</span>
      <button type="button" className={`${size} flex items-center justify-center rounded-lg text-teal-700 transition-colors hover:bg-sage-100 disabled:opacity-35`} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="تقليل الكمية">
        <Minus size={small ? 14 : 17} />
      </button>
    </div>
  );
}
