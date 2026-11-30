"use client";

import { useState } from "react";
import { GameScreen } from "@/components/game/game-screen";
import { StartScreen } from "@/components/game/start-screen";
import { Toasts } from "@/components/ui/toasts";
import { useToasts } from "@/hooks/use-toasts";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import type { GameSettings } from "@/lib/types";

type GameSession = {
  id: number;
  settings: GameSettings;
};

export default function HomePage() {
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const [session, setSession] = useState<GameSession | null>(null);
  const { toasts, showToast, dismissToast } = useToasts();

  function handleStart(nextSettings: GameSettings) {
    setSettings(nextSettings);
    setSession({ id: Date.now(), settings: nextSettings });
  }

  function handleSettingsChange(nextSettings: GameSettings) {
    setSettings(nextSettings);
  }

  return (
    <div className="relative flex h-dvh min-h-0 flex-col overflow-hidden bg-background text-foreground">
      {session ? (
        <GameScreen
          key={session.id}
          initialSettings={session.settings}
          onSettingsChange={handleSettingsChange}
          showToast={showToast}
        />
      ) : (
        <StartScreen
          settings={settings}
          onChange={(nextSettings) => setSettings(nextSettings)}
          onStart={handleStart}
        />
      )}

      <Toasts toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
