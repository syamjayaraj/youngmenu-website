import Link from "next/link";
import { Glyph } from "@/app/components/glyph";

/** The main button: a pill with an arrow in a circle. */
export function ArrowLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <Link href={href} className="button button-arrow">
      {children}
      <span>
        <Glyph name="arrow-up-right" size={16} />
      </span>
    </Link>
  );
}
