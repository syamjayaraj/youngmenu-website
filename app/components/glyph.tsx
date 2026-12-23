/** A line icon from public/icons.svg. */
export function Glyph({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg className="glyph" width={size} height={size} aria-hidden="true">
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}
