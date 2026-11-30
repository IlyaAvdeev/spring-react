"use client";

import { Clock, RotateCcw, Settings2, Trophy } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { IconButton } from "@/components/ui/icon-button";
import { formatDuration } from "@/lib/utils";

type GameHeaderProps = {
  currentAttempt: number;
  maxAttempts: number;
  elapsedSeconds: number;
  isFinished: boolean;
  onOpenSettings: () => void;
  onRestart: () => void;
  onShowResults: () => void;
};

export function GameHeader({
  currentAttempt,
  maxAttempts,
  elapsedSeconds,
  isFinished,
  onOpenSettings,
  onRestart,
  onShowResults,
}: GameHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-2 border-b border-border/70 bg-surface/60 px-3 py-2 backdrop-blur sm:px-5">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-base font-black text-primary-foreground shadow-sm">
          5
        </span>

        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold tracking-[0.16em] text-foreground">
            5 БУКВ
          </p>
          <p className="flex items-center gap-1 truncate text-[11px] text-muted">
            <span>
              Попытка {currentAttempt} из {maxAttempts}
            </span>
            <span aria-hidden="true">·</span>
            <Clock className="h-3 w-3" aria-hidden="true" />
            <span className="tabular-nums">
              {formatDuration(elapsedSeconds)}
            </span>
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {isFinished && (
          <IconButton label="Показать результат" onClick={onShowResults}>
            <Trophy aria-hidden="true" />
          </IconButton>
        )}

        <IconButton label="Настройки" onClick={onOpenSettings}>
          <Settings2 aria-hidden="true" />
        </IconButton>

        <IconButton label="Новая игра" onClick={onRestart}>
          <RotateCcw aria-hidden="true" />
        </IconButton>

        <ThemeToggle />
      </div>
    </header>
  );
}
