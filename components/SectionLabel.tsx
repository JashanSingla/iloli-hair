export default function SectionLabel({
  num,
  title,
}: {
  num: number;
  title: string;
}) {
  return (
    <h2 className="sectionlabel">
      <span className="sectionlabel__num" data-num={num}>
        {String(num).padStart(2, "0")}
      </span>
      <span className="sectionlabel__title">{title}</span>
    </h2>
  );
}
