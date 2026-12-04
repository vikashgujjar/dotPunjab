import type { Photo } from "@/types/content";
import { photoCredits } from "./photo-credits";

/**
 * Demo photos are Unsplash-licensed images (via picsum.photos), stored in
 * /public/images/photos. They are TEMPORARY placeholders: production images
 * come from the Laravel media library with their own credits.
 */
const PORTRAIT_IDS = new Set([
  778, 177, 473, 669, 550, 661, 685, 646, 656, 65, 64, 548, 602, 349, 39, 145,
  453, 452, 158, 407, 660, 696, 360, 701, 104, 56, 223, 705, 719, 777, 342, 575,
  686, 192, 729, 395, 437,
]);

export function photo(id: number, alt: string): Photo {
  return {
    src: `/images/photos/${id}.jpg`,
    portraitSrc: PORTRAIT_IDS.has(id) ? `/images/photos/${id}-p.jpg` : undefined,
    alt,
    credit: photoCredits[String(id)]
      ? `${photoCredits[String(id)]} / Unsplash`
      : "Unsplash",
  };
}
