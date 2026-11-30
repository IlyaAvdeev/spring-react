"use client";

import { useEffect, useRef, useState } from "react";
import {
  REVEAL_DURATION_MS,
  REVEAL_STAGGER_MS,
  SHAKE_DURATION_MS,
} from "@/lib/constants";
import { isWordInDictionary, pickRandomWord } from "@/lib/dictionary";
import { computeKeyStatuses, evaluateGuess, isLetterKey } from "@/lib/game";
import type {
  GamePhase,
  GameSettings,
  GuessEvaluation,
  ToastVariant,
} from "@/lib/types";

type UseGameOptions = {
  initialSettings: GameSettings;
  onToast: (message: string, variant?: ToastVariant) => void;
};

const REVEAL_BUFFER_MS = 120;

export function useGame({ initialSettings, onToast }: UseGameOptions) {
  const [settings, setSettings] = useState<GameSettings>(initialSettings);
  const [answer, setAnswer] = useState(() =>
    pickRandomWord(initialSettings.wordLength),
  );
  const [guesses, setGuesses] = useState<string[]>([]);
  const [evaluations, setEvaluations] = useState<GuessEvaluation[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [phase, setPhase] = useState<GamePhase>("playing");
  const [shakeRow, setShakeRow] = useState<number | null>(null);
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [finishedAt, setFinishedAt] = useState<number | null>(null);

  const revealTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const shakeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const revealTimeout = revealTimer;
    const shakeTimeout = shakeTimer;

    return () => {
      if (revealTimeout.current) {
        clearTimeout(revealTimeout.current);
      }
      if (shakeTimeout.current) {
        clearTimeout(shakeTimeout.current);
      }
    };
  }, []);

  function clearRevealTimer() {
    if (revealTimer.current) {
      clearTimeout(revealTimer.current);
      revealTimer.current = null;
    }
  }

  function clearShakeTimer() {
    if (shakeTimer.current) {
      clearTimeout(shakeTimer.current);
      shakeTimer.current = null;
    }
  }

  function restart(nextSettings: GameSettings = settings) {
    clearRevealTimer();
    clearShakeTimer();
    setSettings(nextSettings);
    setAnswer(pickRandomWord(nextSettings.wordLength));
    setGuesses([]);
    setEvaluations([]);
    setCurrentGuess("");
    setPhase("playing");
    setShakeRow(null);
    setStartedAt(Date.now());
    setFinishedAt(null);
  }

  function triggerShake(rowIndex: number) {
    clearShakeTimer();
    setShakeRow(rowIndex);
    shakeTimer.current = setTimeout(() => {
      setShakeRow(null);
      shakeTimer.current = null;
    }, SHAKE_DURATION_MS);
  }

  function submitGuess() {
    if (phase !== "playing") {
      return;
    }

    const normalizedGuess = currentGuess.toUpperCase();

    if (normalizedGuess.length < settings.wordLength) {
      onToast("Недостаточно букв", "error");
      triggerShake(guesses.length);
      return;
    }

    if (!isWordInDictionary(normalizedGuess)) {
      onToast("Слово не найдено в словаре", "error");
      triggerShake(guesses.length);
      return;
    }

    const evaluation = evaluateGuess(normalizedGuess, answer);
    const nextGuesses = [...guesses, normalizedGuess];

    setGuesses(nextGuesses);
    setEvaluations((current) => [...current, evaluation]);
    setCurrentGuess("");
    setPhase("revealing");
    clearRevealTimer();

    const revealDuration =
      REVEAL_STAGGER_MS * (settings.wordLength - 1) +
      REVEAL_DURATION_MS +
      REVEAL_BUFFER_MS;

    revealTimer.current = setTimeout(() => {
      revealTimer.current = null;

      if (normalizedGuess === answer) {
        setPhase("won");
        setFinishedAt(Date.now());
        return;
      }

      if (nextGuesses.length >= settings.maxAttempts) {
        setPhase("lost");
        setFinishedAt(Date.now());
        return;
      }

      setPhase("playing");
    }, revealDuration);
  }

  function handleKey(key: string) {
    if (phase !== "playing") {
      return;
    }

    if (key === "ENTER") {
      submitGuess();
      return;
    }

    if (key === "BACKSPACE") {
      setCurrentGuess((current) => current.slice(0, -1));
      return;
    }

    if (!isLetterKey(key)) {
      return;
    }

    const normalizedKey = key === "Ё" ? "Е" : key;
    setCurrentGuess((current) =>
      current.length < settings.wordLength ? current + normalizedKey : current,
    );
  }

  return {
    settings,
    answer,
    guesses,
    evaluations,
    currentGuess,
    phase,
    shakeRow,
    startedAt,
    finishedAt,
    keyStatuses: computeKeyStatuses(evaluations),
    restart,
    handleKey,
  };
}
