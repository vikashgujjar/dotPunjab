import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { getLongVideos, getShorts } from "@/services/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { VideoCard } from "@/components/videos/VideoCard";
import { ReelGallery } from "@/components/videos/ReelGallery";
import { PlatformBadge } from "@/components/videos/PlatformBadge";
import { formatDate, formatDuration } from "@/lib/format";

export const metadata: Metadata = {
  title: "Watch — Videos from Dot Punjab TV",
  description: "Documentaries, reviews, culture and news videos from Dot Punjab TV.",
  alternates: { canonical: "/watch" },
};

export default async function WatchPage() {
  const [videos, shorts] = await Promise.all([getLongVideos(), getShorts()]);
  const [lead, ...rest] = videos;

  return (
    <>
      <AdSlot slot="A1" page="watch" className="container-site pt-4" />
      <PageHeader
        tone="dark"
        title="Watch"
        intro="Documentaries, reviews and stories from Punjab and beyond. Full videos play on our official YouTube channel."
        crumbs={[{ label: "Watch" }]}
      />

      {lead && (
        <section aria-label="Featured video" className="bg-ink pb-10 text-white lg:pb-14">
          <div className="container-site">
            <Link href={`/watch/${lead.slug}`} className="group on-dark grid overflow-hidden rounded-xs bg-white/[0.04] ring-1 ring-white/10 lg:grid-cols-[1.6fr_1fr]">
              <div className="relative aspect-video overflow-hidden">
                <Image src={lead.thumbnail.src} alt={lead.thumbnail.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 800px, 100vw" className="img-zoom object-cover" />
                <span className="absolute inset-0 m-auto grid size-20 place-items-center rounded-full bg-brand shadow-2xl transition-transform group-hover:scale-110" aria-hidden>
                  <Play className="ml-1 size-8 fill-current" />
                </span>
              </div>
              <div className="flex flex-col justify-center gap-3 p-6 lg:p-10">
                <PlatformBadge platform={lead.platform} withLabel className="self-start" />
                <p className="kicker text-brand-bright">{lead.category} · Featured</p>
                <h2 className="headline text-[1.8rem] lg:text-[2.2rem]">
                  <span className="link-headline">{lead.title}</span>
                </h2>
                {lead.description && <p className="text-white/75">{lead.description}</p>}
                <p className="text-sm text-white/55">
                  {formatDate(lead.publishedAt)} · {formatDuration(lead.durationSeconds)}
                </p>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section aria-labelledby="all-videos" className="container-site py-10 lg:py-14">
        <SectionHeading title={<span id="all-videos">Latest videos</span>} />
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {rest.map((v) => (
            <li key={v.id}>
              <VideoCard video={v} />
            </li>
          ))}
        </ul>
      </section>

      <AdSlot slot="A4" page="watch" className="container-site py-4" />

      <section aria-labelledby="shorts" className="reveal container-site py-10 lg:py-14">
        <SectionHeading title={<span id="shorts">Shorts &amp; Reels</span>} href="/reels" />
        <ReelGallery videos={shorts} />
      </section>
    </>
  );
}
