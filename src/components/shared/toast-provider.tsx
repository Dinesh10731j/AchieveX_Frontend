"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import gsap from "gsap";

import { cn } from "@/lib/utils/cn";
import { subscribeToast, type ToastPayload } from "@/lib/utils/toast";

type ToastItem = Required<Pick<ToastPayload, "id" | "title">> &
  Pick<ToastPayload, "description"> & {
    type: "success" | "error" | "info";
    duration: number;
  };

function toToastItem(payload: ToastPayload): ToastItem {
  return {
    id: payload.id ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: payload.title,
    description: payload.description,
    type: payload.type ?? "info",
    duration: payload.duration ?? 3600,
  };
}

function ToastCard({ toast, onClose }: { toast: ToastItem; onClose: (id: string) => void }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(ref.current, { x: 28, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "power3.out" });
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      onClose(toast.id);
    }, toast.duration);

    return () => window.clearTimeout(timeout);
  }, [onClose, toast.duration, toast.id]);

  const icon =
    toast.type === "success" ? (
      <CheckCircle2 className="size-4 text-secondary" />
    ) : toast.type === "error" ? (
      <TriangleAlert className="size-4 text-accent" />
    ) : (
      <Info className="size-4 text-primary" />
    );

  return (
    <div
      ref={ref}
      className={cn(
        "pointer-events-auto flex w-full items-start gap-3 rounded-xl border bg-surface/95 p-3 shadow-soft backdrop-blur",
        toast.type === "success" && "border-secondary/50",
        toast.type === "error" && "border-accent/55",
        toast.type === "info" && "border-primary/45",
      )}
    >
      <span className="mt-0.5">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-text">{toast.title}</p>
        {toast.description ? <p className="mt-0.5 text-sm text-text-dim">{toast.description}</p> : null}
      </div>
      <button
        type="button"
        onClick={() => onClose(toast.id)}
        className="rounded-md p-1 text-text-dim transition hover:bg-surface-muted hover:text-text"
        aria-label="Dismiss notification"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

export function ToastProvider() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    return subscribeToast((payload) => {
      setToasts((prev) => [...prev, toToastItem(payload)]);
    });
  }, []);

  const closeToast = useMemo(
    () => (id: string) => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    },
    [],
  );

  if (!toasts.length) return null;

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[110] flex w-[min(92vw,380px)] flex-col gap-2 sm:right-6 sm:top-6">
      {toasts.map((item) => (
        <ToastCard key={item.id} toast={item} onClose={closeToast} />
      ))}
    </div>
  );
}
