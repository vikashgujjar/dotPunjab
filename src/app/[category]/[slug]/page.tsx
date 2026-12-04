import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllArticleParams, getArticle } from "@/services/content";
import { ArticleView } from "@/components/news/ArticleView";
import { articleHref } from "@/components/news/ArticleCard";

export async function generateStaticParams() {
  return (await getAllArticleParams()).filter((p) => p.category !== "entertainment");
}

export async function generateMetadata({ params }: PageProps<"/[category]/[slug]">): Promise<Metadata> {
  const { category, slug } = await params;
  const a = await getArticle(category, slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: {
      canonical: articleHref(a),
      languages: Object.fromEntries((a.translations ?? []).map((t) => [t.language, `/${t.category}/${t.slug}`])),
    },
    openGraph: {
      type: "article",
      title: a.title,
      description: a.summary,
      images: [{ url: a.image.src, alt: a.image.alt }],
      publishedTime: a.publishedAt,
      authors: [a.author.name],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.summary, images: [a.image.src] },
  };
}

export default async function ArticlePage({ params }: PageProps<"/[category]/[slug]">) {
  const { category, slug } = await params;
  const article = await getArticle(category, slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
