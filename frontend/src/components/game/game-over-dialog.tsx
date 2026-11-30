"use client";

import { useId } from "react";
import {
  Frown,
  RefreshCw,
  SlidersHorizontal,
  Trophy,
} from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import type { WordLength } from "@/lib/types";
import { formatDuration, pluralizeAttempts, pluralizeLetters } from "@/lib/utils";

type GameOverDialogProps = {
  open: boolean;
  won: boolean;
  answer: string;
  attemptsUsed: number;
  maxAttempts: number;
  wordLength: WordLength;
  elapsedSeconds: number;
  onPlayAgain: () => void;
  onChangeSettings: () => void;
  onClose: () => void;
};

type StatCardProps = {
  label: string;
  value: string;
};

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-2xl bg-surface-muted px-3 py-2.5 text-center">
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted">
        {label}
      </p>
      <p className="mt-0.5 text-lg font-black tabular-nums text-foreground">
        {value}
      </p>
    </div>
  );
}

export function GameOverDialog({
  open,
  won,
  answer,
  attemptsUsed,
  maxAttempts,
  wordLength,
  elapsedSeconds,
  onPlayAgain,
  onChangeSettings,
  onClose,
}: GameOverDialogProps) {
  const titleId = useId();
  const answerLetters = Array.from(answer);

  return (
    <Dialog open={open} onClose={onClose} labelledBy={titleId}>
      <div className="flex flex-col items-center pb-1 text-center">
        <span
          className={
            won
              ? "flex h-14 w-14 items-center justify-center rounded-2xl bg-tile-correct/15 text-tile-correct"
              : "flex h-14 w-14 items-center justify-center rounded-2xl bg-tile-present/15 text-tile-present"
          }
        >
          {won ? (
            <Trophy className="h-7 w-7" aria-hidden="true" />
          ) : (
            <Frown className="h-7 w-7" aria-hidden="true" />
          )}
        </span>

        <h2
          id={titleId}
          className="mt-3 text-2xl font-black tracking-tight text-foreground"
        >
          {won ? "Победа!" : "Слово не угадано"}
        </h2>

        <p className="mt-1 max-w-xs text-sm text-muted">
          {won
            ? `Вы угадали слово за ${attemptsUsed} ${pluralizeAttempts(attemptsUsed)}.`
            : "Попытки закончились. В следующий раз обязательно получится!"}
        </p>
      </div>

      <div className="mt-5 rounded-2xl border border-border bg-surface-muted/50 p-3">
        <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-wider text-muted">
          Загаданное слово
        </p>

        <div className="flex flex-wrap items-center justify-center gap-1">
          {answerLetters.map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="flex h-9 min-w-[2rem] items-center justify-center rounded-lg border-2 border-tile-correct bg-tile-correct px-1.5 text-base font-extrabold uppercase text-white"
              aria-hidden="true"
            >
              {letter}
            </span>
          ))}
          <span className="sr-only">{answer}</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatCard label="Попытки" value={`${attemptsUsed} / ${maxAttempts}`} />
        <StatCard label="Время" value={formatDuration(elapsedSeconds)} />
        <StatCard
          label="Слово"
          value={`${wordLength} ${pluralizeLetters(wordLength)}`}
        />
      </div>

      <div className="mt-5 space-y-2">
        <button
          type="button"
          onClick={onPlayAgain}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 active:scale-[0.99]"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Сыграть ещё
        </button>

        <button
          type="button"
          onClick={onChangeSettings}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-border bg-surface px-4 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Изменить настройки
        </button>
      </div>
    </Dialog>
  );
}
