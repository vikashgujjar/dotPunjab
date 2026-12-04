import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLongVideos, getVideo } from "@/services/content";
import { Breadcrumbs } from "@/components/layout/PageHeader";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { VideoCard } from "@/components/videos/VideoCard";
import { InlinePlayer } from "@/components/videos/InlinePlayer";
import { ShareBar } from "@/components/common/ShareBar";
import { SaveButton } from "@/components/membership/SaveButton";
import { site } from "@/lib/site";
import { formatDateTime, formatDuration } from "@/lib/format";

export async function generateStaticParams() {
  return (await getLongVideos()).map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/watch/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const v = await getVideo(slug);
  if (!v) return {};
  return {
    title: v.title,
    description: v.description ?? v.title,
    alternates: { canonical: `/watch/${v.slug}` },
    openGraph: { type: "video.other", title: v.title, images: [v.thumbnail.src] },
  };
}

export default async function VideoPage({ params }: PageProps<"/watch/[slug]">) {
  const { slug } = await params;
  const video = await getVideo(slug);
  if (!video) notFound();
  const more = (await getLongVideos()).filter((v) => v.id !== video.id).slice(0, 4);
  const url = new URL(`/watch/${video.slug}`, site.url).toString();

  return (
    <>
      <section className="bg-ink text-white">
        <div className="container-site py-6 lg:py-8">
          <Breadcrumbs tone="dark" items={[{ label: "Watch", href: "/watch" }, { label: video.category }]} />
          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <InlinePlayer video={video} />
            <div className="on-dark flex flex-col gap-3">
              <p className="kicker text-brand-bright">{video.category}</p>
              <h1 className="headline text-[1.9rem] lg:text-[2.2rem]">{video.title}</h1>
              {video.description && <p className="text-white/75">{video.description}</p>}
              <p className="text-sm text-white/55">
                {formatDateTime(video.publishedAt)}
                {video.durationSeconds ? ` · ${formatDuration(video.durationSeconds)}` : ""}
              </p>
              <div className="mt-2 flex items-center gap-2 rounded-sm bg-white p-2 text-ink">
                <ShareBar url={url} title={video.title} />
                <SaveButton kind="video" title={video.title} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="container-site py-10">
        <AdSlot slot="A5" page="video" className="max-w-[720px]" />
      </div>
      <section aria-labelledby="more" className="container-site pb-12">
        <SectionHeading title={<span id="more">More to watch</span>} href="/watch" />
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((v) => (
            <li key={v.id}>
              <VideoCard video={v} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
