import type { Metadata } from "next";
import { getShorts } from "@/services/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { AdSlot } from "@/components/advertisements/AdSlot";
import { ReelsBrowser } from "@/components/videos/ReelsBrowser";

export const metadata: Metadata = {
  title: "Shorts & Reels",
  description: "The latest Instagram Reels, Facebook Reels and YouTube Shorts from Dot Punjab TV's official accounts.",
  alternates: { canonical: "/reels" },
};

export default async function ReelsPage() {
  const shorts = await getShorts();
  return (
    <>
      <AdSlot slot="A1" page="reels" className="container-site pt-4" />
      <PageHeader
        title="Shorts & Reels"
        intro="Newest first, from our official Instagram, Facebook and YouTube accounts. Tap a clip to watch — every link opens the exact post on our verified account."
        crumbs={[{ label: "Shorts & Reels" }]}
      />
      <div className="container-site py-8 lg:py-10">
        <ReelsBrowser videos={shorts} />
      </div>
      <AdSlot slot="A4" page="reels" className="container-site pb-12" />
    </>
  );
}
