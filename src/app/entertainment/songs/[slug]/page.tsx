import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Headphones } from "lucide-react";
import { getAllSongs, getChart, getSong, getSongRank } from "@/services/content";
import { Breadcrumbs } from "@/components/layout/PageHeader";
import { SongRows } from "@/components/entertainment/ChartList";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { formatDuration } from "@/lib/format";

const langName = { punjabi: "Punjabi", hindi: "Hindi", english: "English" } as const;

export async function generateStaticParams() {
  return (await getAllSongs()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/entertainment/songs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = await getSong(slug);
  if (!s) return {};
  return {
    title: `${s.title} — ${s.artist}`,
    description: s.note,
    alternates: { canonical: `/entertainment/songs/${s.slug}` },
  };
}

export default async function SongPage({ params }: PageProps<"/entertainment/songs/[slug]">) {
  const { slug } = await params;
  const song = await getSong(slug);
  if (!song) notFound();
  const [rank, chart] = await Promise.all([getSongRank(song.id), getChart(song.language)]);

  return (
    <>
      <section className="cinema-bg grain on-dark relative overflow-hidden text-white">
        <Image src={song.artwork.src} alt="" fill sizes="100vw" className="scale-110 object-cover opacity-25 blur-2xl" />
        <div className="container-site relative py-8 lg:py-14">
          <Breadcrumbs tone="dark" items={[{ label: "Entertainment", href: "/entertainment" }, { label: "Songs" }, { label: song.title }]} />
          <div className="mt-7 grid items-end gap-8 md:grid-cols-[280px_1fr] lg:gap-12">
            <div className="relative mx-auto aspect-square w-[240px] overflow-hidden rounded-sm shadow-2xl shadow-black/60 ring-1 ring-white/10 md:w-full">
              <Image src={song.artwork.src} alt={song.artwork.alt} fill loading="eager" fetchPriority="high" sizes="280px" className="object-cover" />
            </div>
            <div>
              {rank && (
                <p className="kicker inline-block bg-brand px-2.5 py-1.5 text-white">
                  #{rank} in this week&apos;s {langName[song.language]} Top 5 Songs
                </p>
              )}
              <h1 className="font-display mt-4 text-[2.6rem] leading-[0.92] font-black uppercase sm:text-[3.6rem]">{song.title}</h1>
              <p className="mt-3 text-xl font-semibold">{song.artist}</p>
              <p className="mt-1 text-sm text-white/65">
                {langName[song.language]} · {song.year} · {formatDuration(song.durationSeconds)}
              </p>
              <p className="mt-5 max-w-xl text-lg text-white/90">{song.note}</p>
              {song.listenUrl && (
                <a href={song.listenUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-7">
                  <Headphones className="size-4" aria-hidden />
                  Listen on the official channel
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
      <div className="container-site grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:py-14">
        <AdSlot slot="A5" page="video" className="max-w-[720px]" />
        <section aria-labelledby="chart">
          <h2 id="chart" className="font-display mb-3 border-b-2 border-ink pb-2 text-2xl font-black uppercase">
            {langName[song.language]} Top 5 Songs
          </h2>
          <SongRows entries={chart.songs} />
          <Link href={`/entertainment#top-5-${song.language}`} className="mt-4 inline-block text-sm font-bold text-brand hover:underline">
            See all {langName[song.language]} picks →
          </Link>
        </section>
      </div>
    </>
  );
}
