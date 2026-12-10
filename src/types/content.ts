/**
 * Content types. These mirror the planned Laravel API Resources
 * (documentation/03-database-design.md, 04-api-design.md) so the demo data
 * layer can be swapped for real API calls without touching components.
 */

export type LanguageCode = "pa" | "hi" | "en";

export interface Photo {
  src: string;
  alt: string;
  credit?: string;
  /** Portrait (2:3) version, used for posters and vertical cards. */
  portraitSrc?: string;
}

export type CategorySlug =
  | "punjab"
  | "india"
  | "world"
  | "entertainment"
  | "opinion"
  | "breaking-news";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  subcategories?: string[];
}

export interface Author {
  slug: string;
  name: string;
  role: string;
}

export interface Article {
  id: number;
  slug: string;
  category: CategorySlug;
  subcategory?: string;
  language: LanguageCode;
  title: string;
  summary: string;
  /** Body paragraphs. Laravel will return sanitised HTML. */
  body: string[];
  image: Photo;
  author: Author;
  tags: string[];
  publishedAt: string; // ISO 8601, UTC
  updatedAt?: string;
  readingMinutes: number;
  isFeatured?: boolean;
  isBreaking?: boolean;
  correction?: string;
  /** Links to the same story in other languages. */
  translations?: { language: LanguageCode; slug: string; category: CategorySlug }[];
  /**
   * Resolved from `translations` (plus the story itself) by the content
   * service: the headline and link for each language that has a version.
   * Used to show a card in the reader's interface language.
   */
  variants?: Partial<Record<LanguageCode, { title: string; href: string; language: LanguageCode }>>;
}

export interface BreakingItem {
  id: number;
  headline: string;
  href?: string;
  startsAt: string;
  expiresAt: string;
}

export type ChartLanguage = "punjabi" | "hindi" | "english";

export interface Movie {
  id: number;
  slug: string;
  language: ChartLanguage;
  title: string;
  poster: Photo;
  year: number;
  genres: string[];
  runtimeMinutes: number;
  shortDescription: string;
  recommendation: string;
  /** Editorial rating out of 5, labelled "Dot Punjab rating". Optional. */
  editorialRating?: number;
  trailerUrl?: string;
  watchUrl?: string;
  watchProvider?: string;
  cast: string[];
  director: string;
}

export interface Song {
  id: number;
  slug: string;
  language: ChartLanguage;
  title: string;
  artist: string;
  album?: string;
  artwork: Photo;
  year: number;
  durationSeconds: number;
  listenUrl?: string;
  videoUrl?: string;
  note: string;
}

/** A new song with its music video (homepage "Latest Punjabi Music Releases This Week"). */
export interface MusicRelease {
  id: number;
  title: string;
  artist: string;
  artwork: Photo;
  releasedAt: string; // ISO date
  videoUrl: string;
}

export interface Chart<T> {
  language: ChartLanguage;
  kind: "movies" | "songs";
  weekStart: string; // ISO date
  entries: { rank: number; item: T; blurb?: string }[];
}

export interface WeeklyPicks {
  weekStart: string;
  weekLabel: string;
  punjabi: Movie;
  hindi: Movie;
  english: Movie;
}

export type VideoPlatform = "youtube" | "instagram" | "facebook";

export interface Video {
  id: number;
  slug: string;
  format: "long" | "short";
  platform: VideoPlatform;
  title: string;
  thumbnail: Photo;
  /** Exact post URL on the verified official account. */
  postUrl: string;
  /** Embed URL, only where the platform offers one without app review. */
  embedUrl?: string;
  durationSeconds?: number;
  category: string;
  language: LanguageCode;
  publishedAt: string;
  available: boolean;
  description?: string;
}

/* ----------------------------- Advertising ----------------------------- */

export type AdSlotId = "A1" | "A2" | "A3" | "A4" | "A5";

export type AdPage =
  | "home"
  | "category"
  | "article"
  | "entertainment"
  | "watch"
  | "reels"
  | "video";

export interface Advertisement {
  id: number;
  slot: AdSlotId;
  advertiser: string;
  label: "Advertisement" | "Sponsored";
  /** e.g. "Movie of the Week — Presented by …" */
  sponsorLine?: string;
  desktopImage: string;
  mobileImage: string;
  /** Intrinsic sizes, used to reserve space and avoid layout shift. */
  desktopSize: { width: number; height: number };
  mobileSize: { width: number; height: number };
  alt: string;
  destinationUrl: string;
  destinationType: "website" | "social" | "whatsapp" | "phone" | "email";
  pages: AdPage[];
  categories?: CategorySlug[];
  startsAt: string;
  endsAt: string;
  status: "active" | "paused" | "draft";
}

/* ------------------------------ Homepage ------------------------------ */

export type HomepageSectionKey =
  | "ad-a1"
  | "breaking"
  | "featured"
  | "movie-banner"
  | "reels"
  | "latest-videos"
  | "regional"
  | "ad-a4"
  | "entertainment-top5"
  | "entertainment-buzz"
  | "club";

export interface HomepageSection {
  key: HomepageSectionKey;
  visible: boolean;
  order: number;
}
