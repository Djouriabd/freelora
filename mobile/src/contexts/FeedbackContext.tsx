import {
  createContext,
  use,
  useCallback,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';

import { Dialog, type DialogOptions } from '@/components/ui/Dialog';
import { Toast, type ToastTone } from '@/components/ui/Toast';

interface FeedbackValue {
  toast(message: string, tone?: ToastTone): void;
  /** Resolves true when the person confirms. */
  confirm(options: DialogOptions): Promise<boolean>;
}

const FeedbackContext = createContext<FeedbackValue | null>(null);

export function FeedbackProvider({ children }: PropsWithChildren) {
  const [message, setMessage] = useState<{ id: number; text: string; tone: ToastTone } | null>(null);
  const [dialog, setDialog] = useState<DialogOptions | null>(null);
  const resolver = useRef<((confirmed: boolean) => void) | null>(null);

  const toast = useCallback((text: string, tone: ToastTone = 'success') => {
    setMessage((current) => ({ id: (current?.id ?? 0) + 1, text, tone }));
  }, []);
  const hideToast = useCallback(() => setMessage(null), []);

  const settle = useCallback((confirmed: boolean) => {
    resolver.current?.(confirmed);
    resolver.current = null;
    setDialog(null);
  }, []);

  const confirm = useCallback((options: DialogOptions) => {
    resolver.current?.(false);
    setDialog(options);
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve;
    });
  }, []);

  const value = useMemo(() => ({ toast, confirm }), [toast, confirm]);
  return (
    <FeedbackContext value={value}>
      {children}
      {message && (
        <Toast key={message.id} message={message.text} tone={message.tone} onHide={hideToast} />
      )}
      <Dialog options={dialog} onSettle={settle} />
    </FeedbackContext>
  );
}

export function useFeedback() {
  const value = use(FeedbackContext);
  if (!value) throw new Error('useFeedback must be used inside FeedbackProvider');
  return value;
}
