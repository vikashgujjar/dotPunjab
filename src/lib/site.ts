import type { Category, CategorySlug } from "@/types/content";

export const site = {
  name: "Dot Punjab TV",
  tagline: "NEWS. CULTURE. ENTERTAINMENT.",
  description:
    "News, culture and entertainment from Punjab, India and the world — in Punjabi, Hindi and English.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  timezone: "Asia/Kolkata",
};

export const categories: Record<CategorySlug, Category> = {
  punjab: {
    slug: "punjab",
    name: "Punjab",
    description: "Agriculture, culture, heritage, food and city stories from across Punjab.",
    subcategories: ["Agriculture", "Culture", "Heritage", "Cities", "Food"],
  },
  india: {
    slug: "india",
    name: "India",
    description: "National news, arts and crafts, travel and culture from across India.",
    subcategories: ["National", "Arts & Crafts", "Travel", "Culture"],
  },
  world: {
    slug: "world",
    name: "World",
    description: "Global news, great cities, environment and international culture.",
    subcategories: ["Global", "Cities", "Environment", "Culture"],
  },
  entertainment: {
    slug: "entertainment",
    name: "Entertainment",
    description: "Cinema, music, the entertainment industry and the people behind it.",
    subcategories: ["Cinema", "Music", "Industry", "Culture & People"],
  },
  opinion: {
    slug: "opinion",
    name: "Opinion",
    description: "Editorials and columns from Dot Punjab TV writers and guest contributors.",
    subcategories: ["Editorial", "Columns"],
  },
  "breaking-news": {
    slug: "breaking-news",
    name: "Breaking News",
    description: "The latest alerts and developing stories, updated through the day.",
  },
};

export const NEWS_CATEGORIES = ["punjab", "india", "world"] as const;
/** Categories whose articles live at /{category}/{slug}. */
export const ARTICLE_CATEGORIES = ["punjab", "india", "world", "entertainment", "opinion"] as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Punjab", href: "/punjab" },
  { label: "India", href: "/india" },
  { label: "World", href: "/world" },
  { label: "Entertainment", href: "/entertainment" },
  { label: "Watch", href: "/watch" },
  { label: "Reels", href: "/reels" },
  { label: "Opinion", href: "/opinion" },
];

export const quickLinks = [
  { label: "Punjab", href: "/punjab" },
  { label: "India", href: "/india" },
  { label: "World", href: "/world" },
  { label: "Breaking", href: "/breaking-news" },
];

export const languages = [
  { code: "pa", label: "ਪੰਜਾਬੀ", name: "Punjabi" },
  { code: "hi", label: "हिंदी", name: "Hindi" },
  { code: "en", label: "English", name: "English" },
] as const;

export type SocialPlatform =
  | "instagram"
  | "facebook"
  | "youtube"
  | "x"
  | "tiktok"
  | "linkedin";

/**
 * PLACEHOLDERS — the owner has not yet supplied the verified official account
 * URLs (open question Q4). These point to each platform's home page so links
 * work during review; replace with the exact official profile URLs.
 * `handle` is the exact account name or handle (e.g. "@name"), shown on the
 * homepage reels buttons. While it is null the platform name shows instead:
 * never guess a handle. Set `url` and `handle` together.
 */
export const officialAccounts: Record<
  SocialPlatform,
  { label: string; url: string; handle: string | null }
> = {
  instagram: { label: "Instagram", url: "https://www.instagram.com/", handle: null },
  facebook: { label: "Facebook", url: "https://www.facebook.com/", handle: null },
  youtube: { label: "YouTube", url: "https://www.youtube.com/", handle: null },
  x: { label: "X", url: "https://x.com/", handle: null },
  tiktok: { label: "TikTok", url: "https://www.tiktok.com/", handle: null },
  linkedin: { label: "LinkedIn", url: "https://www.linkedin.com/", handle: null },
};

/**
 * Channel ID of the official YouTube channel ("UC" + 22 characters; on YouTube:
 * channel page > About > Share > Copy channel ID). Set YOUTUBE_CHANNEL_ID and the
 * homepage shows the channel's own videos and Shorts, and "Watch all" opens it.
 */
export const youtubeChannelId = process.env.YOUTUBE_CHANNEL_ID || null;
export const youtubeChannelUrl = youtubeChannelId
  ? `https://www.youtube.com/channel/${youtubeChannelId}`
  : officialAccounts.youtube.url;

/** Platforms shown in the header (the screenshot shows four). */
export const headerSocial: SocialPlatform[] = ["instagram", "facebook", "youtube", "x"];
/** All platforms from the brief, shown in the footer. */
export const footerSocial: SocialPlatform[] = [
  "instagram",
  "facebook",
  "youtube",
  "x",
  "tiktok",
  "linkedin",
];

export const footerColumns = [
  {
    title: "Sections",
    links: [
      { label: "Breaking News", href: "/breaking-news" },
      { label: "Punjab", href: "/punjab" },
      { label: "India", href: "/india" },
      { label: "World", href: "/world" },
      { label: "Opinion", href: "/opinion" },
    ],
  },
  {
    title: "Watch & Listen",
    links: [
      { label: "Entertainment", href: "/entertainment" },
      { label: "Weekly Top 5", href: "/entertainment#top-5" },
      { label: "Watch", href: "/watch" },
      { label: "Shorts & Reels", href: "/reels" },
    ],
  },
  {
    title: "Dot Punjab TV",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Send a Story", href: "/contact#send-a-story" },
      { label: "Advertise With Us", href: "/advertise" },
      { label: "Join Free", href: "/membership" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Corrections Policy", href: "/corrections" },
    ],
  },
];
