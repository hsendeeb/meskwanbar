import { Check, Info, X, XCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const icons = { success: Check, error: XCircle, info: Info };

export default function ToastViewport() {
  const { toasts, dismiss } = useToast();
  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-5 z-[90] flex flex-col items-center gap-2 sm:left-6 sm:right-auto sm:w-[380px]" aria-live="polite" aria-atomic="false">
      {toasts.map((item) => {
        const Icon = icons[item.variant] || Info;
        return (
          <div key={item.id} className="pointer-events-auto flex w-full items-start gap-3 rounded-2xl bg-charcoal px-4 py-4 text-cream shadow-lift animate-toast-in">
            <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${item.variant === 'error' ? 'bg-terracotta-600' : 'bg-sage-700'}`}>
              <Icon size={15} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{item.title}</p>
              {item.description && <p className="mt-1 text-xs leading-6 text-sand-300">{item.description}</p>}
            </div>
            <button type="button" onClick={() => dismiss(item.id)} className="rounded-md p-1 text-sand-300 transition-colors hover:bg-white/10 hover:text-cream" aria-label="إغلاق التنبيه">
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
