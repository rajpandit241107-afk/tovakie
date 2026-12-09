import { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 4000);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2.5"
      >
        {toasts.map((toast) => {
          const styles =
            toast.type === 'error'
              ? 'border-[#C84B31] bg-[#FBF8F1] text-[#22201E]'
              : toast.type === 'info'
              ? 'border-[#1B365D] bg-[#FBF8F1] text-[#22201E]'
              : 'border-[#4A6B53] bg-[#FBF8F1] text-[#22201E]';

          const Icon =
            toast.type === 'error'
              ? AlertCircle
              : toast.type === 'info'
              ? Info
              : CheckCircle2;

          const iconColor =
            toast.type === 'error'
              ? 'text-[#C84B31]'
              : toast.type === 'info'
              ? 'text-[#1B365D]'
              : 'text-[#4A6B53]';

          return (
            <div
              key={toast.id}
              className={`washi-card-elevated flex items-start gap-3 rounded-xl border-l-4 p-4 transition-all ${styles}`}
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} />
              <p className="text-sm font-medium leading-snug">{toast.message}</p>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-auto rounded-lg p-1 text-[#5C574F] hover:bg-[#EFE8D8] hover:text-[#22201E]"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
