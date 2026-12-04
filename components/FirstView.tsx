"use client";

import { useEffect, useRef } from "react";
import { useDisplacement } from "@/hooks/useDisplacement";

export default function FirstView({ open }: { open: boolean }) {
  const firstviewRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useDisplacement({
    containerRef,
    viewportRef,
    active: open,
    isSlideshow: true,
    distortion: 2500,
    delay: 1500,
  });

  useEffect(() => {
    const element = firstviewRef.current;
    if (!element) return;

    const setHeight = () => {
      element.style.height = `${document.documentElement.clientHeight}px`;
    };

    window.addEventListener("resize", setHeight, false);
    setHeight();

    return () => {
      window.removeEventListener("resize", setHeight, false);
    };
  }, []);

  return (
    <div ref={firstviewRef} className="firstview">
      <div
        ref={containerRef}
        className="firstview__main initial"
        data-images="/images/1.jpg,/images/2.jpg,/images/3.jpg,/images/4.jpg,/images/5.jpg"
        data-width="2880"
        data-height="1920"
        data-interval="8000"
      >
        <div ref={viewportRef} className="firstview__viewport" />
      </div>
    </div>
  );
}
