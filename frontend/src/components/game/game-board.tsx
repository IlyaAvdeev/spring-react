"use client";

import { GameTile } from "@/components/game/game-tile";
import { useElementSize } from "@/hooks/use-element-size";
import {
  MAX_TILE_SIZE,
  MIN_TILE_SIZE,
  REVEAL_STAGGER_MS,
} from "@/lib/constants";
import { STATUS_LABELS } from "@/lib/status-styles";
import type {
  GamePhase,
  GameSettings,
  GuessEvaluation,
} from "@/lib/types";
import { cn } from "@/lib/utils";

type GameBoardProps = {
  settings: GameSettings;
  guesses: readonly string[];
  evaluations: readonly GuessEvaluation[];
  currentGuess: string;
  phase: GamePhase;
  shakeRow: number | null;
};

const BOARD_HORIZONTAL_PADDING = 16;
const BOARD_VERTICAL_PADDING = 8;

export function GameBoard({
  settings,
  guesses,
  evaluations,
  currentGuess,
  phase,
  shakeRow,
}: GameBoardProps) {
  const { ref, width, height } = useElementSize<HTMLDivElement>();

  const columns = settings.wordLength;
  const rows = settings.maxAttempts;
  const gap = rows >= 8 ? 4 : 6;

  const availableWidth = Math.max(0, width - BOARD_HORIZONTAL_PADDING);
  const availableHeight = Math.max(0, height - BOARD_VERTICAL_PADDING);

  const measuredWidth = (availableWidth - gap * (columns - 1)) / columns;
  const measuredHeight = (availableHeight - gap * (rows - 1)) / rows;
  const measuredTile = Math.floor(Math.min(measuredWidth, measuredHeight));

  const tileSize =
    width > 0 && height > 0
      ? Math.min(MAX_TILE_SIZE, Math.max(MIN_TILE_SIZE, measuredTile))
      : 44;

  return (
    <div
      ref={ref}
      className="flex min-h-0 w-full flex-1 items-center justify-center px-2 py-1"
    >
      <div
        role="grid"
        aria-label={`Игровое поле: ${columns} букв, ${rows} попыток`}
        className="flex flex-col"
        style={{ gap }}
      >
        {Array.from({ length: rows }, (_, rowIndex) => {
          const submittedGuess = guesses[rowIndex];
          const isSubmitted = submittedGuess !== undefined;
          const isCurrent =
            phase === "playing" && rowIndex === guesses.length;
          const rowWord = submittedGuess ?? (isCurrent ? currentGuess : "");
          const evaluation = evaluations[rowIndex];
          const isShaking = shakeRow === rowIndex;

          const accessibleLabel = evaluation
            ? Array.from(rowWord).map((letter, index) => {
                const status = evaluation[index]?.status;
                return status
                  ? `${letter} — ${STATUS_LABELS[status]}`
                  : letter;
              }).join(", ")
            : isCurrent
              ? `Текущий ввод: ${rowWord || "пусто"}`
              : "Пустая строка";

          return (
            <div
              key={rowIndex}
              role="row"
              className={cn("grid", isShaking && "animate-row-shake")}
              style={{
                gridTemplateColumns: `repeat(${columns}, ${tileSize}px)`,
                gap,
              }}
            >
              <span className="sr-only">{accessibleLabel}</span>

              {Array.from({ length: columns }, (_, columnIndex) => (
                <GameTile
                  key={columnIndex}
                  letter={rowWord[columnIndex] ?? ""}
                  status={evaluation?.[columnIndex]?.status}
                  revealed={isSubmitted}
                  delay={columnIndex * REVEAL_STAGGER_MS}
                  size={tileSize}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
