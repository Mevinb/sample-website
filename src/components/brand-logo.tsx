import Image from "next/image";

/** A CSS window into the supplied artwork; the original logo is unmodified. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true">
      <Image
        src="/brand/prime-axis-logo.png"
        width={1600}
        height={1600}
        alt=""
        unoptimized
      />
    </span>
  );
}

export function BrandLogo({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <span
      className={`brand-logo ${light ? "brand-logo-light" : ""} ${className}`}
    >
      <BrandMark />
      <span className="brand-name">
        PRIME AXIS<small>SOLUTIONS</small>
      </span>
    </span>
  );
}
