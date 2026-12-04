import Link from "next/link";
import { getArticlesByCategory } from "@/services/content";
import type { PolicyPage } from "@/data/pages";
import { PageHeader } from "./PageHeader";
import { articleHref } from "@/components/news/ArticleCard";
import { formatDate } from "@/lib/format";

const others = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/corrections", label: "Corrections Policy" },
];

/** Legal / policy page. No advertising on these pages (brief §10). */
export async function PolicyView({ page, path }: { page: PolicyPage; path: string }) {
  // The corrections page also lists stories that carry a correction note.
  const corrected =
    path === "/corrections"
      ? (await Promise.all((["punjab", "india", "world", "entertainment", "opinion"] as const).map((c) => getArticlesByCategory(c))))
          .flat()
          .filter((a) => a.correction)
      : [];

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} crumbs={[{ label: page.title }]} />
      <div className="container-site grid gap-10 py-10 lg:grid-cols-[240px_1fr] lg:py-14">
        <nav aria-label="Policy pages" className="lg:sticky lg:top-20 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {others.map((o) => (
              <li key={o.href}>
                <Link
                  href={o.href}
                  aria-current={o.href === path ? "page" : undefined}
                  className={`block rounded-xs px-3 py-2 text-sm font-bold ${
                    o.href === path ? "bg-ink text-white" : "text-graphite hover:bg-mist"
                  }`}
                >
                  {o.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="prose-legal max-w-[70ch]">
          <p className="rounded-xs border-l-4 border-amber-500 bg-amber-50 p-3 text-sm text-amber-900">
            Draft text for design review. Final wording to be supplied by Dot Punjab TV.
          </p>
          <p className="mt-4 text-sm text-muted">Last updated {formatDate(page.updated)}</p>
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {path === "/corrections" && (
            <section>
              <h2>Recent corrections</h2>
              {corrected.length === 0 ? (
                <p>No corrections have been published.</p>
              ) : (
                <ul>
                  {corrected.map((a) => (
                    <li key={a.id}>
                      <Link href={articleHref(a)} className="font-semibold text-ink underline">
                        {a.title}
                      </Link>{" "}
                      — {a.correction}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
        </div>
      </div>
    </>
  );
}
