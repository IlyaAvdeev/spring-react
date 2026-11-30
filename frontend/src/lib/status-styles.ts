import type { LetterStatus } from "./types";

export const STATUS_TILE_CLASSES: Record<LetterStatus, string> = {
  correct: "border-tile-correct bg-tile-correct text-white",
  present: "border-tile-present bg-tile-present text-white",
  absent: "border-tile-absent bg-tile-absent text-white",
};

export const STATUS_KEY_CLASSES: Record<LetterStatus, string> = {
  correct: "bg-tile-correct text-white hover:bg-tile-correct",
  present: "bg-tile-present text-white hover:bg-tile-present",
  absent: "bg-tile-absent text-white hover:bg-tile-absent",
};

export const STATUS_LABELS: Record<LetterStatus, string> = {
  correct: "на своём месте",
  present: "есть в слове",
  absent: "нет в слове",
};
