"use client";

import { useEffect, useState } from "react";

export function useElapsedSeconds(
  startedAt: number,
  finishedAt: number | null,
): number {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (finishedAt !== null) {
      return;
    }

    const timer = window.setInterval(() => setNow(Date.now()), 1000);

    return () => window.clearInterval(timer);
  }, [finishedAt]);

  const end = finishedAt ?? now;

  return Math.max(0, Math.floor((end - startedAt) / 1000));
}
