import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Article, MusicRelease, Video } from "@/types/content";
import { SocialGlyph } from "@/components/common/SocialIcon";
import { AdCreative } from "@/components/advertisements/AdSlot";
import { getAd } from "@/services/content";
import { Top5Charts, type Charts } from "@/components/entertainment/Top5Charts";
import { formatDate } from "@/lib/format";
import { frame } from "./gloss";
import { T, ArticleTitle } from "@/components/i18n/T";
import { ArticleLink } from "@/components/i18n/ArticleLink";
import { ReelGallery } from "@/components/videos/ReelGallery";
import { VideoShowcase } from "@/components/videos/VideoShowcase";
import { officialAccounts, youtubeChannelUrl } from "@/lib/site";
import { HeadlinesCarousel } from "./HeadlinesCarousel";

/* ======================================================================
   "Liquid Glass" homepage sections — Tailwind only.
   Rhythm: Headlines carousel (light) → Reels (light) → Videos (light) →
           Regions (light) → Buzz (dark). A4 ad sits between as before.
   ====================================================================== */

/* ------------------------------ Tokens ------------------------------- */

/** Image zoom on hover (needs a `group` ancestor). */
const zoom = "transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]";
/** Headline underline that sweeps in on hover (needs a `group` ancestor). */
const sweep =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_2px]";
/** Glossy red surface. */
const glossRed =
  "bg-gradient-to-b from-[#ff4a4f] via-brand to-[#a90f16] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5),inset_0_-2px_0_rgb(0_0_0/0.18),0_8px_20px_-8px_rgb(215_25_32/0.7)]";
/** Dark glossy band wrapper. */
const darkBand = "on-dark relative isolate overflow-hidden bg-ink text-white";

/** Glow + gloss layers for dark bands. */
function DarkGlow() {
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_0%_0%,rgb(215_25_32/0.28),transparent_70%),radial-gradient(40%_50%_at_100%_100%,rgb(70_90_255/0.18),transparent_70%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-white/[0.06] to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </>
  );
}

/* ------------------------------ Shared ------------------------------- */

