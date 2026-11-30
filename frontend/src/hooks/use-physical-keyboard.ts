"use client";

import { useEffect, useRef } from "react";
import { LATIN_TO_CYRILLIC } from "@/lib/constants";

type UsePhysicalKeyboardOptions = {
  enabled: boolean;
  onKey: (key: string) => void;
};

function codeToLatinCharacter(code: string): string | null {
  if (code.startsWith("Key")) {
    return code.slice(3).toLowerCase();
  }

  const punctuation: Record<string, string> = {
    BracketLeft: "[",
    BracketRight: "]",
    Semicolon: ";",
    Quote: "'",
    Comma: ",",
    Period: ".",
  };

  return punctuation[code] ?? null;
}

/**
 * Connects the physical keyboard to the game.
 *
 * The player may have either the Russian or the English layout enabled:
 * Cyrillic characters are used as-is, and Latin keys are translated to
 * the ЙЦУКЕН layout (q → й, w → ц, ...).
 */
export function usePhysicalKeyboard({
  enabled,
  onKey,
}: UsePhysicalKeyboardOptions) {
  const onKeyRef = useRef(onKey);

  useEffect(() => {
    onKeyRef.current = onKey;
  }, [onKey]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName;

      if (
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        tagName === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "Enter") {
        // Let a focused button (theme toggle, settings, ...) handle Enter itself.
        if (tagName === "BUTTON") {
          return;
        }

        event.preventDefault();
        onKeyRef.current("ENTER");
        return;
      }

      if (event.key === "Backspace") {
        event.preventDefault();
        onKeyRef.current("BACKSPACE");
        return;
      }

      if (event.repeat) {
        return;
      }

      const cyrillic =
        event.key.length === 1 ? event.key.toUpperCase() : "";
      const normalizedCyrillic = cyrillic === "Ё" ? "Е" : cyrillic;

      if (/^[А-Я]$/.test(normalizedCyrillic)) {
        event.preventDefault();
        onKeyRef.current(normalizedCyrillic);
        return;
      }

      if (event.key.length === 1) {
        const mappedFromKey = LATIN_TO_CYRILLIC[event.key.toLowerCase()];

        if (mappedFromKey) {
          event.preventDefault();
          onKeyRef.current(mappedFromKey);
          return;
        }
      }

      const latinCharacter = codeToLatinCharacter(event.code);

      if (!latinCharacter) {
        return;
      }

      const mappedFromCode = LATIN_TO_CYRILLIC[latinCharacter];

      if (mappedFromCode) {
        event.preventDefault();
        onKeyRef.current(mappedFromCode);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled]);
}
