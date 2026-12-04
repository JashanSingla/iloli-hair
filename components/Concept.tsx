"use client";

import { useFxSection } from "@/hooks/useFxSection";
import GradientBar from "./GradientBar";
import SectionLabel from "./SectionLabel";

export default function Concept() {
  // The original bundle sets the delay on a misspelled property, so the
  // concept image actually starts immediately when the section appears.
  const { sectionRef, containerRef, viewportRef } = useFxSection<HTMLDivElement>({
    distortion: 1500,
  });

  return (
    <div ref={sectionRef} className="concept scrollFx" id="concept">
      <div className="concept__image">
        <div
          ref={containerRef}
          className="concept__image__photo initial"
          data-images="/images/concept_image.jpg"
          data-width="2080"
          data-height="1200"
        >
          <div className="concept__image__gradient">
            <GradientBar grad={0} vertical />
          </div>
          <div ref={viewportRef} className="concept__image__viewport" />
        </div>
      </div>
      <div className="concept__body">
        <div className="concept__body__main">
          <SectionLabel num={1} title="Concept" />
          <p>
            私達にできることは、常に美を追求し、
            <br />
            お客様の美しく在りたいという願いを叶えること。
          </p>
          <p>
            お客様の色と私達の色が、このサロンで色とりどり、
            <br />
            美しく輝くように。
          </p>
          <p>
            スタッフ一人一人が真剣に美に向き合い、
            <br />
            最高の技術・知識を提供します。
          </p>
        </div>
      </div>
    </div>
  );
}
