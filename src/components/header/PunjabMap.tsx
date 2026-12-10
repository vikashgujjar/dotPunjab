/**
 * Decorative Punjab map behind the header logo (client correction 01).
 * The dotted outline drifts slowly, a soft light passes over it and four city
 * dots pulse, in a continuous loop. Only transform / opacity are animated.
 * Still for reduced-motion users. Styles: `.pb-map` in globals.css.
 */

/** Amritsar, Ludhiana, Patiala, Bathinda: real positions, in % of the map box. */
const cities = [
  { left: "34%", top: "30.4%" },
  { left: "65.2%", top: "54.5%" },
  { left: "82%", top: "73%" },
  { left: "36.3%", top: "77.3%" },
];

export function PunjabMap({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pb-map pointer-events-none absolute ${className}`}>
      <div className="pb-map-shape" />
      {cities.map((c, i) => (
        <span key={c.left} className="pb-map-city" style={{ ...c, animationDelay: `${i * -0.9}s` }} />
      ))}
    </div>
  );
}
