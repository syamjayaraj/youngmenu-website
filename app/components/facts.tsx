/** The white card that overlaps the end of a hero. */
export function Facts({
  items,
}: {
  items: { figure: string; unit?: string; text: string }[];
}) {
  return (
    <section className="wrap" aria-label="At a glance">
      <dl className="facts">
        {items.map((x) => (
          <div key={x.text}>
            <dt>{x.text}</dt>
            <dd>
              {x.figure}
              {x.unit && <small>{x.unit}</small>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
