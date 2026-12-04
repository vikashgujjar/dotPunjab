import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllArticleParams, getArticle } from "@/services/content";
import { ArticleView } from "@/components/news/ArticleView";

export async function generateStaticParams() {
  return (await getAllArticleParams())
    .filter((p) => p.category === "entertainment")
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/entertainment/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = await getArticle("entertainment", slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: `/entertainment/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.summary, images: [a.image.src] },
  };
}

export default async function EntertainmentArticlePage({ params }: PageProps<"/entertainment/[slug]">) {
  const { slug } = await params;
  const article = await getArticle("entertainment", slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
