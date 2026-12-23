import Link from "next/link";

/** The logo, or with `mark` only its symbol. */
export function Logo({ mark = false }: { mark?: boolean }) {
  const symbol = (
    <span className="logo-mark">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo/logo-tile.webp" alt="" width={34} height={34} />
    </span>
  );
  if (mark) return symbol;
  return (
    <Link href="/" className="logo" aria-label="YoungMenu home">
      {symbol}
      YoungMenu
    </Link>
  );
}
