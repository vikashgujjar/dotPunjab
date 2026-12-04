import { Star, StarHalf } from "lucide-react";

/** Editorial star rating, labelled as Dot Punjab's own (Phase 1 decision D7). */
export function Rating({
  value,
  className = "",
  size = "size-4",
}: {
  value?: number;
  className?: string;
  size?: string;
}) {
  if (value == null) return null;
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div
      className={`flex items-center gap-0.5 text-amber-400 ${className}`}
      role="img"
      aria-label={`Dot Punjab rating: ${value} out of 5`}
      title="Dot Punjab rating"
    >
      {Array.from({ length: 5 }, (_, i) => {
        if (i < full) return <Star key={i} className={`${size} fill-current`} aria-hidden />;
        if (i === full && half)
          return (
            <span key={i} className={`relative ${size}`}>
              <Star className={`absolute inset-0 ${size} opacity-30`} aria-hidden />
              <StarHalf className={`absolute inset-0 ${size} fill-current`} aria-hidden />
            </span>
          );
        return <Star key={i} className={`${size} opacity-30`} aria-hidden />;
      })}
    </div>
  );
}
