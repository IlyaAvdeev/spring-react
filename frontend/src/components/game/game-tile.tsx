"use client";

import type { CSSProperties } from "react";
import { STATUS_TILE_CLASSES } from "@/lib/status-styles";
import type { LetterStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

type GameTileProps = {
  letter?: string;
  status?: LetterStatus;
  revealed: boolean;
  delay: number;
  size: number;
};

export function GameTile({
  letter = "",
  status,
  revealed,
  delay,
  size,
}: GameTileProps) {
  const isFilled = letter.length > 0;
  const fontSize = Math.max(10, Math.round(size * 0.46));
  const backFaceClass = status
    ? STATUS_TILE_CLASSES[status]
    : "border-border bg-surface text-foreground";

  const flipStyle = {
    "--flip-delay": `${delay}ms`,
  } as CSSProperties;

  return (
    <div
      className="[perspective:900px]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div
        className="tile-inner relative h-full w-full"
        data-revealed={revealed}
        style={flipStyle}
      >
        <div
          key={`front-${letter}`}
          className={cn(
            "tile-face flex items-center justify-center rounded-lg border-2 font-extrabold uppercase leading-none",
            isFilled
              ? "border-border-strong bg-surface text-foreground"
              : "border-border bg-surface-muted/60 text-foreground",
          )}
          style={{ fontSize }}
        >
          <span className={cn(isFilled && !revealed && "animate-tile-pop")}>
            {letter}
          </span>
        </div>

        <div
          className={cn(
            "tile-face tile-face-back flex items-center justify-center rounded-lg border-2 font-extrabold uppercase leading-none",
            backFaceClass,
          )}
          style={{ fontSize }}
        >
          {letter}
        </div>
      </div>
    </div>
  );
}
