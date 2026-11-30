"use client";

import { useState } from "react";
import { GameBoard } from "@/components/game/game-board";
import { GameHeader } from "@/components/game/game-header";
import { GameOverDialog } from "@/components/game/game-over-dialog";
import { Keyboard } from "@/components/game/keyboard";
import { SettingsDialog } from "@/components/game/settings-dialog";
import { useElapsedSeconds } from "@/hooks/use-elapsed";
import { useGame } from "@/hooks/use-game";
import { usePhysicalKeyboard } from "@/hooks/use-physical-keyboard";
import type { GameSettings, ToastVariant } from "@/lib/types";

type GameScreenProps = {
  initialSettings: GameSettings;
  onSettingsChange: (settings: GameSettings) => void;
  showToast: (message: string, variant?: ToastVariant) => void;
};

export function GameScreen({
  initialSettings,
  onSettingsChange,
  showToast,
}: GameScreenProps) {
  const game = useGame({ initialSettings, onToast: showToast });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resultsDismissed, setResultsDismissed] = useState(false);
  const [roundKey, setRoundKey] = useState(0);

  const isFinished = game.phase === "won" || game.phase === "lost";
  const showResults = isFinished && !resultsDismissed;
  const elapsedSeconds = useElapsedSeconds(game.startedAt, game.finishedAt);

  const currentAttempt = Math.min(
    game.guesses.length + (game.phase === "playing" ? 1 : 0),
    game.settings.maxAttempts,
  );

  usePhysicalKeyboard({
    enabled: game.phase === "playing" && !settingsOpen,
    onKey: game.handleKey,
  });

  function restartRound(nextSettings: GameSettings = game.settings) {
    setResultsDismissed(false);
    setRoundKey((current) => current + 1);
    game.restart(nextSettings);
  }

  function handleRestart() {
    restartRound();
    showToast("Загадано новое слово", "info");
  }

  function handleApplySettings(nextSettings: GameSettings) {
    onSettingsChange(nextSettings);
    setSettingsOpen(false);
    restartRound(nextSettings);
    showToast("Новая игра началась", "info");
  }

  function handleChangeSettingsFromResults() {
    setResultsDismissed(true);
    setSettingsOpen(true);
  }

  const liveMessage =
    game.phase === "won"
      ? `Победа! Загаданное слово: ${game.answer}`
      : game.phase === "lost"
        ? `Игра окончена. Загаданное слово: ${game.answer}`
        : game.phase === "revealing"
          ? "Проверяем введённое слово"
          : "";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <GameHeader
        currentAttempt={currentAttempt}
        maxAttempts={game.settings.maxAttempts}
        elapsedSeconds={elapsedSeconds}
        isFinished={isFinished}
        onOpenSettings={() => setSettingsOpen(true)}
        onRestart={handleRestart}
        onShowResults={() => setResultsDismissed(false)}
      />

      <p className="sr-only" role="status">
        {liveMessage}
      </p>

      <GameBoard
        key={roundKey}
        settings={game.settings}
        guesses={game.guesses}
        evaluations={game.evaluations}
        currentGuess={game.currentGuess}
        phase={game.phase}
        shakeRow={game.shakeRow}
      />

      <Keyboard
        keyStatuses={game.keyStatuses}
        onKey={game.handleKey}
        disabled={game.phase !== "playing"}
      />

      <SettingsDialog
        open={settingsOpen}
        settings={game.settings}
        onClose={() => setSettingsOpen(false)}
        onApply={handleApplySettings}
        hint={
          isFinished
            ? "Партия уже завершена. Настройки применятся к новой игре."
            : "Текущая партия будет прервана и начнётся заново."
        }
      />

      <GameOverDialog
        open={showResults}
        won={game.phase === "won"}
        answer={game.answer}
        attemptsUsed={game.guesses.length}
        maxAttempts={game.settings.maxAttempts}
        wordLength={game.settings.wordLength}
        elapsedSeconds={elapsedSeconds}
        onPlayAgain={() => restartRound()}
        onChangeSettings={handleChangeSettingsFromResults}
        onClose={() => setResultsDismissed(true)}
      />
    </div>
  );
}
