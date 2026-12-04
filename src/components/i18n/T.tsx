import type { ReactNode } from "react";
import { dict, type Locale } from "@/lib/i18n";
import type { Article } from "@/types/content";

/**
 * Translatable interface text. Renders the English, Punjabi and Hindi
 * versions side by side; CSS shows only the one matching
 * <html data-lang> (set before first paint by the head script in the root
 * layout). Works in server and client components, keeps pages static, and
 * switches instantly with no flash of English.
 *
 * `en` lets the English version keep rich markup (e.g. a gradient word).
 */
export function T({ children, en }: { children: string; en?: ReactNode }) {
  const d = dict[children];
  if (!d) return <>{en ?? children}</>;
  return (
    <>
      <span data-l="en" lang="en">
        {en ?? children}
      </span>
      <span data-l="pa" lang="pa">
        {d.pa}
      </span>
      <span data-l="hi" lang="hi">
        {d.hi}
      </span>
    </>
  );
}

/**
 * A story headline in the reader's language when an editor has linked a
 * translation; otherwise the original headline (never machine-translated).
 */
export function ArticleTitle({ article }: { article: Article }) {
  const v = article.variants;
  if (!v || Object.keys(v).length < 2) return <>{article.title}</>;
  const pick = (l: Locale) =>
    v[l] ?? { title: article.title, href: "", language: article.language };
  return (
    <>
      {(["en", "pa", "hi"] as const).map((l) => {
        const x = pick(l);
        return (
          <span key={l} data-l={l} lang={x.language}>
            {x.title}
          </span>
        );
      })}
    </>
  );
}
