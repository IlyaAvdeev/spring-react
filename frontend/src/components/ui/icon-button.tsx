"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type IconButtonProps = {
  label: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
};

export function IconButton({
  label,
  onClick,
  children,
  className,
}: IconButtonProps) {
  return (
    <button
      type="button"
      onClick={(event) => {
        onClick();
        if (event.detail > 0) {
          event.currentTarget.blur();
        }
      }}
      onPointerDown={(event) => event.preventDefault()}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted shadow-sm transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 [&_svg]:h-4 [&_svg]:w-4",
        className,
      )}
    >
      {children}
    </button>
  );
}
