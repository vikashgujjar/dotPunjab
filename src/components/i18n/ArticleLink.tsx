"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import type { Article } from "@/types/content";
import { useLocale } from "./locale";

/**
 * Link to a story that follows the reader's interface language: it points to
 * the editor-linked translation when one exists, else to the original story.
 */
export function ArticleLink({
  article,
  ...props
}: { article: Article } & Omit<ComponentProps<typeof Link>, "href" | "lang">) {
  const locale = useLocale();
  const own = `/${article.category}/${article.slug}`;
  const v = article.variants?.[locale];
  return (
    <Link
      href={v?.href ?? own}
      lang={v?.language ?? article.language}
      {...props}
    />
  );
}
