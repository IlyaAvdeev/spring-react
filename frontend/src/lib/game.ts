import { STATUS_PRIORITY } from "./constants";
import type {
  GuessEvaluation,
  LetterEvaluation,
  LetterStatus,
} from "./types";

/**
 * Evaluates a guess with the classic Wordle rules for duplicate letters:
 * every letter from the answer can only be "spent" once.
 */
export function evaluateGuess(
  guess: string,
  answer: string,
): readonly LetterEvaluation[] {
  const answerLetters = Array.from(answer);
  const result: LetterEvaluation[] = Array.from(guess, (letter) => ({
    letter,
    status: "absent",
  }));
  const unusedLetters = new Map<string, number>();

  result.forEach(({ letter }, index) => {
    if (letter === answerLetters[index]) {
      result[index] = { letter, status: "correct" };
      return;
    }

    const answerLetter = answerLetters[index];
    unusedLetters.set(
      answerLetter,
      (unusedLetters.get(answerLetter) ?? 0) + 1,
    );
  });

  result.forEach(({ letter, status }, index) => {
    if (status === "correct") {
      return;
    }

    const available = unusedLetters.get(letter) ?? 0;
    if (available > 0) {
      result[index] = { letter, status: "present" };
      unusedLetters.set(letter, available - 1);
    }
  });

  return result;
}

/**
 * Builds the state of the on-screen keyboard. A letter never loses its
 * highest known status: a green letter stays green even if a later guess
 * reports it as yellow or grey.
 */
export function computeKeyStatuses(
  evaluations: readonly GuessEvaluation[],
): Record<string, LetterStatus> {
  const statuses: Record<string, LetterStatus> = {};

  for (const evaluation of evaluations) {
    for (const { letter, status } of evaluation) {
      const current = statuses[letter];
      if (!current || STATUS_PRIORITY[status] > STATUS_PRIORITY[current]) {
        statuses[letter] = status;
      }
    }
  }

  return statuses;
}

export function isLetterKey(key: string): boolean {
  return /^[А-ЯЁ]$/.test(key);
}
