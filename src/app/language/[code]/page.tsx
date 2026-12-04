import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { LanguageCode } from "@/types/content";
import { articles } from "@/data/articles";
import { getShorts } from "@/services/content";
import { PageHeader } from "@/components/layout/PageHeader";
import { ArticleCard } from "@/components/news/ArticleCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ReelGallery } from "@/components/videos/ReelGallery";
import { languageLabel, languageName } from "@/lib/format";

const CODES: LanguageCode[] = ["pa", "hi", "en"];

export function generateStaticParams() {
  return CODES.map((code) => ({ code }));
}

export async function generateMetadata({ params }: PageProps<"/language/[code]">): Promise<Metadata> {
  const { code } = await params;
  if (!CODES.includes(code as LanguageCode)) return {};
  return { title: `${languageName[code as LanguageCode]} stories`, alternates: { canonical: `/language/${code}` } };
}

/**
 * Browse content written in one language. The interface stays in English
 * (confirmed primary language); this page filters CONTENT by language.
 */
export default async function LanguagePage({ params }: PageProps<"/language/[code]">) {
  const { code } = await params;
  if (!CODES.includes(code as LanguageCode)) notFound();
  const lang = code as LanguageCode;
  // Service layer will expose ?lang= filtering in Phase 4 (GET /api/v1/news?lang=).
  const stories = articles.filter((a) => a.language === lang).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const clips = (await getShorts()).filter((v) => v.language === lang);

  return (
    <>
      <PageHeader
        title={<span lang={lang}>{languageLabel[lang]}</span>}
        intro={`Stories and videos in ${languageName[lang]}. Menus and buttons stay in English.`}
        crumbs={[{ label: `${languageName[lang]} content` }]}
      />
      <section className="container-site py-8 lg:py-10" aria-labelledby="lang-stories">
        <SectionHeading title={<span id="lang-stories">Stories</span>} />
        {stories.length === 0 ? (
          <p className="rounded-sm bg-mist p-6 text-muted">No {languageName[lang]} stories yet.</p>
        ) : (
          <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {stories.slice(0, 12).map((a) => (
              <li key={a.id}>
                <ArticleCard article={a} showSummary />
              </li>
            ))}
          </ul>
        )}
      </section>
      {clips.length > 0 && (
        <section className="container-site pb-12" aria-labelledby="lang-clips">
          <SectionHeading title={<span id="lang-clips">Reels &amp; Shorts</span>} href="/reels" />
          <ReelGallery videos={clips} />
        </section>
      )}
    </>
  );
}
