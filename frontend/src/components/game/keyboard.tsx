"use client";

import { CornerDownLeft, Delete } from "lucide-react";
import { KEYBOARD_ROWS } from "@/lib/constants";
import { STATUS_KEY_CLASSES } from "@/lib/status-styles";
import type { LetterStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type KeyboardProps = {
  keyStatuses: Record<string, LetterStatus>;
  onKey: (key: string) => void;
  disabled: boolean;
};

const SPECIAL_KEYS = new Set(["ENTER", "BACKSPACE"]);

export function Keyboard({ keyStatuses, onKey, disabled }: KeyboardProps) {
  return (
    <div
      className="w-full border-t border-border/70 bg-background/95 px-1 pt-2 backdrop-blur sm:px-3 sm:pt-3"
      style={{
        paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
      }}
    >
      <div className="mx-auto w-full max-w-2xl select-none">
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={cn(
              "mb-1 flex justify-center gap-1 sm:mb-1.5 sm:gap-1.5",
              rowIndex === 1 && "px-2 sm:px-5",
            )}
          >
            {row.map((key) => {
              const isSpecial = SPECIAL_KEYS.has(key);
              const status = keyStatuses[key];
              const label =
                key === "ENTER"
                  ? "Ввод"
                  : key === "BACKSPACE"
                    ? "Удалить букву"
                    : key;

              return (
                <button
                  key={key}
                  type="button"
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={(event) => {
                    onKey(key);
                    // Pointer interactions should not leave focus on a key,
                    // otherwise the next physical Enter would re-activate it.
                    if (event.detail > 0) {
                      event.currentTarget.blur();
                    }
                  }}
                  disabled={disabled}
                  aria-label={key === "BACKSPACE" ? "Backspace" : label}
                  title={label}
                  style={isSpecial ? { flexGrow: 1.7 } : undefined}
                  className={cn(
                    "flex h-10 min-w-0 flex-1 items-center justify-center gap-1 rounded-md border-b-2 px-1 text-xs font-bold uppercase transition sm:h-12 sm:text-sm",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                    "disabled:pointer-events-none disabled:opacity-50",
                    status
                      ? STATUS_KEY_CLASSES[status]
                      : "border-black/10 bg-key text-key-foreground hover:brightness-95 dark:border-black/30 dark:hover:brightness-110",
                  )}
                >
                  {key === "ENTER" ? (
                    <>
                      <CornerDownLeft
                        className="hidden h-4 w-4 sm:block"
                        aria-hidden="true"
                      />
                      <span>Ввод</span>
                    </>
                  ) : key === "BACKSPACE" ? (
                    <>
                      <Delete className="h-4 w-4 sm:hidden" aria-hidden="true" />
                      <span className="hidden sm:inline">Backspace</span>
                      <Delete
                        className="hidden h-4 w-4 sm:block"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    key
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
