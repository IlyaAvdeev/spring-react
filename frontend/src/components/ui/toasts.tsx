"use client";

import { AlertTriangle, Info, X } from "lucide-react";
import type { Toast } from "@/hooks/use-toasts";
import { cn } from "@/lib/utils";

type ToastsProps = {
  toasts: Toast[];
  onDismiss: (id: number) => void;
};

export function Toasts({ toasts, onDismiss }: ToastsProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-0 top-16 z-[60] flex flex-col items-center gap-2 px-4"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            "animate-toast-in pointer-events-auto flex w-full max-w-sm items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-sm font-medium shadow-lg backdrop-blur",
            toast.variant === "error"
              ? "border-red-500/30 bg-red-50/95 text-red-800 dark:bg-red-950/90 dark:text-red-200"
              : "border-primary/30 bg-surface/95 text-foreground",
          )}
        >
          {toast.variant === "error" ? (
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Info className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          )}

          <span className="flex-1">{toast.message}</span>

          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            onPointerDown={(event) => event.preventDefault()}
            aria-label="Закрыть уведомление"
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full opacity-70 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
