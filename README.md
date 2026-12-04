# Dot Punjab TV — Frontend (Phase 2)

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · lucide-react.

Phase 2 is **frontend only**. All content comes from fictional demo data in `src/data`, read through the service layer in `src/services/content.ts`. No backend, database or authentication is connected yet.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production build
```

Requires Node.js 20.9+ (tested on Node 24). Optional env: `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap, Open Graph).

## Structure

```
src/
  app/                      routes (one folder per page; see table below)
  components/
    header/  footer/        site chrome (desktop masthead + sticky nav; compact mobile header + drawer)
    homepage/               homepage section blocks
    news/                   article cards, hero, ticker, article page body
    entertainment/          movie banner, Top 5 board, chart rows, movie/song cards
    videos/                 reel gallery, player dialog, inline player, video cards
    advertisements/         AdSlot (A1–A5) — renders nothing when unbooked
    membership/             Club banner, Save / Watchlist button
    layout/                 page header, breadcrumbs (+ JSON-LD), policy page
    common/                 logo, social icons, section heading, rating, forms, share bar
  data/                     DEMO content (articles, entertainment, videos, ads, homepage order)
  services/content.ts       the ONLY data access layer — swap bodies for Laravel API calls in Phase 4
  types/content.ts          TypeScript shapes mirroring the planned Laravel API Resources
  lib/                      site config (nav, social accounts), date/duration formatting (IST)
public/
  images/photos/            Unsplash-licensed placeholder photos (credits in src/data/photo-credits.ts)
  ads/                      demo ad creatives for fictional advertisers (desktop + mobile per slot)
```

## Pages

| Route | Page |
|---|---|
| `/` | Homepage (sections ordered by `src/data/homepage.ts`) |
| `/breaking-news`, `/punjab`, `/india`, `/world`, `/opinion` | Section pages (`app/[category]`) |
| `/{category}/{slug}` | Article detail |
| `/entertainment`, `/entertainment/{slug}` | Entertainment + weekly Top 5, entertainment articles |
| `/entertainment/movies/{slug}`, `/entertainment/songs/{slug}` | Movie / song detail |
| `/watch`, `/watch/{slug}` | Videos |
| `/reels` | Shorts & Reels (platform filter) |
| `/membership` | Free Dot Punjab Club (sign-up / sign-in UI) |
| `/about`, `/contact`, `/advertise` | Supporting pages (`/contact#send-a-story` = Send a Story) |
| `/privacy`, `/terms`, `/corrections` | Policy pages (draft text) |
| `/search`, `/language/{pa|hi|en}`, `/tag/{tag}` | Search, browse content by language, topic pages |

## Design system

Tokens live in `src/app/globals.css` (`@theme`): brand red `#C8101E`, black `#080808`, white, light grey `#F4F4F4`, dark grey `#252525`; minimal radius (2–3px); Archivo (condensed display) + Inter (body) + Mukta Mahee (Gurmukhi) + Mukta (Devanagari). Component classes: `.btn` variants, `.headline`, `.kicker`, `.field`, `.scroller`, `.reveal`, `.cinema-bg`. Motion is CSS-only and switched off under `prefers-reduced-motion`.

## Rules the code already enforces

- **Ads:** `AdSlot` returns nothing for unbooked, paused or expired bookings; separate mobile creative below 768px; space reserved via width/height; always labelled; `rel="sponsored"`; no ads on membership, contact/forms or policy pages; ads never stacked back-to-back on mobile.
- **Breaking news:** expired alerts filtered out; ticker pauses on hover/focus and with a pause button.
- **Video:** nothing loads until the visitor clicks; no autoplay; unavailable clips fall back to a link, and the page keeps working.
- **Charts:** labelled "Dot Punjab Weekly Picks"; audience voting kept separate (not built yet).
- **Membership:** free only. Save/Watchlist buttons explain sign-up rather than pretending to save.

## What is placeholder (replace before launch)

| Item | Where | Replace with |
|---|---|---|
| All stories, movies, songs, videos, ads | `src/data/*` | Laravel API (Phase 3–4) |
| Official social URLs (currently platform home pages) | `src/lib/site.ts` → `officialAccounts` | Verified official account URLs (Q4) |
| Reel/video post links | `src/data/videos.ts` | Exact post URLs on the official accounts |
| Trailer / listening links (currently YouTube searches) | `src/data/entertainment.ts` | Official trailer, legal viewing and listening URLs |
| Logo (drawn from the reference design) | `components/common/Logo.tsx` | Official logo file |
| Policy text, About details, newsroom address | `src/data/pages.ts`, `app/about`, `app/contact` | Client-supplied text |
| Form submissions (show a "not connected yet" notice) | `components/common/Form.tsx` | API calls |

## Phase 4 hook-up

Replace each function body in `src/services/content.ts` with a call to the matching endpoint in `documentation/04-api-design.md`. Keep the return types from `src/types/content.ts`. Pages and components don't need to change.
