export default function GradientBar({
  grad,
  vertical = false,
}: {
  grad: number;
  vertical?: boolean;
}) {
  return (
    <div
      className={`gradientbar${vertical ? " vertical" : ""}`}
      data-grad={grad}
    />
  );
}
