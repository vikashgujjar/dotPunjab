import type { HomepageSection } from "@/types/content";

/*
 * Homepage section order and visibility. Editors will control this from
 * Homepage Section Management in the Laravel admin (brief §02).
 * Order follows the approved Phase 2 sequence, with the breaking strip moved
 * above the A1 banner at the client's request (December 2026).
 */
export const homepageSections: HomepageSection[] = [
  { key: "ad-a1", visible: true, order: 2 },
  { key: "breaking", visible: true, order: 1 },
  { key: "featured", visible: true, order: 3 },
  { key: "movie-banner", visible: true, order: 4 },
  { key: "reels", visible: true, order: 5 },
  { key: "latest-videos", visible: true, order: 6 },
  { key: "regional", visible: true, order: 7 },
  { key: "ad-a4", visible: true, order: 8 },
  { key: "entertainment-top5", visible: true, order: 9 },
  { key: "entertainment-buzz", visible: true, order: 10 },
  { key: "club", visible: true, order: 11 },
];
