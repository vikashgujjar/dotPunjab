import { Star, StarHalf } from "lucide-react";

/**
 * Editorial star rating, labelled as Dot Punjab's own (Phase 1 decision D7).
 * Glossy amber stars with a soft glow; empty stars adapt to light/dark.
 */
export function Rating({
  value,
  className = "",
  size = "size-4",
  tone = "light",
}: {
  value?: number;
  className?: string;
  size?: string;
  tone?: "light" | "dark";
}) {
  if (value == null) return null;
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const filled = `${size} fill-current text-amber-400 drop-shadow-[0_1px_3px_rgb(245_158_11/0.45)]`;
  const empty = `${size} ${tone === "dark" ? "text-white/25" : "text-ink/15"}`;
  return (
    <div
      className={`flex items-center gap-0.5 ${className}`}
      role="img"
      aria-label={`Dot Punjab rating: ${value} out of 5`}
      title="Dot Punjab rating"
    >
      {Array.from({ length: 5 }, (_, i) => {
        if (i < full) return <Star key={i} className={filled} aria-hidden />;
        if (i === full && half)
          return (
            <span key={i} className={`relative ${size}`}>
              <Star className={`absolute inset-0 ${empty}`} aria-hidden />
              <StarHalf className={`absolute inset-0 ${filled}`} aria-hidden />
            </span>
          );
        return <Star key={i} className={empty} aria-hidden />;
      })}
    </div>
  );
}