import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm animate-toast"
    >
      <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-deep-ocean text-white shadow-2xl border border-white/15">
        <CheckCircle2 className="w-5 h-5 text-aqua shrink-0" aria-hidden="true" />
        <p className="text-xs sm:text-sm font-medium leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
