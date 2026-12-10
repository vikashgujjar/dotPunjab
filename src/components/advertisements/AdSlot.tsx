import type { AdPage, AdSlotId, Advertisement, CategorySlug } from "@/types/content";
import { T } from "@/components/i18n/T";
import { getAd } from "@/services/content";

export type AdVariant = "plain" | "band" | "card" | "fill";

export async function AdSlot({
  slot,
  page,
  category,
  className = "",
  tone = "light",
  variant = "plain",
}: {
  slot: AdSlotId;
  page: AdPage;
  category?: CategorySlug;
  className?: string;
  tone?: "light" | "dark";
  variant?: AdVariant;
}) {
  const ad = await getAd(slot, page, category);
  if (!ad) return null;
  if (variant === "band") {
    return (
      <div className={`bg-white ${className}`}>
        <AdCreative ad={ad} variant="band" className="container-site py-4 sm:py-5" />
      </div>
    );
  }
  return <AdCreative ad={ad} className={className} tone={tone} variant={variant} />;
}

const slotNames: Record<AdSlotId, string> = {
  A1: "Top banner",
  A2: "Sidebar",
  A3: "Movie sponsor",
  A4: "Between sections",
  A5: "Detail page",
};

export function AdCreative({
  ad,
  className = "",
  tone = "light",
  variant = "plain",
}: {
  ad: Advertisement;
  className?: string;
  tone?: "light" | "dark";
  variant?: AdVariant;
}) {
  const external = ad.destinationType !== "phone" && ad.destinationType !== "email";
  const linkProps = {
    href: ad.destinationUrl,
    target: external ? "_blank" : undefined,
    rel: external ? "sponsored noopener noreferrer" : "sponsored",
  };
  const picture = (imgClass = "") => (
    <picture>
      <source media="(max-width: 767px)" srcSet={ad.mobileImage} width={ad.mobileSize.width} height={ad.mobileSize.height} />
      <img
        src={ad.desktopImage}
        width={ad.desktopSize.width}
        height={ad.desktopSize.height}
        alt={ad.alt}
        loading={ad.slot === "A1" ? "eager" : "lazy"}
        decoding="async"
        className={`block h-auto w-full transition-transform duration-700 group-hover:scale-[1.015] ${imgClass}`}
      />
    </picture>
  );
  const common = { "aria-label": `${ad.label}: ${ad.advertiser}`, "data-ad-slot": ad.slot, "data-slot-name": slotNames[ad.slot] };

  /* A3 on the dark movie banner: "Movie of the Week" sponsor panel (client design). */
  if (ad.slot === "A3" && tone === "dark") {
    const [title, presented] = (ad.sponsorLine ?? "").split(" — ");
    return (
      <aside {...common} className={`flex h-full flex-col ${className}`}>
        {/* Sponsor ticket, matching the pick cards beside it */}
        <a {...linkProps} className="ticket group flex h-full flex-col">
          <span className="ticket-top relative block flex-1 overflow-hidden rounded-t-xl bg-[linear-gradient(150deg,rgb(215_25_32/0.55),#2a0d10_45%,#140a0b)] p-5">
            <span className="flex h-full flex-col gap-5">
              <span className="block">
                <span className="kicker inline-block rounded-xs bg-white px-2.5 py-1 !text-[11px] !tracking-[0.14em] text-ink"><T>{ad.label}</T></span>
                {title && <span className="font-display mt-3 block text-[1.85rem] leading-[1.02] font-extrabold text-white xl:text-[2.05rem]"><T>{title}</T></span>}
                {presented && <span className="mt-2 block text-[14px] font-medium text-white/85">{presented}</span>}
              </span>
              <span className="mt-auto ml-auto block w-full rotate-[1.5deg] md:w-[46%] md:max-w-[150px] md:rotate-[5deg] overflow-hidden rounded-md shadow-[0_22px_34px_-12px_rgb(0_0_0/0.9)] ring-1 ring-white/25 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105">
                {picture()}
              </span>
            </span>
          </span>
          <span className="relative isolate block px-5 pt-5 pb-5">
            <span className="ticket-stub absolute inset-0 -z-10 rounded-b-xl" aria-hidden />
            <span className="absolute inset-x-5 top-0 border-t-2 border-dashed border-white/20" aria-hidden />
            <span className="btn btn-red-grad w-full rounded-full text-[15px]">
              <T>Explore</T>
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </span>
        </a>
      </aside>
    );
  }

  /* A1 / A4 banners: framed strip with red diagonal ends and a slanted label tag. */
  if (variant === "band") {
    return (
      <aside {...common} className={className}>
        <a {...linkProps} className="group relative block overflow-hidden rounded-md shadow-[0_12px_30px_-20px_rgb(0_0_0/0.55)]">
          <span className="ad-tag kicker absolute top-0 left-0 z-10 bg-brand py-1 pr-4 pl-2.5 !text-[10px] !tracking-[0.16em] text-white"><T>{ad.label}</T></span>
          {picture()}
        </a>
      </aside>
    );
  }

  /* A3 beside the homepage charts: fills its half of the column from tablet up. A creative
     of another shape is shown whole over a blurred copy of itself, never cropped. */
  if (variant === "fill") {
    return (
      <aside {...common} className={className}>
        <a
          {...linkProps}
          className="group relative block h-full overflow-hidden rounded-[22px] bg-ink shadow-[0_0_0_4px_#fff,0_0_0_5px_rgb(0_0_0/0.06),0_22px_30px_-20px_rgb(20_20_40/0.6)]"
        >
          <span className="kicker absolute top-2.5 left-2.5 z-10 rounded-xs bg-ink px-2 py-1 !text-[10px] !tracking-[0.16em] text-white"><T>{ad.label}</T></span>
          <span
            aria-hidden
            className="absolute -inset-6 hidden bg-cover bg-center blur-lg md:block"
            style={{ backgroundImage: `url("${ad.desktopImage}")` }}
          />
          {picture("md:absolute md:inset-0 md:h-full md:object-contain")}
        </a>
      </aside>
    );
  }

  /* A2 / A5 cards (and plain): creative with a black label tag on its corner. */
  const dark = tone === "dark";
  return (
    <aside {...common} className={className}>
      {ad.sponsorLine && <p className={`mb-2 text-[11px] font-semibold ${dark ? "text-white/70" : "text-ink"}`}>{ad.sponsorLine}</p>}
      <a
        {...linkProps}
        className={`group relative block overflow-hidden ${variant === "plain" ? "rounded-xs" : "rounded-md shadow-[0_14px_34px_-20px_rgb(0_0_0/0.5)]"} ring-1 ${dark ? "ring-white/15" : "ring-black/5"}`}
      >
        <span className="kicker absolute top-2.5 left-2.5 z-10 rounded-xs bg-ink px-2 py-1 !text-[10px] !tracking-[0.16em] text-white"><T>{ad.label}</T></span>
        {picture()}
      </a>
    </aside>
  );
}
