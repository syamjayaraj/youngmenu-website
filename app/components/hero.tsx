import type { ReactNode } from "react";
import { Glyph } from "@/app/components/glyph";

export function Hero({
  label,
  title,
  copy,
  points,
  art,
  strip,
  stripActions,
  children,
}: {
  label: string;
  title: string;
  copy: string;
  points: { icon: string; text: string }[];
  art: ReactNode;
  /** The sentence at the foot of the hero, and what sits beside it. */
  strip: string;
  stripActions: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="hero">
      <div className="grid-lines" aria-hidden="true" />
      <div className="wrap hero-main">
        <div className="hero-text">
          <p className="tag">{label}</p>
          <h1>{title}</h1>
          <p className="copy">{copy}</p>
          <div className="actions">{children}</div>
          <ul className="points">
            {points.map((p) => (
              <li key={p.text}>
                <Glyph name={p.icon} size={16} />
                {p.text}
              </li>
            ))}
          </ul>
        </div>
        {art}
      </div>
      <div className="wrap">
        <div className="hero-strip">
          <p>{strip}</p>
          <div className="actions">{stripActions}</div>
        </div>
      </div>
    </section>
  );
}
