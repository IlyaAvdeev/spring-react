"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Observes an element and returns its content-box size.
 * Used by the board to fit all tiles into the available space without
 * horizontal scrolling, even for 10 attempts × 8 letters on a phone.
 */
export function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    function update() {
      const target = ref.current;

      if (!target) {
        return;
      }

      setSize({
        width: target.clientWidth,
        height: target.clientHeight,
      });
    }

    update();

    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("orientationchange", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return { ref, width: size.width, height: size.height };
}
