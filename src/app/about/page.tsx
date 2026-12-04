import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eye, Languages, ScaleIcon, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { photo } from "@/data/photos";

export const metadata: Metadata = {
  title: "About Us",
  description: "Dot Punjab TV is a news, culture and entertainment publisher for Punjab, India and the world.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: Eye, title: "Report with care", text: "We check before we publish, name our sources where we can, and separate news from opinion." },
  { icon: ShieldCheck, title: "Correct in public", text: "When we get something wrong we fix it and say so on the story." },
  { icon: Languages, title: "Three languages", text: "We publish in Punjabi, Hindi and English, for readers in Punjab and around the world." },
  { icon: ScaleIcon, title: "Ads are always labelled", text: "Advertisers buy a clearly marked space. They never buy coverage or a chart position." },
];

const hero = photo(192, "People silhouetted against a large window");

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Dot Punjab TV"
        intro="News. Culture. Entertainment. Stories from Punjab, India and the world, told by people who know them."
        crumbs={[{ label: "About Us" }]}
      />
      <section className="container-site grid gap-10 py-10 lg:grid-cols-2 lg:items-center lg:py-14">
        <div className="relative aspect-4/3 overflow-hidden rounded-xs bg-mist">
          <Image src={hero.src} alt={hero.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="max-w-xl">
          <h2 className="headline text-3xl">Local stories deserve a wide audience</h2>
          <p className="mt-4 text-lg leading-relaxed text-graphite">
            Dot Punjab TV covers the news that matters to Punjabi families wherever they live: farming and the economy,
            heritage and city life, national and world events, and the films and music people talk about.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-graphite">
            Our news is free to read. Membership is free too, and only adds saving, a watchlist and an optional digest.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact#send-a-story" className="btn btn-primary">Send us a story</Link>
            <Link href="/advertise" className="btn btn-outline">Advertise with us</Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="values" className="bg-ink py-12 text-white lg:py-16">
        <div className="container-site">
          <h2 id="values" className="font-display text-3xl font-black uppercase sm:text-4xl">What we stand for</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t-2 border-brand pt-5">
                <Icon className="size-7 text-brand" aria-hidden />
                <p className="mt-3 text-lg font-bold">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <p className="container-site py-6 text-xs text-muted">
        Draft page: team details, history and contact addresses to be supplied by Dot Punjab TV.
      </p>
    </>
  );
}