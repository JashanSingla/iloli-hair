import { asides } from "@/lib/content";

export default function Asides() {
  return (
    <aside className="asides">
      {asides.map((item) => (
        <div key={item.key} className={`asides__block ${item.key}`}>
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="asides__link"
          >
            <div className="aside__grad" />
            <div className="asides__label">{item.label}</div>
            <div className="asides__text">{item.text}</div>
            <div className="asides__domain">{item.domain}</div>
          </a>
        </div>
      ))}
    </aside>
  );
}
