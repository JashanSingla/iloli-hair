"use client";

import { useFxSection } from "@/hooks/useFxSection";

export default function Eyecatch() {
  const { sectionRef, containerRef, viewportRef } = useFxSection<HTMLDivElement>();

  return (
    <div ref={sectionRef} className="eyecatch scrollFx">
      <div
        ref={containerRef}
        className="eyecatch__image initial"
        data-images="/images/eyecatch.jpg"
        data-width="3680"
        data-height="1280"
      >
        <div ref={viewportRef} className="eyecatch__viewport" />
      </div>
    </div>
  );
}
