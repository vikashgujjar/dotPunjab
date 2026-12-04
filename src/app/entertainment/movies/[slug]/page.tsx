import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clapperboard } from "lucide-react";
import { getAllMovies, getChart, getMovie, getMovieRank } from "@/services/content";
import { Breadcrumbs } from "@/components/layout/PageHeader";
import { Rating } from "@/components/common/Rating";
import { SaveButton } from "@/components/membership/SaveButton";
import { WatchInfo } from "@/components/entertainment/EntertainmentCards";
import { MovieRows } from "@/components/entertainment/ChartList";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { JsonLd } from "@/components/common/JsonLd";
import { formatRuntime } from "@/lib/format";

const langName = { punjabi: "Punjabi", hindi: "Hindi", english: "English" } as const;

export async function generateStaticParams() {
  return (await getAllMovies()).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/entertainment/movies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = await getMovie(slug);
  if (!m) return {};
  return {
    title: `${m.title} (${m.year}) — review and where to watch`,
    description: m.shortDescription,
    alternates: { canonical: `/entertainment/movies/${m.slug}` },
    openGraph: { title: m.title, description: m.shortDescription, images: [m.poster.portraitSrc ?? m.poster.src] },
  };
}

export default async function MoviePage({ params }: PageProps<"/entertainment/movies/[slug]">) {
  const { slug } = await params;
  const movie = await getMovie(slug);
  if (!movie) notFound();
  const [rank, chart] = await Promise.all([getMovieRank(movie.id), getChart(movie.language)]);

  return (
    <>
      <section className="cinema-bg grain on-dark relative overflow-hidden text-white">
        {/* Blurred backdrop */}
        <Image
          src={movie.poster.src}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover opacity-25 blur-2xl"
        />
        <div className="container-site relative py-8 lg:py-14">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Entertainment", href: "/entertainment" }, { label: "Movies" }, { label: movie.title }]}
          />
          <div className="mt-7 grid gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[320px_1fr] lg:gap-12">
            <div className="relative mx-auto aspect-[2/3] w-[220px] overflow-hidden rounded-sm shadow-2xl shadow-black/60 ring-1 ring-white/10 md:w-full">
              <Image
                src={movie.poster.portraitSrc ?? movie.poster.src}
                alt={movie.poster.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 320px, 260px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              {rank && (
                <p className="kicker self-start bg-brand px-2.5 py-1.5 text-white">
                  #{rank} in this week&apos;s {langName[movie.language]} Top 5
                </p>
              )}
              <h1 className="font-display mt-4 text-[2.6rem] leading-[0.92] font-black uppercase sm:text-[3.6rem] lg:text-[4.4rem]">
                {movie.title}
              </h1>
              <p className="mt-3 text-sm font-semibold text-white/70">
                {langName[movie.language]} · {movie.genres.join(" · ")} · {movie.year} · {formatRuntime(movie.runtimeMinutes)}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <Rating value={movie.editorialRating} size="size-5" />
                {movie.editorialRating && (
                  <span className="text-sm text-white/70">Dot Punjab rating {movie.editorialRating}/5</span>
                )}
              </div>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{movie.shortDescription}</p>
              <blockquote className="mt-5 max-w-2xl border-l-4 border-brand pl-4">
                <p className="kicker text-white/60">Why we picked it</p>
                <p className="mt-1 text-base text-white/90 italic">{movie.recommendation}</p>
              </blockquote>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {movie.trailerUrl && (
                  <a href={movie.trailerUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <Clapperboard className="size-4" aria-hidden />
                    Watch trailer
                  </a>
                )}
                <span className="[&_.btn-outline]:border-white/50 [&_.btn-outline]:bg-transparent [&_.btn-outline]:text-white">
                  <WatchInfo movie={movie} large />
                </span>
                <SaveButton kind="watchlist" title={movie.title} variant="button" tone="dark" />
              </div>
              <dl className="mt-8 grid max-w-xl grid-cols-2 gap-4 border-t border-white/15 pt-6 text-sm">
                <div>
                  <dt className="kicker text-white/50">Director</dt>
                  <dd className="mt-1 font-semibold">{movie.director}</dd>
                </div>
                <div>
                  <dt className="kicker text-white/50">Cast</dt>
                  <dd className="mt-1 font-semibold">{movie.cast.join(", ")}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <div className="container-site grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:py-14">
        <AdSlot slot="A5" page="video" className="max-w-[720px]" />
        <section aria-labelledby="chart" className="lg:row-span-2">
          <h2 id="chart" className="font-display mb-3 border-b-2 border-ink pb-2 text-2xl font-black uppercase">
            {langName[movie.language]} Top 5 Movies
          </h2>
          <MovieRows entries={chart.movies} />
          <Link href={`/entertainment#top-5-${movie.language}`} className="mt-4 inline-block text-sm font-bold text-brand hover:underline">
            See all {langName[movie.language]} picks →
          </Link>
        </section>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Movie",
          name: movie.title,
          dateCreated: String(movie.year),
          genre: movie.genres,
          director: { "@type": "Person", name: movie.director },
          actor: movie.cast.map((name) => ({ "@type": "Person", name })),
          description: movie.shortDescription,
        }}
      />
    </>
  );
}
