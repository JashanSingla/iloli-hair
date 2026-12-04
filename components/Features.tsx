"use client";

import { Fragment } from "react";
import { features } from "@/lib/content";
import { useFxSection } from "@/hooks/useFxSection";
import { useScrollFx } from "@/hooks/useScrollFx";
import GradientBar from "./GradientBar";
import SectionLabel from "./SectionLabel";

function FeatureSection({ feature }: { feature: (typeof features)[number] }) {
  const { sectionRef, containerRef, viewportRef } = useFxSection<HTMLDivElement>({
    distortion: 1500,
  });

  return (
    <div ref={sectionRef} className={`features__section ${feature.key} scrollFx`}>
      <div className="features__section__label">
        {feature.label.map((line, index) => (
          <Fragment key={line}>
            {index > 0 ? <br /> : null}
            {line}
          </Fragment>
        ))}
      </div>
      <div className="features__section__image">
        <div
          ref={containerRef}
          className="features__section__image__img initial"
          data-images={feature.image}
          data-width={feature.width}
          data-height={feature.height}
        >
          <div
            ref={viewportRef}
            className="features__section__image__viewport"
          />
        </div>
      </div>
      <div className="features__section__body">
        <div className="features__section__body__gradient">
          <GradientBar grad={feature.grad} />
        </div>
        <h3 className="features__section__body__label">{feature.title}</h3>
        <div className="features__section__body__text">
          <p>{feature.text}</p>
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  const sectionRef = useScrollFx<HTMLDivElement>();

  return (
    <div ref={sectionRef} className="features scrollFx" id="features">
      <SectionLabel num={2} title="Features" />
      <div className="features__container">
        <div className="features__main">
          {features.map((feature) => (
            <FeatureSection key={feature.key} feature={feature} />
          ))}
        </div>
      </div>
    </div>
  );
}
