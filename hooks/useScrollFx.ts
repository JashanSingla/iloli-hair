"use client";

import { useEffect, useRef } from "react";

/**
 * Reproduces the original .scrollFx trigger:
 * - threshold starts at innerHeight / 2, then is set to innerHeight / 4
 * - an element appears when its top passes innerHeight - threshold (or y <= 0)
 */
export function useScrollFx<T extends HTMLElement>(
  onAppear?: () => void
) {
  const ref = useRef<T>(null);
  const callbackRef = useRef(onAppear);

  useEffect(() => {
    callbackRef.current = onAppear;
  }, [onAppear]);

  useEffect(() => {
    let threshold = window.innerHeight / 2;
    let appeared = false;

    const check = () => {
      const element = ref.current;
      if (!element || appeared) return;
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight - threshold || rect.y <= 0) {
        appeared = true;
        element.classList.add("appear");
        callbackRef.current?.();
      }
    };

    const onResize = () => {
      threshold = window.innerHeight / 4;
      check();
    };

    window.addEventListener("scroll", check, false);
    window.addEventListener("resize", onResize, false);
    onResize();

    return () => {
      window.removeEventListener("scroll", check, false);
      window.removeEventListener("resize", onResize, false);
    };
  }, []);

  return ref;
}
