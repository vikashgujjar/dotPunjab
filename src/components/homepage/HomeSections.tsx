import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Article, Video } from "@/types/content";
import { SocialGlyph } from "@/components/common/SocialIcon";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { T, ArticleTitle } from "@/components/i18n/T";
import { ArticleLink } from "@/components/i18n/ArticleLink";
import { ReelGallery } from "@/components/videos/ReelGallery";
import { VideoShowcase } from "@/components/videos/VideoShowcase";
import { officialAccounts } from "@/lib/site";

/* ------------------------------ Shared ------------------------------- */

/** Client-design section heading: bold title on the left, red "View all →" on the right. */
export function BlockHeading({
  id,
  title,
  href,
  linkLabel = "View all",
  children,
  tone = "light",
}: {
  id: string;
  title: React.ReactNode;
  href?: string;
  linkLabel?: string;
  children?: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div data-animate="heading" className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 lg:mb-6">
      <h2
        id={id}
        className={`font-display relative pb-2 text-[1.75rem] leading-tight font-extrabold tracking-[-0.01em] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-12 after:rounded-full after:bg-brand sm:text-[2.1rem] ${dark ? "text-white" : "text-ink"}`}
      >
        {typeof title === "string" ? <T>{title}</T> : title}
      </h2>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {children}
        {href && <RedLink href={href} label={linkLabel} tone={tone} />}
      </div>
    </div>
  );
}

