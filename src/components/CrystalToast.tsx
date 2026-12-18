import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { CrystalButton } from './CrystalButton';

export type FortressToastTone = 'arctic' | 'solar' | 'biosphere' | 'rao';

export interface FortressToastInput {
  title: string;
  message: string;
  tone?: FortressToastTone;
  durationMs?: number;
}

interface ToastItem extends FortressToastInput {
  id: string;
}

interface ToastContextValue {
  pushToast: (toast: FortressToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useFortressToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useFortressToast must be used within CrystalToastProvider');
  }
  return ctx;
}

function ToastEntry({
  toast,
  stackIndex,
  onDismiss,
}: {
  toast: ToastItem;
  stackIndex: number;
  onDismiss: (id: string) => void;
}) {
  const elRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    try {
      if ('showPopover' in el && !el.matches(':popover-open')) {
        (el as HTMLElement & { showPopover: () => void }).showPopover();
      }
    } catch {
      // Safe fallback if browser blocks popover in test harness
    }
  }, []);

  useEffect(() => {
    const duration = toast.durationMs ?? 5500;
    if (duration <= 0) return;

    const timer = window.setInterval(() => {
      if (!pausedRef.current) {
        onDismiss(toast.id);
      }
    }, duration);

    return () => window.clearInterval(timer);
  }, [toast.durationMs, toast.id, onDismiss]);

  const toneClass = toast.tone && toast.tone !== 'arctic' ? `crystal-toast--${toast.tone}` : '';

  return (
    <div
      ref={elRef}
      className={`crystal-toast ${toneClass}`.trim()}
      style={{ insetBlockEnd: `${1.25 + stackIndex * 6.2}rem` }}
      {...({ popover: 'manual' } as Record<string, string>)}
      onFocus={() => {
        pausedRef.current = true;
      }}
      onBlur={() => {
        pausedRef.current = false;
      }}
    >
      <div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.9rem',
            color: 'var(--text-primary)',
          }}
        >
          {toast.title}
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
          {toast.message}
        </div>
      </div>
      <CrystalButton
        variant="ghost"
        size="sm"
        aria-label={`Dismiss ${toast.title}`}
        onClick={() => onDismiss(toast.id)}
      >
        ✕
      </CrystalButton>
    </div>
  );
}

export function CrystalToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback((input: FortressToastInput) => {
    counterRef.current += 1;
    const id = `fortress-toast-${counterRef.current}`;
    const next: ToastItem = { ...input, id };
    setToasts((prev) => [next, ...prev].slice(0, 4));

    const spoken = `${input.title}. ${input.message}`;
    const docWithNotify = document as Document & { ariaNotify?: (msg: string) => void };
    if (typeof docWithNotify.ariaNotify === 'function') {
      docWithNotify.ariaNotify(spoken);
    } else {
      setLiveAnnouncement(spoken);
    }
  }, []);

  return (
    <ToastContext.Provider value={{ pushToast }}>
      {children}
      <div className="crystal-toast-region" role="region" aria-label="Fortress Notifications">
        <div className="visually-hidden" aria-live="polite">
          {liveAnnouncement}
        </div>
        {toasts.map((toast, idx) => (
          <ToastEntry key={toast.id} toast={toast} stackIndex={idx} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
