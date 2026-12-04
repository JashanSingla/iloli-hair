"use client";

import { useRef, useState } from "react";
import { useDisplacement } from "./useDisplacement";
import { useScrollFx } from "./useScrollFx";

type Options = {
  isSlideshow?: boolean;
  distortion?: number;
  delay?: number;
};

/**
 * A .scrollFx section with a PixiJS image inside it.
 * The Pixi app is created immediately (like the original constructor), but
 * the displacement transition starts only when the section appears.
 */
export function useFxSection<T extends HTMLElement = HTMLDivElement>({
  isSlideshow = false,
  distortion = 2500,
  delay = 0,
}: Options = {}) {
  const [appeared, setAppeared] = useState(false);
  const sectionRef = useScrollFx<T>(() => setAppeared(true));
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useDisplacement({
    containerRef,
    viewportRef,
    active: appeared,
    isSlideshow,
    distortion,
    delay,
  });

  return { sectionRef, containerRef, viewportRef };
}
