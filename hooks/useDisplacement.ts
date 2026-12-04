"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import type { DisplacementImage } from "@/lib/displacement";

type Options<C extends HTMLElement, V extends HTMLElement> = {
  containerRef: RefObject<C | null>;
  viewportRef: RefObject<V | null>;
  active: boolean;
  isSlideshow?: boolean;
  distortion?: number;
  delay?: number;
};

export function useDisplacement<
  C extends HTMLElement = HTMLElement,
  V extends HTMLElement = HTMLElement
>({
  containerRef,
  viewportRef,
  active,
  isSlideshow = false,
  distortion = 2500,
  delay = 0,
}: Options<C, V>) {
  const instanceRef = useRef<DisplacementImage | null>(null);
  const startedRef = useRef(false);
  const [readyToken, setReadyToken] = useState(0);

  useEffect(() => {
    let disposed = false;
    let instance: DisplacementImage | null = null;

    const setup = async () => {
      const PIXI = await import("pixi.js");
      if (disposed || !containerRef.current || !viewportRef.current) return;

      const { DisplacementImage } = await import("@/lib/displacement");
      if (disposed || !containerRef.current || !viewportRef.current) return;

      instance = new DisplacementImage(
        PIXI,
        containerRef.current,
        viewportRef.current,
        isSlideshow
      );
      instance.distortion = distortion;
      instanceRef.current = instance;
      startedRef.current = false;
      setReadyToken((token) => token + 1);
    };

    void setup();

    return () => {
      disposed = true;
      instance?.destroy();
      instanceRef.current = null;
      startedRef.current = false;
    };
  }, [containerRef, viewportRef, isSlideshow, distortion]);

  useEffect(() => {
    if (!readyToken || !active || startedRef.current) return;

    const timer = window.setTimeout(() => {
      startedRef.current = true;
      if (isSlideshow) {
        instanceRef.current?.init();
      } else {
        instanceRef.current?.initialTransit();
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [readyToken, active, delay, isSlideshow]);
}
