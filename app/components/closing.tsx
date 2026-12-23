import type { ReactNode } from "react";

/** The last thing on a page: one sentence and what to do next. */
export function Closing({
  title,
  copy,
  children,
}: {
  title: string;
  copy: string;
  children: ReactNode;
}) {
  return (
    <section className="wrap section">
      <div className="closing" data-reveal>
        <div className="grid-lines" aria-hidden="true" />
        <h2>{title}</h2>
        <p className="copy">{copy}</p>
        <div className="actions">{children}</div>
      </div>
    </section>
  );
}
