"use client";

import { Play } from "lucide-react";
import {
  ATTEMPT_OPTIONS,
  WORD_LENGTH_OPTIONS,
  type GameSettings,
} from "@/lib/types";
import { cn } from "@/lib/utils";

type SettingsPanelProps = {
  value: GameSettings;
  onChange: (value: GameSettings) => void;
  onSubmit: () => void;
  submitLabel: string;
  className?: string;
};

export function SettingsPanel({
  value,
  onChange,
  onSubmit,
  submitLabel,
  className,
}: SettingsPanelProps) {
  return (
    <form
      className={cn("space-y-5", className)}
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-foreground">
          Длина слова
        </legend>

        <div className="grid grid-cols-5 gap-1 rounded-2xl bg-surface-muted p-1">
          {WORD_LENGTH_OPTIONS.map((length) => {
            const isActive = value.wordLength === length;

            return (
              <button
                key={length}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange({ ...value, wordLength: length })}
                className={cn(
                  "rounded-xl px-1 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted hover:bg-surface hover:text-foreground",
                )}
              >
                {length}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted">
          От 4 до 8 букв · сейчас {value.wordLength}
        </p>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-foreground">
          Количество попыток
        </legend>

        <div className="grid grid-cols-7 gap-1 rounded-2xl bg-surface-muted p-1">
          {ATTEMPT_OPTIONS.map((attempts) => {
            const isActive = value.maxAttempts === attempts;

            return (
              <button
                key={attempts}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange({ ...value, maxAttempts: attempts })}
                className={cn(
                  "rounded-xl px-0.5 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted hover:bg-surface hover:text-foreground",
                )}
              >
                {attempts}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted">
          От 4 до 10 попыток · сейчас {value.maxAttempts}
        </p>
      </fieldset>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 active:scale-[0.99]"
      >
        <Play className="h-4 w-4" aria-hidden="true" />
        {submitLabel}
      </button>
    </form>
  );
}
