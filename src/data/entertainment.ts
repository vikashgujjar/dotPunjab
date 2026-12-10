import type { ChartLanguage, Movie, MusicRelease, Song } from "@/types/content";
import { photo } from "./photos";

/*
 * DEMO CONTENT — all movie and song titles, artists and credits below are
 * fictional and exist only for design review. Posters are placeholder
 * photographs, not real film artwork.
 *
 * Trailer and listening links point to YouTube searches as a TEMPORARY
 * stand-in; editors will paste the official trailer / legal viewing /
 * official listening URLs in the CMS.
 */

const ytSearch = (q: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

function movie(
  id: number,
  language: ChartLanguage,
  title: string,
  imageId: number,
  data: Omit<Movie, "id" | "slug" | "language" | "title" | "poster" | "trailerUrl">,
): Movie {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return {
    id,
    slug,
    language,
    title,
    poster: photo(imageId, `${title} poster (placeholder image)`),
    trailerUrl: ytSearch(`${title} official trailer`),
    ...data,
  };
}

export const movies: Movie[] = [
  // Punjabi
  movie(101, "punjabi", "Sadda Punjab", 729, {
    year: 2026, genres: ["Drama", "Family"], runtimeMinutes: 138,
    shortDescription: "Three generations of a farming family face the season that could change everything.",
    recommendation: "Warm, funny and rooted in village life. Best watched with the whole family.",
    editorialRating: 4.5, watchProvider: "In cinemas", cast: ["Gurpreet Mann", "Navjot Kaur"], director: "Balraj Sidhu",
  }),
  movie(102, "punjabi", "Ishq Da Safar", 646, {
    year: 2026, genres: ["Romance", "Musical"], runtimeMinutes: 126,
    shortDescription: "A road trip from Amritsar to Kasauli turns two strangers into something more.",
    recommendation: "The soundtrack carries it. Expect to leave humming.",
    editorialRating: 4, watchProvider: "In cinemas", cast: ["Jasmeet Grewal", "Aman Toor"], director: "Ritu Bains",
  }),
  movie(103, "punjabi", "Pind Wali Gall", 777, {
    year: 2026, genres: ["Comedy"], runtimeMinutes: 118,
    shortDescription: "A village panchayat election spirals into a week of rivalries and wedding plans.",
    recommendation: "Light, quick and full of local humour.",
    editorialRating: 3.5, watchProvider: "Streaming", cast: ["Harjit Bhullar", "Simar Gill"], director: "Kulwant Rai",
  }),
  movie(104, "punjabi", "Supne Punjab De", 65, {
    year: 2026, genres: ["Drama"], runtimeMinutes: 132,
    shortDescription: "A young woman returns from Canada and must choose between two homes.",
    recommendation: "A thoughtful look at the diaspora, with strong performances.",
    editorialRating: 4, watchProvider: "Streaming", cast: ["Mehreen Sandhu", "Ravi Dhillon"], director: "Amarjit Kaur",
  }),
  movie(105, "punjabi", "Balle Balle", 158, {
    year: 2026, genres: ["Comedy", "Musical"], runtimeMinutes: 121,
    shortDescription: "A struggling bhangra troupe gets one last shot at a big competition.",
    recommendation: "Big dance numbers and a big heart.",
    editorialRating: 3.5, watchProvider: "In cinemas", cast: ["Tejinder Pal", "Gurleen Brar"], director: "Sukhdev Mann",
  }),
  // Hindi
  movie(201, "hindi", "Dil Ke Raaste", 778, {
    year: 2026, genres: ["Romance", "Drama"], runtimeMinutes: 142,
    shortDescription: "Two old friends meet again on a train journey that keeps getting delayed.",
    recommendation: "Gentle, beautifully shot and quietly moving. Our pick of the week.",
    editorialRating: 4.5, watchProvider: "In cinemas", cast: ["Aarav Malhotra", "Riya Mehra"], director: "Neha Bhardwaj",
  }),
  movie(202, "hindi", "Shehar Ki Raat", 349, {
    year: 2026, genres: ["Thriller"], runtimeMinutes: 128,
    shortDescription: "A night-shift taxi driver becomes the only witness to a crime.",
    recommendation: "Tense and stylish, with a strong final act.",
    editorialRating: 4, watchProvider: "In cinemas", cast: ["Kunal Desai", "Ira Nair"], director: "Sameer Joshi",
  }),
  movie(203, "hindi", "Wapis Ghar", 602, {
    year: 2026, genres: ["Family", "Drama"], runtimeMinutes: 134,
    shortDescription: "A son returns to his small town to sell the family house and finds reasons to stay.",
    recommendation: "Simple and sincere. Bring tissues.",
    editorialRating: 4, watchProvider: "Streaming", cast: ["Varun Saxena", "Pooja Rawat"], director: "Anil Sood",
  }),
  movie(204, "hindi", "Rang Safar Ke", 656, {
    year: 2026, genres: ["Adventure"], runtimeMinutes: 124,
    shortDescription: "Four college friends take one last trip across Rajasthan before life pulls them apart.",
    recommendation: "Colourful and fun, if a little long.",
    editorialRating: 3.5, watchProvider: "Streaming", cast: ["Dev Arora", "Sana Qureshi"], director: "Rahul Menon",
  }),
  movie(205, "hindi", "Do Pal", 64, {
    year: 2026, genres: ["Romance"], runtimeMinutes: 116,
    shortDescription: "A photographer and a musician share one unforgettable day in Shimla.",
    recommendation: "Short, sweet and well acted.",
    editorialRating: 3.5, watchProvider: "In cinemas", cast: ["Ishaan Kohli", "Tara Bedi"], director: "Megha Rao",
  }),
  // English
  movie(301, "english", "The Last Summit", 177, {
    year: 2026, genres: ["Adventure", "Drama"], runtimeMinutes: 131,
    shortDescription: "A climber attempts one final ascent to finish the route her father never completed.",
    recommendation: "Breathtaking mountain photography and a story with real emotional weight.",
    editorialRating: 5, watchProvider: "In cinemas", cast: ["Hannah Cole", "Marcus Reid"], director: "Elena Vargas",
  }),
  movie(302, "english", "City of Dreams", 550, {
    year: 2026, genres: ["Drama"], runtimeMinutes: 122,
    shortDescription: "A young chef arrives in a new city with one suitcase and one recipe book.",
    recommendation: "Feel-good and full of food. Don't watch it hungry.",
    editorialRating: 4, watchProvider: "Streaming", cast: ["Priya Lal", "Owen Hart"], director: "Sofia Lind",
  }),
  movie(303, "english", "The Next Chapter", 473, {
    year: 2026, genres: ["Mystery"], runtimeMinutes: 119,
    shortDescription: "A retired detective is pulled back in by a letter with no return address.",
    recommendation: "Classic whodunit pleasures, well executed.",
    editorialRating: 4, watchProvider: "In cinemas", cast: ["Graham Ellis", "Nora Quinn"], director: "Peter Blake",
  }),
  movie(304, "english", "Beyond the Horizon", 685, {
    year: 2026, genres: ["Sci-Fi"], runtimeMinutes: 141,
    shortDescription: "A crew of four wakes early on a long voyage and must decide whether to turn back.",
    recommendation: "Big ideas and bigger visuals.",
    editorialRating: 3.5, watchProvider: "In cinemas", cast: ["Lena Park", "David Osei"], director: "James Whitaker",
  }),
  movie(305, "english", "Finding Home", 669, {
    year: 2026, genres: ["Family"], runtimeMinutes: 108,
    shortDescription: "A lost dog's journey across a snowy country brings a divided family back together.",
    recommendation: "Perfect for a weekend with children.",
    editorialRating: 3.5, watchProvider: "Streaming", cast: ["Ruby Shaw", "Tom Avery"], director: "Claire Moss",
  }),
];

function song(
  id: number,
  language: ChartLanguage,
  title: string,
  artist: string,
  imageId: number,
  note: string,
  durationSeconds: number,
): Song {
  const slug = `${title}-${artist}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return {
    id,
    slug,
    language,
    title,
    artist,
    artwork: photo(imageId, `${title} artwork (placeholder image)`),
    year: 2026,
    durationSeconds,
    listenUrl: ytSearch(`${title} ${artist} official audio`),
    note,
  };
}

export const songs: Song[] = [
  song(401, "punjabi", "Dhol Di Awaaz", "Raman Sekhon", 453, "A festival anthem built around a thundering dhol line.", 214),
  song(402, "punjabi", "Kanak Rangi", "Noor Aulakh", 107, "A soft harvest love song with tumbi and strings.", 197),
  song(403, "punjabi", "Pind Diyan Gallan", "Jaskaran Bal", 452, "Village stories told over a modern beat.", 188),
  song(404, "punjabi", "Tumbi Te Nach", "Prabh Rai", 145, "Pure dance-floor energy.", 176),
  song(405, "punjabi", "Yaadan", "Mehak Dhaliwal", 39, "A slow ballad about the friends you leave behind.", 241),
  song(501, "hindi", "Raahein", "Ishaan Verma", 660, "From Dil Ke Raaste, the song everyone is humming.", 228),
  song(502, "hindi", "Baarish Ki Dhun", "Kavya Iyer", 696, "A gentle monsoon melody for winter evenings.", 205),
  song(503, "hindi", "Saath Chalo", "Aditya Rao", 360, "An uplifting road-trip song.", 193),
  song(504, "hindi", "Chandni Raatein", "Meera Joshi", 104, "Classical touches over a soft pop arrangement.", 236),
  song(505, "hindi", "Dil Se Dil Tak", "Vivaan Kapoor", 705, "A duet with a big, singable chorus.", 219),
  song(601, "english", "Paper Skies", "Lena Hart", 56, "Dreamy synth-pop for late nights.", 201),
  song(602, "english", "Midnight Platform", "The Lanterns", 223, "Indie rock with a train-station chorus.", 224),
  song(603, "english", "Ocean Between Us", "Theo Marsh", 701, "An acoustic song about long-distance families.", 212),
  song(604, "english", "Slow Summer", "Ivy Chen", 719, "Laid-back and warm.", 189),
  song(605, "english", "Long Way Back", "Ava Brooks", 158, "A soaring closer from her new album.", 247),
];

function release(id: number, title: string, artist: string, imageId: number, releasedAt: string): MusicRelease {
  return {
    id,
    title,
    artist,
    artwork: photo(imageId, `${title} artwork (placeholder image)`),
    releasedAt,
    videoUrl: ytSearch(`${title} ${artist} official music video`),
  };
}

/** Punjabi releases, in any order: the homepage sorts them and shows the five newest. */
export const punjabiReleases: MusicRelease[] = [
  release(701, "Sohni Saver", "Harnoor Virk", 575, "2026-12-07"),
  release(702, "Lohri Di Raat", "Gurtaj Sohal", 158, "2026-12-10"),
  release(703, "Shehar Tere", "Simran Aujla", 342, "2026-12-09"),
  release(704, "Chann Warga", "Arjan Mahal", 56, "2026-12-08"),
  release(705, "Mele Wali Shaam", "Jasleen Kang", 686, "2026-12-07"),
];

const byIds = <T extends { id: number }>(list: T[], ids: number[]) =>
  ids.map((id, i) => ({ rank: i + 1, item: list.find((x) => x.id === id)! }));

export const WEEK_START = "2026-11-30";
export const WEEK_LABEL = "Week of 30 Nov – 6 Dec 2026";

export const charts = {
  punjabi: {
    movies: byIds(movies, [101, 102, 103, 104, 105]),
    songs: byIds(songs, [401, 402, 403, 404, 405]),
  },
  hindi: {
    movies: byIds(movies, [201, 202, 203, 204, 205]),
    songs: byIds(songs, [501, 502, 503, 504, 505]),
  },
  english: {
    movies: byIds(movies, [301, 302, 303, 304, 305]),
    songs: byIds(songs, [601, 602, 603, 604, 605]),
  },
};

/** This week's picks: the #1 film of each language chart. */
export const weeklyPickIds = { punjabi: 101, hindi: 201, english: 301 };
