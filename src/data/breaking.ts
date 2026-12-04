import type { BreakingItem } from "@/types/content";

/*
 * DEMO CONTENT. Each alert has an expiry; expired items are filtered out by
 * services/content.ts (in production the Laravel scheduler also removes them).
 */
export const breakingItems: BreakingItem[] = [
  {
    id: 1,
    headline: "Dense fog advisory: plan extra time for morning travel across Punjab",
    href: "/punjab/dense-fog-advisory-morning-travel-punjab",
    startsAt: "2026-12-01T18:00:00Z",
    expiresAt: "2026-12-31T18:00:00Z",
  },
  {
    id: 2,
    headline: "Winter travel rush: stations and airports add staff for peak weeks",
    href: "/india/winter-travel-rush-stations-airports",
    startsAt: "2026-12-01T18:00:00Z",
    expiresAt: "2026-12-31T18:00:00Z",
  },
  {
    id: 3,
    headline: "Storm system brings flight disruption across northern Europe",
    href: "/world/storm-system-northern-europe-flights",
    startsAt: "2026-12-01T18:00:00Z",
    expiresAt: "2026-12-31T18:00:00Z",
  },
  {
    id: 4,
    headline: "This alert expired on 25 November and must never appear",
    startsAt: "2026-11-20T00:00:00Z",
    expiresAt: "2026-11-25T00:00:00Z",
  },
];
