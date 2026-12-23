export function SectionHead({
  label,
  title,
  copy,
  center = false,
}: {
  label: string;
  title: string;
  copy?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "section-head is-center" : "section-head"}>
      <p className="label">{label}</p>
      <h2>{title}</h2>
      {copy && <p className="copy">{copy}</p>}
    </div>
  );
}
