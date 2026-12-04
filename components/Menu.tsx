"use client";

import { Fragment } from "react";
import { menuBlocks, type MenuSection as MenuSectionData } from "@/lib/content";
import { useScrollFx } from "@/hooks/useScrollFx";
import GradientBar from "./GradientBar";
import SectionLabel from "./SectionLabel";

function MenuSection({ section }: { section: MenuSectionData }) {
  const sectionRef = useScrollFx<HTMLDivElement>();

  return (
    <div ref={sectionRef} className="menu__section scrollFx">
      <h3 className="menu__label">
        <div className="menu__label__gradient">
          <GradientBar grad={section.grad} />
        </div>
        <span className="menu__label__text">{section.label}</span>
      </h3>
      <dl className="menu__list">
        {section.items.map(([name, price]) => (
          <Fragment key={`${name}-${price}`}>
            <dt>{name}</dt>
            <dd>{price}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}

export default function Menu() {
  const sectionRef = useScrollFx<HTMLDivElement>();

  return (
    <div ref={sectionRef} className="menu scrollFx" id="menu">
      <SectionLabel num={3} title="Menu" />
      <div className="menu__main">
        {menuBlocks.map((block, index) => (
          <div className="menu__block" key={index}>
            {block.sections.map((section) => (
              <MenuSection key={section.label} section={section} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
