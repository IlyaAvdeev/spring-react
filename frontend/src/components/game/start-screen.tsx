"use client";

import { Settings2 } from "lucide-react";
import { SettingsPanel } from "@/components/game/settings-panel";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import type { GameSettings } from "@/lib/types";
import { pluralizeAttempts } from "@/lib/utils";

type StartScreenProps = {
  settings: GameSettings;
  onChange: (settings: GameSettings) => void;
  onStart: (settings: GameSettings) => void;
};

const LOGO_LETTERS = ["5", "Б", "У", "К", "В"] as const;

export function StartScreen({
  settings,
  onChange,
  onStart,
}: StartScreenProps) {
  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-tile-present/20 blur-3xl" />
        <div className="absolute -right-24 top-1/3 h-56 w-56 rounded-full bg-tile-correct/15 blur-3xl" />
      </div>

      <header className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-black text-primary-foreground shadow-sm">
            5
          </span>
          <span className="text-xs font-extrabold tracking-[0.3em] text-foreground">
            5 БУКВ
          </span>
        </div>

        <ThemeToggle />
      </header>

      <main className="relative z-10 flex min-h-0 flex-1 items-start justify-center overflow-y-auto px-4 pb-8 pt-1 sm:items-center sm:pt-2">
        <div className="w-full max-w-md space-y-5">
          <div className="space-y-3 text-center">
            <div className="flex justify-center gap-1.5" aria-hidden="true">
              {LOGO_LETTERS.map((letter, index) => (
                <span
                  key={letter}
                  className={
                    index === 0
                      ? "flex h-11 w-11 items-center justify-center rounded-xl border-2 border-primary bg-primary text-xl font-black text-primary-foreground shadow-lg shadow-primary/25"
                      : "flex h-11 w-11 items-center justify-center rounded-xl border-2 border-border-strong bg-surface text-xl font-black text-foreground"
                  }
                >
                  {letter}
                </span>
              ))}
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                Угадайте слово
              </h1>
              <p className="mt-1 text-sm text-muted">
                Слово из {settings.wordLength} букв · {settings.maxAttempts}{" "}
                {pluralizeAttempts(settings.maxAttempts)}
              </p>
            </div>
          </div>

          <section
            aria-labelledby="new-game-settings-title"
            className="rounded-3xl border border-border bg-surface/90 p-5 shadow-2xl shadow-slate-900/5 backdrop-blur"
          >
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-muted text-primary">
                <Settings2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="new-game-settings-title"
                  className="text-sm font-bold text-foreground"
                >
                  Параметры игры
                </h2>
                <p className="text-xs text-muted">
                  Настройте сложность под себя
                </p>
              </div>
            </div>

            <SettingsPanel
              value={settings}
              onChange={onChange}
              onSubmit={() => onStart(settings)}
              submitLabel="Начать игру"
            />
          </section>

          <section
            aria-label="Подсказка о цветах букв"
            className="rounded-2xl border border-border bg-surface/70 p-4 backdrop-blur"
          >
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-muted">
              Как читать цвета
            </p>
            <ul className="grid gap-2 text-xs text-muted">
              <li className="flex items-center gap-2">
                <span className="h-4 w-4 shrink-0 rounded bg-tile-correct" />
                <span>
                  <strong className="font-semibold text-foreground">
                    Зелёный
                  </strong>{" "}
                  — буква на своём месте
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-4 w-4 shrink-0 rounded bg-tile-present" />
                <span>
                  <strong className="font-semibold text-foreground">
                    Жёлтый
                  </strong>{" "}
                  — буква есть, но в другом месте
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-4 w-4 shrink-0 rounded bg-tile-absent" />
                <span>
                  <strong className="font-semibold text-foreground">
                    Серый
                  </strong>{" "}
                  — буквы нет в слове
                </span>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
