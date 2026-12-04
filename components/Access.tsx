"use client";

import { mapEmbedUrl, mapUrl } from "@/lib/content";
import { useScrollFx } from "@/hooks/useScrollFx";
import GradientBar from "./GradientBar";
import SectionLabel from "./SectionLabel";

export default function Access() {
  const sectionRef = useScrollFx<HTMLDivElement>();

  return (
    <div ref={sectionRef} className="access scrollFx" id="access">
      <div className="access__main">
        <SectionLabel num={5} title="Access" />
        <p className="access__main__address">
          〒501-6104
          <br />
          岐阜市柳津町本郷 3-187-1
        </p>
        <dl className="access__main__info">
          <dt>Open:</dt>
          <dd>
            9:00 - 19:00
            <br />
            <span>最終受付：カット 19:00 / パーマ 18:00</span>
          </dd>
          <dt>Close:</dt>
          <dd>
            <span>月曜 / 第一、第三火曜</span>
          </dd>
        </dl>
        <dl className="access__main__info">
          <dt>Tel:</dt>
          <dd>058-260-8220</dd>
        </dl>
      </div>
      <div className="access__map">
        <div className="access__map__embed">
          <iframe
            src={mapEmbedUrl}
            width="1120"
            height="560"
            frameBorder="0"
            style={{ border: 0 }}
            allowFullScreen
            aria-hidden="false"
            tabIndex={0}
          />
        </div>
        <div className="access__map__link">
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="access__map__link__button"
          >
            <span className="access__map__link__label">View on Google Map</span>
            <div className="access__map__link__gradient">
              <GradientBar grad={5} />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
