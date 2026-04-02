export type ToastType = "success" | "error" | "info";

export type ToastPayload = {
  id?: string;
  type?: ToastType;
  title: string;
  description?: string;
  duration?: number;
};

type ToastListener = (toast: ToastPayload) => void;

const listeners = new Set<ToastListener>();

function emit(payload: ToastPayload) {
  listeners.forEach((listener) => listener(payload));
}

export function subscribeToast(listener: ToastListener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const toast = {
  show(payload: ToastPayload) {
    emit(payload);
  },
  success(title: string, description?: string, duration?: number) {
    emit({ type: "success", title, description, duration });
  },
  error(title: string, description?: string, duration?: number) {
    emit({ type: "error", title, description, duration });
  },
  info(title: string, description?: string, duration?: number) {
    emit({ type: "info", title, description, duration });
  },
};