export function RedLink({ href, label = "View all", tone = "light" }: { href: string; label?: string; tone?: "light" | "dark" }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-9 items-center gap-1 text-[14px] font-bold hover:underline ${tone === "dark" ? "text-brand-bright" : "text-brand"}`}
    >
      <T>{label}</T>
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

/** Small red triangle + "Read more", as in the client design. */
function ReadMore() {
  return (
    <span className="mt-auto inline-flex items-center gap-2 pt-3 text-[13px] font-bold text-ink group-hover:text-brand">
      <span className="border-y-[4.5px] border-l-[7px] border-y-transparent border-l-brand" aria-hidden />
      <T>Read more</T>
    </span>
  );
}

/** Image card: photo, headline, "Read more" (supporting stories, buzz). */
function StoryCard({ article, sizes, overlap = false }: { article: Article; sizes: string; overlap?: boolean }) {
  if (overlap) {
    /* Magazine overlap: the title panel rides up over the photo; its red top
       rule draws across on hover. */
    return (
      <article className="group flex h-full flex-col" lang={article.language}>
        <ArticleLink article={article} className="flex h-full flex-col">
          <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-mist shadow-[0_18px_36px_-22px_rgb(0_0_0/0.55)]">
            <Image src={article.image.src} alt={article.image.alt} fill sizes={sizes} className="img-zoom object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" aria-hidden />
          </div>
          <div className="relative z-10 mx-3 -mt-10 flex flex-1 flex-col rounded-md bg-white px-4 pt-4 pb-4 shadow-[0_14px_32px_-16px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.05] transition-transform duration-300 group-hover:-translate-y-1.5 sm:mx-4">
            <span className="absolute inset-x-0 top-0 h-[3px] overflow-hidden rounded-t-md bg-line" aria-hidden>
              <span className="block h-full w-1/4 bg-brand transition-[width] duration-500 ease-out group-hover:w-full" />
            </span>
            <h3 className="headline text-[1.15rem] !leading-snug sm:text-[1.22rem]">
              <span className="link-headline"><ArticleTitle article={article} /></span>
            </h3>
            <ReadMore />
          </div>
        </ArticleLink>
      </article>
    );
  }
  return (
    <article
      className="group h-full overflow-hidden rounded-lg bg-white shadow-[0_1px_2px_rgb(0_0_0/0.05),0_10px_28px_-18px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.06] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_40px_-20px_rgb(0_0_0/0.4)]"
      lang={article.language}
    >
      <ArticleLink article={article} className="flex h-full flex-col">
        <div className="relative aspect-[16/9] overflow-hidden bg-mist">
          <Image src={article.image.src} alt={article.image.alt} fill sizes={sizes} className="img-zoom object-cover" />
          <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
        </div>
        <div className="flex flex-1 flex-col px-4 pt-3.5 pb-4">
          <h3 className="headline text-[1.15rem] !leading-snug sm:text-[1.22rem]">
            <span className="link-headline"><ArticleTitle article={article} /></span>
          </h3>
          <ReadMore />
        </div>
      </ArticleLink>
    </article>
  );
}

/* ----------------------------- Featured ------------------------------ */

/**
 * Lead story with its headline over the photograph, two supporting cards
 * beneath, and the Latest Headlines list with A2 on the right.
 * Mobile order: lead → supporting → A2 → latest (brief sheet 3).
 */
export function FeaturedSection({
  hero,
  supporting,
  latest,
}: {
  hero: Article;
  supporting: Article[];
  latest: Article[];
}) {
  return (
    <section aria-label="Featured news">
      <div className="container-site pt-6 pb-10 lg:pt-8 lg:pb-12">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-7">
        <div className="min-w-0 space-y-5">
          <div className="group/hero relative sm:mr-2.5 sm:mb-2.5">
          {/* Layered red plate offset behind the lead story */}
          <span className="hero-plate absolute inset-0 hidden rounded-lg sm:block" aria-hidden />
          <article
            className="group relative overflow-hidden rounded-lg bg-night shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7),0_0_0_1px_rgb(0_0_0/0.06)]"
            lang={hero.language}
          >
            <ArticleLink article={hero} className="block">
              <div className="relative aspect-[4/5] overflow-hidden xs:aspect-[4/3] sm:aspect-[16/10]">
                <div className="hero-drift absolute inset-0">
                  <Image
                    src={hero.image.src}
                    alt={hero.image.alt}
                    fill
                    loading="eager"
                    fetchPriority="high"
                    sizes="(min-width: 1320px) 880px, (min-width: 1024px) 62vw, 100vw"
                    className="img-zoom object-cover"
                  />
                </div>
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" aria-hidden />
                <span className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" aria-hidden />
                <span className="hero-glow absolute inset-0" aria-hidden />
                <span className="hero-sweep absolute inset-0" aria-hidden />
                {/* Broadcast viewfinder corners */}
                <span className="vf-corner vf-tl hidden sm:block" aria-hidden />
                <span className="vf-corner vf-tr hidden sm:block" aria-hidden />
                <span className="vf-corner vf-br hidden sm:block" aria-hidden />
                <span className="vf-corner vf-bl hidden sm:block" aria-hidden />
              </div>
              <div className="hero-enter absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-10 lg:p-12">
                <h2 className="font-display relative max-w-[22ch] pl-5 text-[1.9rem] leading-[1.04] font-extrabold tracking-[-0.015em] text-white drop-shadow-[0_2px_14px_rgb(0_0_0/0.5)] sm:pl-6 sm:text-[2.7rem] xl:text-[3.2rem]">
                  <span className="hero-bar absolute top-1 bottom-1 left-0 w-[6px] rounded-full" aria-hidden />
                  <span className="link-headline"><ArticleTitle article={hero} /></span>
                </h2>
                <span
                  className="mb-1 hidden size-14 shrink-0 items-center justify-center rounded-full border-2 border-white/70 text-white backdrop-blur-[2px] transition-all duration-300 group-hover:border-brand group-hover:bg-brand group-hover:shadow-[0_0_24px_rgb(215_25_32/0.7)] sm:flex"
                  aria-hidden
                >
                  <ArrowUpRight className="size-6 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </div>
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-brand via-brand-bright to-transparent" aria-hidden />
            </ArticleLink>
          </article>
          </div>

          <div data-animate="stagger" className="grid gap-6 pt-1 sm:grid-cols-2 sm:pt-3">
            {supporting.map((a) => (
              <StoryCard key={a.id} overlap article={a} sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-6" aria-label="Latest headlines and advertisement">
          <section aria-labelledby="latest-headlines" className="order-2 lg:order-1">
            <div className="flex items-center justify-between border-b border-line pb-2.5">
              <h2 id="latest-headlines" className="font-display flex items-center gap-2.5 text-[1.6rem] font-extrabold tracking-[-0.01em]">
                <span className="live-dot size-2.5 rounded-full bg-brand" aria-hidden />
                <T>Latest Headlines</T>
              </h2>
              <RedLink href="/breaking-news" />
            </div>
            <ol data-animate="stagger-x" className="relative pt-1">
              {/* Timeline rail */}
              <span className="absolute top-4 bottom-4 left-[5px] w-[2px] bg-gradient-to-b from-brand via-brand/40 to-line" aria-hidden />
              {latest.map((a) => (
                <li key={a.id} className="relative pl-6">
                  <span
                    className="absolute top-1/2 left-0 z-10 size-3 -translate-y-1/2 rounded-full border-2 border-brand bg-white transition-colors"
                    aria-hidden
                  />
                  <ArticleLink article={a}
                    className="group grid grid-cols-[96px_1fr_auto] items-center gap-3.5 rounded-md border-b border-line px-2 py-2.5 transition-[background-color,box-shadow,transform] duration-300 hover:translate-x-1 hover:bg-white hover:shadow-[0_10px_24px_-16px_rgb(0_0_0/0.45)]"
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-md bg-mist shadow-sm">
                      <Image src={a.image.src} alt="" fill sizes="96px" className="img-zoom object-cover" />
                    </span>
                    <span className="headline block text-[1rem] !leading-snug">
                      <span className="link-headline"><ArticleTitle article={a} /></span>
                    </span>
                    <span className="border-y-[5px] border-l-[7px] border-y-transparent border-l-brand transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </ArticleLink>
                </li>
              ))}
            </ol>
          </section>
          <AdSlot slot="A2" page="home" variant="card" className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:max-w-none" />
        </aside>
      </div>
      </div>
    </section>
  );
}

/* -------------------------- Reels & Shorts --------------------------- */

const platformLinks = [
  { platform: "instagram" as const, label: "Instagram", color: "text-instagram" },
  { platform: "facebook" as const, label: "Facebook", color: "text-facebook" },
  { platform: "youtube" as const, label: "YouTube", color: "text-youtube" },
];

export function ReelsSection({ videos }: { videos: Video[] }) {
  return (
    <section aria-labelledby="reels-title" className="container-site py-10 lg:py-12">
      <BlockHeading id="reels-title" title="Latest Reels & Shorts" href="/reels">
        <ul className="hidden items-center gap-2 md:flex" aria-label="Our official accounts">
          {platformLinks.map((p) => (
            <li key={p.platform}>
              <a
                href={officialAccounts[p.platform].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-white px-3.5 text-[13px] font-semibold text-ink shadow-[0_4px_12px_-8px_rgb(0_0_0/0.4)] transition-[border-color,transform] hover:-translate-y-0.5 hover:border-ink"
              >
                <SocialGlyph platform={p.platform} className={`size-[18px] ${p.color}`} />
                <T>{`Watch on ${p.label}`}</T>
              </a>
            </li>
          ))}
        </ul>
      </BlockHeading>
      <ReelGallery videos={videos} />
    </section>
  );
}

/* -------------------------- Latest videos ---------------------------- */

/** Latest videos as a "channel switcher" showcase (see VideoShowcase). */
export function LatestVideosSection({ videos }: { videos: Video[] }) {
  if (!videos.length) return null;
  return (
    <section aria-labelledby="latest-videos" className="bg-gradient-to-b from-soft to-white py-10 lg:py-14">
      <div className="container-site">
        <BlockHeading id="latest-videos" title="Latest Videos" href="/watch" linkLabel="Watch all" />
        <VideoShowcase videos={videos} />
      </div>
    </section>
  );
}

/* ------------------------ Punjab / India / World --------------------- */

/**
 * Three region cards: a black header band with the region name, the lead
 * story as a photo with its headline over it, the next two as numbered rows,
 * and a "More from …" bar.
 */
export function RegionalColumns({
  columns,
}: {
  columns: { slug: string; title: string; articles: Article[] }[];
}) {
  return (
    <section aria-label="Punjab, India and World" className="container-site py-10 lg:py-14">
      <div data-animate="stagger" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {columns.map((col, idx) => {
          const [lead, ...rest] = col.articles.slice(0, 3);
          if (!lead) return null;
          // On two-column tablets an odd last card spans the full row.
          const wide = idx === columns.length - 1 && columns.length % 2 === 1;
          return (
            <div
              key={col.slug}
              className={`flex min-w-0 flex-col overflow-hidden rounded-xl bg-white ${wide ? "md:col-span-2 lg:col-span-1" : ""} shadow-[0_1px_2px_rgb(0_0_0/0.05),0_18px_40px_-24px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.06]`}
            >
              <div className="on-dark relative flex items-center justify-between overflow-hidden bg-ink px-5 py-3.5">
                <span aria-hidden className="absolute inset-y-0 -left-3 w-10 -skew-x-[18deg] bg-gradient-to-b from-brand-bright to-brand-deep" />
                <h2 className="font-display relative pl-6 text-[1.7rem] leading-none font-extrabold tracking-[-0.01em] text-white"><T>{col.title}</T></h2>
                <RedLink href={`/${col.slug}`} tone="dark" />
              </div>

              <ArticleLink article={lead} className={`group relative block aspect-[16/10] overflow-hidden bg-night ${wide ? "md:max-lg:aspect-[21/9]" : ""}`}>
                <Image src={lead.image.src} alt={lead.image.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" className="img-zoom object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" aria-hidden />
                <span className="absolute top-3 left-3 rounded-xs bg-brand px-2 py-1 font-display text-[13px] leading-none font-extrabold text-white" aria-hidden>
                  01
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="font-display block text-[1.35rem] leading-[1.1] font-extrabold text-white drop-shadow sm:text-[1.45rem]">
                    <span className="link-headline"><ArticleTitle article={lead} /></span>
                  </span>
                </span>
              </ArticleLink>

              <ol className="flex-1 divide-y divide-line px-5">
                {rest.map((a, i) => (
                  <li key={a.id}>
                    <ArticleLink article={a} className="group grid grid-cols-[auto_minmax(0,1fr)_92px] items-center gap-3.5 py-3.5">
                      <span aria-hidden className="font-display w-7 text-[1.5rem] leading-none font-black text-[#8a8a93] transition-colors group-hover:text-brand">
                        {String(i + 2).padStart(2, "0")}
                      </span>
                      <span className="headline block text-[0.98rem] !leading-snug">
                        <span className="link-headline"><ArticleTitle article={a} /></span>
                      </span>
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-md bg-mist">
                        <Image src={a.image.src} alt="" fill sizes="92px" className="img-zoom object-cover" />
                      </span>
                    </ArticleLink>
                  </li>
                ))}
              </ol>

              <Link
                href={`/${col.slug}`}
                className="group flex items-center justify-between border-t border-line px-5 py-3 text-[14px] font-bold text-ink transition-colors hover:bg-brand hover:text-white"
              >
                <T>{`More from ${col.title}`}</T>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------- Entertainment buzz ------------------------ */

/**
 * Entertainment Buzz as a bento grid: one large feature story and two wide
 * stories stacked beside it, headlines over the photos. On hover a red wash
 * rises from the bottom and an arrow button appears.
 */
export function BuzzSection({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null;
  const [feature, ...rest] = articles.slice(0, 3);
  return (
    <section aria-labelledby="buzz-title" className="container-site py-10 lg:py-14">
      <BlockHeading id="buzz-title" title="Entertainment Buzz" href="/entertainment" />
      <ul data-animate="stagger" className="grid gap-5 lg:h-[520px] lg:grid-cols-12 lg:grid-rows-2">
        <li className="lg:col-span-7 lg:row-span-2">
          <BuzzTile article={feature} big sizes="(min-width: 1024px) 720px, 100vw" />
        </li>
        {rest.map((a) => (
          <li key={a.id} className="lg:col-span-5">
            <BuzzTile article={a} sizes="(min-width: 1024px) 520px, 100vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function BuzzTile({ article, sizes, big = false }: { article: Article; sizes: string; big?: boolean }) {
  return (
    <article className="group relative h-full" lang={article.language}>
      <ArticleLink article={article}
        className={`relative block h-full overflow-hidden rounded-xl bg-night shadow-[0_24px_48px_-28px_rgb(0_0_0/0.6)] ${
          big ? "aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto" : "aspect-[16/10] lg:aspect-auto"
        }`}
      >
        <Image src={article.image.src} alt={article.image.alt} fill sizes={sizes} className="img-zoom object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" aria-hidden />
        <span
          className="absolute inset-0 translate-y-full bg-gradient-to-t from-brand/85 via-brand/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-y-0"
          aria-hidden
        />
        <span
          className="absolute top-4 right-4 grid size-11 scale-75 place-items-center rounded-full bg-white text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
          aria-hidden
        >
          <ArrowUpRight className="size-5" />
        </span>
        <span className={`absolute inset-x-0 bottom-0 ${big ? "p-6 sm:p-8" : "p-5"}`}>
          <span
            className={`font-display block max-w-[26ch] leading-[1.08] font-extrabold text-white drop-shadow ${
              big ? "text-[1.8rem] sm:text-[2.4rem]" : "text-[1.35rem] sm:text-[1.5rem]"
            }`}
          >
            <span className="link-headline"><ArticleTitle article={article} /></span>
          </span>
          <span className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold text-white/90">
            <span className="border-y-[4.5px] border-l-[7px] border-y-transparent border-l-brand-bright transition-colors group-hover:border-l-white" aria-hidden />
            <T>Read more</T>
          </span>
        </span>
      </ArticleLink>
    </article>
  );
}

/* --------------------------- A4 wrapper ------------------------------ */

export function BetweenSectionsAd() {
  return <AdSlot slot="A4" page="home" variant="band" />;
}
