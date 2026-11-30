"use client";

import { useEffect, useId, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { SettingsPanel } from "@/components/game/settings-panel";
import { Dialog } from "@/components/ui/dialog";
import type { GameSettings } from "@/lib/types";

type SettingsDialogProps = {
  open: boolean;
  settings: GameSettings;
  onClose: () => void;
  onApply: (settings: GameSettings) => void;
  hint?: string;
};

export function SettingsDialog({
  open,
  settings,
  onClose,
  onApply,
  hint,
}: SettingsDialogProps) {
  const [draft, setDraft] = useState<GameSettings>(settings);
  const titleId = useId();

  useEffect(() => {
    if (open) {
      setDraft(settings);
    }
  }, [open, settings]);

  return (
    <Dialog open={open} onClose={onClose} labelledBy={titleId}>
      <div className="mb-5 flex items-center gap-2.5 pr-8">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface-muted text-primary">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <h2 id={titleId} className="text-lg font-bold text-foreground">
            Настройки новой игры
          </h2>
          <p className="text-xs text-muted">
            Длина слова и количество попыток
          </p>
        </div>
      </div>

      {hint && (
        <p className="mb-4 rounded-2xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-700 dark:text-amber-300">
          {hint}
        </p>
      )}

      <SettingsPanel
        value={draft}
        onChange={setDraft}
        onSubmit={() => onApply(draft)}
        submitLabel="Начать новую игру"
      />

      <button
        type="button"
        onClick={onClose}
        className="mt-3 w-full rounded-2xl px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      >
        Отмена
      </button>
    </Dialog>
  );
}
