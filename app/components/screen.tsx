/** An app screenshot in a phone. Pass an empty alt when it is decorative. */
export function Screen({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <div className={`phone ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={540}
        height={1170}
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}
