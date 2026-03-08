import { useEffect, useState } from 'react';

export type ToastType = 'success' | 'error' | 'loading';

export interface ToastMessage {
    id: number;
    message: string;
    type: ToastType;
}

interface Props {
    toasts: ToastMessage[];
    onRemove: (id: number) => void;
}

const ICONS: Record<ToastType, string> = {
    success: '✅',
    error: '❌',
    loading: '⏳',
};

function ToastItem({ toast, onRemove }: { toast: ToastMessage; onRemove: (id: number) => void }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Animate in
        requestAnimationFrame(() => setVisible(true));

        if (toast.type !== 'loading') {
            const timer = setTimeout(() => {
                setVisible(false);
                setTimeout(() => onRemove(toast.id), 300);
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [toast, onRemove]);

    return (
        <div
            className={`toast toast-${toast.type}${visible ? ' toast-visible' : ''}`}
            role={toast.type === 'error' ? 'alert' : 'status'}
        >
            <span className="toast-icon" aria-hidden="true">{ICONS[toast.type]}</span>
            <span className="toast-msg">{toast.message}</span>
            <button className="toast-close" onClick={() => onRemove(toast.id)} aria-label="Dismiss">✕</button>
        </div>
    );
}

export function Toast({ toasts, onRemove }: Props) {
    if (toasts.length === 0) return null;
    return (
        <div className="toast-container" aria-live="polite">
            {toasts.map((t) => (
                <ToastItem key={t.id} toast={t} onRemove={onRemove} />
            ))}
        </div>
    );
}

// Hook to manage toasts
export function useToast() {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);
    let idCounter = 0;

    const addToast = (message: string, type: ToastType) => {
        const id = ++idCounter + Date.now();
        setToasts((prev) => {
            // Replace loading toasts with new one for cleaner UX
            const filtered = type !== 'loading' ? prev.filter((t) => t.type !== 'loading') : prev;
            return [...filtered, { id, message, type }];
        });
        return id;
    };

    const removeToast = (id: number) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return { toasts, addToast, removeToast };
}
