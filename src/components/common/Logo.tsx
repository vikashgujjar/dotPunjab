import Link from "next/link";

/**
 * Placeholder rendition of the Dot Punjab TV mark, drawn from the reference
 * design. Replace with the official logo file when supplied (brief §11).
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 168 96"
      className={className}
      role="img"
      aria-label="Dot Punjab TV"
    >
      <rect width="168" height="96" rx="3" fill="#C8101E" />
      <rect x="3" y="3" width="162" height="90" rx="2" fill="none" stroke="#fff" strokeOpacity=".18" />
      {/* D */}
      <path d="M16 12h22c14 0 22 8.6 22 22.5S52 57 38 57H16V12Zm13 11v23h8c6.4 0 9.6-3.9 9.6-11.5S43.4 23 37 23h-8Z" fill="#fff" />
      {/* O as a dot with a map-pin cut */}
      <circle cx="84" cy="34.5" r="22.5" fill="#fff" />
      <circle cx="84" cy="34.5" r="14" fill="#C8101E" />
      <circle cx="84" cy="31" r="5.2" fill="#fff" />
      <path d="M84 47.5 77.6 35.8h12.8L84 47.5Z" fill="#fff" />
      {/* T */}
      <path d="M110 12h44v11.5h-15.5V57h-13V23.5H110V12Z" fill="#fff" />
      <text
        x="84"
        y="83"
        textAnchor="middle"
        fill="#fff"
        style={{ font: "800 19px var(--font-display)", letterSpacing: "0.06em" }}
      >
        PUNJAB TV
      </text>
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-block shrink-0 transition-opacity hover:opacity-90 ${className}`}
      aria-label="Dot Punjab TV — home"
    >
      <LogoMark className="h-full w-auto" />
    </Link>
  );
}
