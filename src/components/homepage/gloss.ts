/**
 * Shared Tailwind class strings for the glossy homepage look
 * (the same values used in HeadlinesCarousel and MovieBanner).
 */

/** Glossy red surface: pills, rank chips, icon bubbles. */
export const glossRed =
  "bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.18),0_10px_24px_-10px_rgb(215_25_32/0.8)]";

/** Headline underline that sweeps in on hover (needs a `group` ancestor). */
export const sweep =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_2px]";

/** Image zoom on hover (needs a `group` ancestor). */
export const zoom = "transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]";

/** White round control button (prev / next / pause). */
export const roundBtn =
  "grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink shadow-[inset_0_-2px_0_rgb(0_0_0/0.04),0_6px_16px_-8px_rgb(20_20_40/0.35)] ring-1 ring-black/[0.07] transition hover:-translate-y-0.5 hover:bg-ink hover:text-white";

/** Photo frame with the white 4px "mount" ring and a soft floor shadow. */
export const frame =
  "rounded-[22px] shadow-[0_0_0_4px_#fff,0_0_0_5px_rgb(0_0_0/0.06),0_26px_44px_-24px_rgb(20_20_40/0.6)]";

/** Light glass panel (Latest Headlines style). */
export const glassCard =
  "rounded-[26px] bg-white/80 shadow-[inset_0_1px_0_#fff,0_24px_50px_-28px_rgb(20_20_40/0.35)] ring-1 ring-black/[0.06] backdrop-blur-xl";

/** Small uppercase chip on a photo (the "Top Story" chip). */
export const photoChip =
  "inline-flex h-7 items-center gap-1.5 rounded-full bg-white/90 px-2.5 text-[10.5px] font-extrabold tracking-[0.12em] text-ink uppercase shadow-[0_6px_16px_-8px_rgb(0_0_0/0.4)] ring-1 ring-white backdrop-blur-md";

/** Diagonal gloss streak that crosses a card on hover (needs `group` + overflow-hidden parent). */
export const glossSweep =
  "pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-[900ms] ease-out group-hover:translate-x-[300%]";
