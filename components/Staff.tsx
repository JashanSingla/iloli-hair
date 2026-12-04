"use client";

import { staff } from "@/lib/content";
import { useFxSection } from "@/hooks/useFxSection";
import { useScrollFx } from "@/hooks/useScrollFx";
import GradientBar from "./GradientBar";
import SectionLabel from "./SectionLabel";

function StaffBlock({ member }: { member: (typeof staff)[number] }) {
  const { sectionRef, containerRef, viewportRef } = useFxSection<HTMLDivElement>({
    distortion: 1500,
  });

  return (
    <div ref={sectionRef} className={`staff__block ${member.key} scrollFx`}>
      <div className="staff__image">
        <div
          ref={containerRef}
          className="staff__image__img initial"
          data-images={member.image}
          data-width="640"
          data-height="854"
        >
          <div ref={viewportRef} className="staff__image__viewport" />
        </div>
      </div>
      <div className="staff__body">
        <div className="staff__gradient">
          <GradientBar grad={member.grad} />
        </div>
        <h3 className="staff__name">
          <span className="staff__name__ja">{member.nameJa}</span>
          <span className="staff__name__en">{member.nameEn}</span>
        </h3>
        <div className="staff__text">
          <p>{member.text}</p>
        </div>
      </div>
    </div>
  );
}

export default function Staff() {
  const sectionRef = useScrollFx<HTMLDivElement>();

  return (
    <div ref={sectionRef} className="staff scrollFx" id="staff">
      <SectionLabel num={4} title="Staff" />
      <div className="staff__container">
        <div className="staff__main">
          {staff.map((member) => (
            <StaffBlock key={member.key} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
