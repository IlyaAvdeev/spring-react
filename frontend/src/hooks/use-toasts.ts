"use client";

import { useEffect, useRef, useState } from "react";
import { TOAST_DURATION_MS } from "@/lib/constants";
import type { ToastVariant } from "@/lib/types";

export type Toast = {
  id: number;
  message: string;
  variant: ToastVariant;
};

const MAX_VISIBLE_TOASTS = 3;

export function useToasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  useEffect(() => {
    const activeTimers = timers.current;

    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  function dismissToast(id: number) {
    const timer = timers.current.get(id);

    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }

    setToasts((current) => current.filter((toast) => toast.id !== id));
  }

  function showToast(message: string, variant: ToastVariant = "error") {
    nextId.current += 1;
    const id = nextId.current;

    setToasts((current) => [
      ...current.slice(-(MAX_VISIBLE_TOASTS - 1)),
      { id, message, variant },
    ]);

    const timer = setTimeout(() => {
      dismissToast(id);
    }, TOAST_DURATION_MS);

    timers.current.set(id, timer);
  }

  return { toasts, showToast, dismissToast };
}
