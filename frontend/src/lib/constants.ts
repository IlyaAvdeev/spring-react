import type { GameSettings, LetterStatus } from "./types";

export const DEFAULT_SETTINGS: GameSettings = {
  wordLength: 5,
  maxAttempts: 6,
};

export const REVEAL_STAGGER_MS = 150;
export const REVEAL_DURATION_MS = 500;
export const SHAKE_DURATION_MS = 460;
export const TOAST_DURATION_MS = 2600;

export const MIN_TILE_SIZE = 18;
export const MAX_TILE_SIZE = 58;

export const STATUS_PRIORITY: Record<LetterStatus, number> = {
  absent: 0,
  present: 1,
  correct: 2,
};

export const KEYBOARD_ROWS: readonly (readonly string[])[] = [
  ["Й", "Ц", "У", "К", "Е", "Н", "Г", "Ш", "Щ", "З", "Х", "Ъ"],
  ["Ф", "Ы", "В", "А", "П", "Р", "О", "Л", "Д", "Ж", "Э"],
  ["ENTER", "Я", "Ч", "С", "М", "И", "Т", "Ь", "Б", "Ю", "BACKSPACE"],
];

/**
 * Maps Latin keys of a QWERTY layout to the Russian ЙЦУКЕН layout.
 * `event.code` is layout independent, so a player with an English keyboard
 * layout can still type Cyrillic letters during the game.
 */
export const LATIN_TO_CYRILLIC: Record<string, string> = {
  q: "Й",
  w: "Ц",
  e: "У",
  r: "К",
  t: "Е",
  y: "Н",
  u: "Г",
  i: "Ш",
  o: "Щ",
  p: "З",
  "[": "Х",
  "]": "Ъ",
  a: "Ф",
  s: "Ы",
  d: "В",
  f: "А",
  g: "П",
  h: "Р",
  j: "О",
  k: "Л",
  l: "Д",
  ";": "Ж",
  "'": "Э",
  z: "Я",
  x: "Ч",
  c: "С",
  v: "М",
  b: "И",
  n: "Т",
  m: "Ь",
  ",": "Б",
  ".": "Ю",
};

export const THEME_STORAGE_KEY = "five-letters-theme";
