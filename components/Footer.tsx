import { mapUrl } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__logo">ILOLI HAIR</div>
      <div className="footer__main">
        <dl className="footer__main__column">
          <dt>Open:</dt>
          <dd>
            9:00 - 19:00
            <br />
            最終受付：カット 19:00 / パーマ 18:00
          </dd>
          <dt>Close:</dt>
          <dd>月曜 / 第一,第三火曜</dd>
        </dl>
        <dl className="footer__main__column">
          <dt>Access:</dt>
          <dd>
            〒501-6104
            <br />
            岐阜市柳津町本郷 3-187-1
          </dd>
          <dd>
            <a href={mapUrl} target="_blank" rel="noreferrer">
              View on Google Map
            </a>
          </dd>
        </dl>
        <dl className="footer__main__column">
          <dt>Tel:</dt>
          <dd>058-260-8220</dd>
        </dl>
      </div>
      <small className="footer__small">&copy; ILOLI HAIR</small>
    </footer>
  );
}
