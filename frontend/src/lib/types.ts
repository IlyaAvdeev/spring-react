export const WORD_LENGTH_OPTIONS = [4, 5, 6, 7, 8] as const;

export type WordLength = (typeof WORD_LENGTH_OPTIONS)[number];

export const ATTEMPT_OPTIONS = [4, 5, 6, 7, 8, 9, 10] as const;

export type AttemptsCount = (typeof ATTEMPT_OPTIONS)[number];

export type GameSettings = {
  wordLength: WordLength;
  maxAttempts: AttemptsCount;
};

export type LetterStatus = "correct" | "present" | "absent";

export type LetterEvaluation = {
  letter: string;
  status: LetterStatus;
};

export type GuessEvaluation = readonly LetterEvaluation[];

export type GamePhase = "playing" | "revealing" | "won" | "lost";

export type ToastVariant = "error" | "info";
