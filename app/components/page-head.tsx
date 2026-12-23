import type { ReactNode } from "react";

/** Opening of a page that has no hero. */
export function PageHead({
  label,
  title,
  copy,
  links,
  children,
}: {
  label?: string;
  title: string;
  copy: string;
  links?: { href: string; label: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="wrap page-head enter">
      {label && <p className="label">{label}</p>}
      <h1>{title}</h1>
      <p className="copy">{copy}</p>
      {children && <div className="actions">{children}</div>}
      {links && (
        <nav className="jump" aria-label="On this page">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </section>
  );
}
