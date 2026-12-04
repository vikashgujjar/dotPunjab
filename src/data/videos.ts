import type { Video } from "@/types/content";
import { photo } from "./photos";
import { officialAccounts } from "@/lib/site";

/*
 * DEMO CONTENT. In production every `postUrl` must be the exact post on a
 * verified official Dot Punjab TV account (brief §04). Until the owner
 * supplies those accounts, demo posts link to the account placeholders in
 * src/lib/site.ts. No embeds are configured, so the player falls back to
 * "Watch on <platform>" — the same path an unavailable clip takes.
 */

export const shorts: Video[] = [
  {
    id: 801, slug: "in-conversation-a-candid-chat", format: "short", platform: "instagram",
    title: "In conversation: a candid chat with a rising folk singer",
    thumbnail: photo(64, "A woman smiling in a sunlit field"),
    postUrl: officialAccounts.instagram.url, durationSeconds: 58, category: "Entertainment",
    language: "pa", publishedAt: "2026-12-02T05:00:00Z", available: true,
  },
  {
    id: 802, slug: "punjabi-music-the-living-beat", format: "short", platform: "youtube",
    title: "Punjabi music: the living beat",
    thumbnail: photo(453, "A singer performing on stage"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 60, category: "Music",
    language: "pa", publishedAt: "2026-12-02T03:00:00Z", available: true,
  },
  {
    id: 803, slug: "travel-punjab-hidden-gems", format: "short", platform: "facebook",
    title: "Travel Punjab: hidden gems",
    thumbnail: photo(575, "Mountains reflected in a lake"),
    postUrl: officialAccounts.facebook.url, durationSeconds: 59, category: "Travel",
    language: "en", publishedAt: "2026-12-01T17:00:00Z", available: true,
  },
  {
    id: 804, slug: "film-talk-stories-and-cinema", format: "short", platform: "instagram",
    title: "Film talk: stories and cinema",
    thumbnail: photo(669, "A person in a yellow jacket looking into the distance"),
    postUrl: officialAccounts.instagram.url, durationSeconds: 72, category: "Cinema",
    language: "hi", publishedAt: "2026-12-01T12:00:00Z", available: true,
  },
  {
    id: 805, slug: "street-culture-people-and-places", format: "short", platform: "youtube",
    title: "Street culture: people and places",
    thumbnail: photo(342, "A busy market street"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 50, category: "Culture",
    language: "pa", publishedAt: "2026-12-01T08:00:00Z", available: true,
  },
  {
    id: 806, slug: "explained-a-bigger-picture", format: "short", platform: "facebook",
    title: "Explained: the bigger picture on winter fog",
    thumbnail: photo(192, "People silhouetted against a cafe window"),
    postUrl: officialAccounts.facebook.url, durationSeconds: 57, category: "News",
    language: "en", publishedAt: "2026-11-30T15:00:00Z", available: true,
  },
  {
    id: 807, slug: "harvest-diaries", format: "short", platform: "instagram",
    title: "Harvest diaries: a day on the farm",
    thumbnail: photo(729, "A horse-drawn cart in a harvested field"),
    postUrl: officialAccounts.instagram.url, durationSeconds: 45, category: "Agriculture",
    language: "pa", publishedAt: "2026-11-30T09:00:00Z", available: true,
  },
  {
    id: 808, slug: "concert-night", format: "short", platform: "youtube",
    title: "Concert night: backstage before the show",
    thumbnail: photo(452, "A cheering concert crowd"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 41, category: "Music",
    language: "en", publishedAt: "2026-11-29T20:00:00Z",
    // Demonstrates the "unavailable clip" fallback required by the brief.
    available: false,
  },
];

export const longVideos: Video[] = [
  {
    id: 901, slug: "inside-punjabs-winter-melas", format: "long", platform: "youtube",
    title: "Inside Punjab's winter melas: music, food and wrestling",
    thumbnail: photo(158, "Stage lights over a crowd"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 754, category: "Culture",
    language: "pa", publishedAt: "2026-12-01T13:00:00Z", available: true,
    description: "Our team visits three village fairs in one weekend.",
  },
  {
    id: 902, slug: "farmers-and-water-documentary", format: "long", platform: "youtube",
    title: "Farmers and water: a short documentary",
    thumbnail: photo(107, "Young wheat in a field"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 1265, category: "Agriculture",
    language: "en", publishedAt: "2026-11-30T11:00:00Z", available: true,
    description: "How farmers in the Malwa belt are testing new ways to save water.",
  },
  {
    id: 903, slug: "dil-ke-raaste-review", format: "long", platform: "youtube",
    title: "Review: Dil Ke Raaste is the gentle romance of the season",
    thumbnail: photo(435, "A film camera on a dark background"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 486, category: "Cinema",
    language: "hi", publishedAt: "2026-11-29T16:00:00Z", available: true,
    description: "Our entertainment editor reviews this week's Hindi pick.",
  },
  {
    id: 904, slug: "old-city-heritage-walk", format: "long", platform: "youtube",
    title: "Walk with us: an old city heritage trail",
    thumbnail: photo(546, "Sunlit arches along a corridor"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 932, category: "Heritage",
    language: "pa", publishedAt: "2026-11-28T10:00:00Z", available: true,
    description: "A morning walk through gateways, havelis and bazaars.",
  },
  {
    id: 905, slug: "world-this-week", format: "long", platform: "youtube",
    title: "The world this week: five stories in ten minutes",
    thumbnail: photo(411, "A city skyline"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 611, category: "World",
    language: "en", publishedAt: "2026-11-28T08:00:00Z", available: true,
  },
  {
    id: 906, slug: "studio-session-dhol-di-awaaz", format: "long", platform: "youtube",
    title: "Studio session: the making of Dhol Di Awaaz",
    thumbnail: photo(145, "Close-up of a guitar head"),
    postUrl: officialAccounts.youtube.url, durationSeconds: 845, category: "Music",
    language: "pa", publishedAt: "2026-11-27T15:00:00Z", available: true,
  },
];