/** Section heading: slanted red mark + title, a hairline that runs to the glass "View all" pill. */
export function BlockHeading({
  id,
  title,
  href,
  linkLabel = "View all",
  children,
  tone = "light",
  compact = false,
}: {
  id: string;
  title: React.ReactNode;
  href?: string;
  linkLabel?: string;
  children?: React.ReactNode;
  tone?: "light" | "dark";
  /** Long title: smaller on phones, so the link stays on the same line. */
  compact?: boolean;
}) {
  const dark = tone === "dark";
  return (
    <div
      data-animate="heading"
      className={`mb-6 flex items-center lg:mb-8 ${compact ? "justify-between gap-3 sm:gap-5" : "flex-wrap gap-x-5 gap-y-3"}`}
    >
      <h2
        id={id}
        className={`flex items-center font-display leading-none font-extrabold tracking-[-0.01em] sm:gap-3 sm:text-[2.15rem] ${compact ? "gap-2 text-[1.3rem]" : "gap-3 text-[1.75rem]"} ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        <span aria-hidden className="flex items-center">
          <span className="h-7 w-2.5 -skew-x-[14deg] rounded-sm bg-gradient-to-b from-[#ff4a4f] to-brand shadow-[0_0_14px_rgb(215_25_32/0.55)] sm:h-8" />
          <span className="ml-1 h-7 w-1 -skew-x-[14deg] rounded-sm bg-brand/35 sm:h-8" />
        </span>
        {typeof title === "string" ? <T>{title}</T> : title}
      </h2>
      <span
        aria-hidden
        className={`hidden h-px min-w-8 flex-1 sm:block ${dark ? "bg-gradient-to-r from-white/25 to-transparent" : "bg-gradient-to-r from-ink/15 to-transparent"}`}
      />
      <div className={`flex flex-wrap items-center gap-2 sm:ml-0 sm:gap-3 ${compact ? "shrink-0" : ""}`}>
        {children}
        {href && <RedLink href={href} label={linkLabel} tone={tone} />}
      </div>
    </div>
  );
}

/** Glass pill link with a glossy red arrow bubble. */
export function RedLink({ href, label = "View all", tone = "light" }: { href: string; label?: string; tone?: "light" | "dark" }) {
  const external = href.startsWith("https://");
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group/rl inline-flex h-10 shrink-0 items-center gap-2 rounded-full pr-1.5 pl-4 text-[13.5px] font-bold transition ${
        tone === "dark"
          ? "bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md hover:bg-white/15"
          : "bg-white text-ink shadow-[0_4px_12px_-6px_rgb(20_20_40/0.25)] ring-1 ring-black/[0.08] hover:text-brand hover:ring-brand/30"
      }`}
    >
      <T>{label}</T>
      <span className={`grid size-7 place-items-center rounded-full ${glossRed}`}>
        <ArrowRight className="size-3.5 transition-transform group-hover/rl:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

/* ----------------------- DOT Punjab Headlines ------------------------ */

/**
 * DOT Punjab Headlines (client correction 02): looping vertical news cards for
 * Punjab, India, World and Entertainment, with the A2 banner on the right. The
 * banner is booked on its own; with no booking the cards use the full width.
 */
export async function HeadlinesSection({ stories, leadId }: { stories: Article[]; leadId: number }) {
  const ad = await getAd("A2", "home");
  return (
    <section aria-labelledby="headlines-title" className="relative isolate overflow-hidden bg-gradient-to-b from-white to-[#f5f5f8]">
      {/* aurora + dot texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35%_55%_at_70%_20%,rgb(215_25_32/0.10),transparent_70%),radial-gradient(30%_50%_at_10%_90%,rgb(70_90_255/0.08),transparent_70%),radial-gradient(25%_40%_at_95%_95%,rgb(255_170_60/0.10),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgb(12_12_16/0.07)_1px,transparent_1px)] [mask-image:radial-gradient(70%_80%_at_50%_40%,#000,transparent)] bg-[size:22px_22px]"
      />

      <div className="container-site py-10 lg:py-12">
        <BlockHeading id="headlines-title" title="DOT Punjab Headlines" href="/breaking-news" compact />
        <div
          className={
            ad
              ? "grid gap-9 md:grid-cols-[minmax(0,1fr)_250px] md:gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-9"
              : "mx-auto max-w-[920px]"
          }
        >
          <HeadlinesCarousel stories={stories} leadId={leadId} />
          {ad && (
            <div className="min-w-0 pt-1">
              <AdCreative ad={ad} variant="card" className={`overflow-hidden ${frame}`} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* -------------------------- Reels & Shorts --------------------------- */

const platformLinks = [
  { platform: "instagram" as const, color: "text-instagram" },
  { platform: "facebook" as const, color: "text-facebook" },
  { platform: "youtube" as const, color: "text-youtube" },
];

/**
 * DOT Punjab TV Latest Reels and Shorts (client correction 04): vertical video
 * cards, newest first across all platforms. The buttons carry the exact official
 * account names from `officialAccounts` (lib/site.ts).
 */
export function ReelsSection({ videos }: { videos: Video[] }) {
  return (
    <section aria-labelledby="reels-title" className="relative isolate overflow-hidden bg-gradient-to-b from-[#f5f5f8] to-white">
      {/* aurora + dot texture, as in DOT Punjab Headlines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35%_50%_at_85%_10%,rgb(215_25_32/0.08),transparent_70%),radial-gradient(30%_50%_at_5%_90%,rgb(255_170_60/0.09),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgb(12_12_16/0.06)_1px,transparent_1px)] [mask-image:radial-gradient(60%_70%_at_50%_60%,#000,transparent)] bg-[size:22px_22px]"
      />
      <div className="container-site py-12 lg:py-16">
      <BlockHeading id="reels-title" title="DOT Punjab TV Latest Reels and Shorts" href="/reels">
        <ul className="flex flex-wrap items-center gap-2" aria-label="Our official accounts">
          {platformLinks.map((p) => {
            const { label, url, handle } = officialAccounts[p.platform];
            return (
            <li key={p.platform}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${handle ? `${handle} on ${label}` : label} (opens in a new tab)`}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-3 text-[13px] font-semibold text-ink shadow-[inset_0_-2px_0_rgb(0_0_0/0.03),0_4px_12px_-6px_rgb(20_20_40/0.3)] ring-1 ring-black/[0.07] transition hover:-translate-y-0.5 hover:ring-ink/25"
              >
                <SocialGlyph platform={p.platform} className={`size-[18px] ${p.color}`} />
                {handle ?? label}
              </a>
            </li>
            );
          })}
        </ul>
      </BlockHeading>
      <ReelGallery videos={videos} appearance="gloss" />
      </div>
    </section>
  );
}

/* -------------------------- Latest videos ---------------------------- */

/** DOT Punjab Latest Videos (client correction 05): player, playlist and YouTube Shorts (see VideoShowcase). */
export function LatestVideosSection({ videos, shorts }: { videos: Video[]; shorts: Video[] }) {
  if (!videos.length) return null;
  return (
    <section aria-labelledby="latest-videos" className="relative isolate overflow-hidden bg-gradient-to-b from-[#f3f3f6] to-white py-12 lg:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35%_45%_at_100%_0%,rgb(215_25_32/0.07),transparent_70%),radial-gradient(35%_45%_at_0%_100%,rgb(70_90_255/0.06),transparent_70%)]"
      />
      <div className="container-site">
        <BlockHeading id="latest-videos" title="DOT Punjab Latest Videos" href={youtubeChannelUrl} linkLabel="Watch all" compact />
        <VideoShowcase videos={videos} shorts={shorts} />
      </div>
    </section>
  );
}

/* ------------------------ Punjab / India / World --------------------- */

/**
 * Three light glass cards: a dark glossy header with a slanted red stripe,
 * the lead story as a photo with its headline over it, the next two as
 * numbered rows, and a "More from …" pill.
 */
export function RegionalColumns({
  columns,
}: {
  columns: { slug: string; title: string; articles: Article[] }[];
}) {
  return (
    <section aria-label="Punjab, India and World" className="py-12 lg:py-16">
      <div className="container-site">
        <div data-animate="stagger" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {columns.map((col, idx) => {
            const [lead, ...rest] = col.articles.slice(0, 3);
            if (!lead) return null;
            // On two-column tablets an odd last card spans the full row.
            const wide = idx === columns.length - 1 && columns.length % 2 === 1;
            return (
              <div
                key={col.slug}
                className={`flex min-w-0 flex-col overflow-hidden rounded-[26px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-28px_rgb(20_20_40/0.4)] ring-1 ring-black/[0.06] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_32px_56px_-28px_rgb(20_20_40/0.45)] ${
                  wide ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* header */}
                <div className="on-dark relative flex items-center justify-between gap-3 overflow-hidden bg-ink px-5 py-4">
                  <span aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_160%_at_100%_0%,rgb(70_90_255/0.2),transparent_70%)]" />
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
                  <span aria-hidden className="absolute inset-y-0 -left-3 w-10 -skew-x-[18deg] bg-gradient-to-b from-[#ff4a4f] to-brand shadow-[0_0_18px_rgb(215_25_32/0.6)]" />
                  <h2 className="relative pl-6 font-display text-[1.7rem] leading-none font-extrabold tracking-[-0.01em] text-white">
                    <T>{col.title}</T>
                  </h2>
                  <span className="relative">
                    <RedLink href={`/${col.slug}`} tone="dark" />
                  </span>
                </div>

                {/* lead */}
                <ArticleLink
                  article={lead}
                  className={`group relative block aspect-[16/10] overflow-hidden bg-ink ${wide ? "md:max-lg:aspect-[21/9]" : ""}`}
                >
                  <Image
                    src={lead.image.src}
                    alt={lead.image.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    className={`object-cover ${zoom}`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" aria-hidden />
                  <span
                    className={`absolute top-3.5 left-3.5 grid h-8 min-w-10 place-items-center rounded-full px-2.5 font-display text-[14px] leading-none font-extrabold ${glossRed}`}
                    aria-hidden
                  >
                    01
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className="block font-display text-[1.35rem] leading-[1.1] font-extrabold text-white drop-shadow sm:text-[1.45rem]">
                      <span className={sweep}>
                        <ArticleTitle article={lead} />
                      </span>
                    </span>
                  </span>
                </ArticleLink>

                {/* rows */}
                <ol className="flex-1 divide-y divide-ink/[0.07] px-5">
                  {rest.map((a, i) => (
                    <li key={a.id}>
                      <ArticleLink article={a} className="group grid grid-cols-[auto_minmax(0,1fr)_92px] items-center gap-3.5 py-3.5">
                        <span
                          aria-hidden
                          className="w-8 font-display text-[1.6rem] leading-none font-black text-ink/20 transition-colors group-hover:text-brand"
                        >
                          {String(i + 2).padStart(2, "0")}
                        </span>
                        <span className="block text-[0.98rem] leading-snug font-bold tracking-[-0.01em] text-ink">
                          <span className={sweep}>
                            <ArticleTitle article={a} />
                          </span>
                        </span>
                        <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-ink/5">
                          <Image src={a.image.src} alt="" fill sizes="92px" className={`object-cover ${zoom}`} />
                        </span>
                      </ArticleLink>
                    </li>
                  ))}
                </ol>

                {/* more */}
                <div className="p-3 pt-1">
                  <Link
                    href={`/${col.slug}`}
                    className="group flex items-center justify-between rounded-full bg-ink/[0.04] py-1.5 pr-1.5 pl-4 text-[14px] font-bold text-ink transition hover:bg-ink hover:text-white"
                  >
                    <T>{`More from ${col.title}`}</T>
                    <span className={`grid size-8 place-items-center rounded-full ${glossRed}`} aria-hidden>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Entertainment buzz ------------------------ */

/**
 * DOT Punjab Entertainment Buzz (client correction 09). Stories the editors
 * feature come first, the rest newest first. The topic links lead to the tag
 * pages and "View all" to the story list of the Entertainment section.
 * Dark glossy band with a bento grid: one large feature and two wide tiles.
 * On hover a red wash rises from the bottom and a glass arrow button appears.
 */
export function BuzzSection({ articles, topics }: { articles: Article[]; topics: string[] }) {
  if (articles.length === 0) return null;
  const [feature, ...rest] = articles.slice(0, 3);
  return (
    <section aria-labelledby="buzz-title" className={darkBand}>
      <DarkGlow />
      <div className="container-site py-12 lg:py-16">
        <BlockHeading id="buzz-title" title="DOT Punjab Entertainment Buzz" href="/entertainment#ent-news" tone="dark" compact />
        {topics.length > 0 && (
          <nav aria-label="Entertainment topics" className="mb-6">
            {/* phones: one line that scrolls sideways */}
            <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
              {topics.map((t) => (
                <li key={t} className="shrink-0">
                  <Link
                    href={`/tag/${encodeURIComponent(t.toLowerCase())}`}
                    className="inline-flex h-9 items-center gap-1 rounded-full bg-white/[0.08] px-3.5 text-[13px] font-bold text-white/90 ring-1 ring-white/15 transition hover:bg-brand hover:text-white hover:ring-brand"
                  >
                    <span aria-hidden className="text-brand-bright">#</span>
                    <T>{t}</T>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <ul data-animate="stagger" className="grid gap-5 lg:h-[540px] lg:grid-cols-12 lg:grid-rows-2">
          <li className="lg:col-span-7 lg:row-span-2">
            <BuzzTile article={feature} big sizes="(min-width: 1024px) 720px, 100vw" />
          </li>
          {rest.map((a) => (
            <li key={a.id} className="lg:col-span-5">
              <BuzzTile article={a} sizes="(min-width: 1024px) 520px, 100vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BuzzTile({ article, sizes, big = false }: { article: Article; sizes: string; big?: boolean }) {
  return (
    <article className="group relative h-full" lang={article.language}>
      <ArticleLink
        article={article}
        className={`relative block h-full overflow-hidden rounded-[26px] bg-black shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] ring-1 ring-white/10 ${
          big ? "aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto" : "aspect-[16/10] max-[379px]:aspect-square lg:aspect-auto"
        }`}
      >
        <Image src={article.image.src} alt={article.image.alt} fill sizes={sizes} className={`object-cover ${zoom}`} />
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" aria-hidden />
        <span className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent" aria-hidden />
        <span
          className="absolute inset-0 translate-y-full bg-gradient-to-t from-brand/85 via-brand/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-y-0"
          aria-hidden
        />
        <span
          className="absolute top-4 right-4 grid size-11 scale-75 place-items-center rounded-full bg-white/15 text-white opacity-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] ring-1 ring-white/30 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
          aria-hidden
        >
          <ArrowUpRight className="size-5" />
        </span>
        <span className={`absolute inset-x-0 bottom-0 ${big ? "p-6 sm:p-8" : "p-5"}`}>
          {article.subcategory && (
            <span className={`mb-3 inline-flex h-7 items-center rounded-full px-3 text-[11px] font-extrabold tracking-[0.1em] uppercase ${glossRed}`}>
              <T>{article.subcategory}</T>
            </span>
          )}
          <span
            className={`block max-w-[26ch] font-display leading-[1.08] font-extrabold text-white drop-shadow ${
              big ? "text-[1.8rem] sm:text-[2.4rem]" : "text-[1.35rem] sm:text-[1.5rem]"
            }`}
          >
            <span className={sweep}>
              <ArticleTitle article={article} />
            </span>
          </span>
          <span className="mt-2 block text-[13px] font-semibold text-white/85">
            {article.author.name} · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </span>
          <span className="mt-3.5 inline-flex h-8 items-center gap-2 rounded-full bg-white/10 pr-3.5 pl-1.5 text-[12.5px] font-bold text-white ring-1 ring-white/20 backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-brand">
            <span className={`grid size-5 place-items-center rounded-full ${glossRed}`} aria-hidden>
              <ArrowRight className="size-3" />
            </span>
            <T>Read more</T>
          </span>
        </span>
      </ArticleLink>
    </article>
  );
}

/* --------------------------- A4 wrapper ------------------------------ */

/** A4 between sections: the banner in a white-mounted frame on a soft band. Hidden when unbooked. */
export async function BetweenSectionsAd() {
  const ad = await getAd("A4", "home");
  if (!ad) return null;
  return (
    <div className="bg-gradient-to-b from-white to-[#f5f5f8]">
      <div className="container-site py-6 sm:py-8">
        <div className={`overflow-hidden ${frame}`}>
          <AdCreative ad={ad} variant="band" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------ Entertainment Top 5 ------------------------ */

/** Entertainment Top 5 (client correction 10) on a light band with a warm glow; the editorial note sits beneath. */
export function Top5Section({ charts, releases, weekLabel }: { charts: Charts; releases: MusicRelease[]; weekLabel: string }) {
  return (
    <section aria-labelledby="top5-title" className="relative isolate overflow-hidden bg-gradient-to-b from-[#f5f5f8] to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(35%_45%_at_50%_0%,rgb(255_190_110/0.12),transparent_70%),radial-gradient(30%_50%_at_100%_100%,rgb(215_25_32/0.07),transparent_70%)]"
      />
      <div className="container-site py-12 lg:py-16">
        <BlockHeading id="top5-title" title="Entertainment Top 5" href="/entertainment#top-5" compact />
        <Top5Charts charts={charts} releases={releases} />
        <p className="mt-6 flex items-start gap-2 text-xs text-muted">
          <span aria-hidden className="mt-1 h-[3px] w-5 shrink-0 -skew-x-[14deg] rounded-sm bg-gradient-to-r from-[#ff4a4f] to-brand" />
          <span>
            <T>Dot Punjab Weekly Picks</T> · {weekLabel}.{" "}
            <T>Rankings are chosen by Dot Punjab editors and are never sold. Audience favourites are shown separately.</T>
          </span>
        </p>
      </div>
    </section>
  );
}