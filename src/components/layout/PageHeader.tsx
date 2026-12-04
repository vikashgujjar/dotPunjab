import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/common/JsonLd";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-1 text-[12.5px] font-semibold ${tone === "dark" ? "text-white" : "text-muted"}`}>
          {all.map((c, i) => (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
              {c.href && i < all.length - 1 ? (
                <Link href={c.href} className={tone === "dark" ? "underline-offset-2 hover:underline" : "hover:text-brand"}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current={i === all.length - 1 ? "page" : undefined} className={tone === "dark" ? "text-white" : "text-ink"}>
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: new URL(c.href, site.url).toString() } : {}),
          })),
        }}
      />
    </>
  );
}

/** Section/page masthead: breadcrumb, big title, intro, optional extra row. */
export function PageHeader({
  title,
  intro,
  crumbs,
  kicker,
  tone = "light",
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: Crumb[];
  kicker?: string;
  tone?: "light" | "dark";
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <header className={dark ? "cinema-bg on-dark relative overflow-hidden text-white" : "border-b border-line"}>
      <div className={`container-site ${dark ? "py-10 lg:py-14" : "pt-6 pb-7 lg:pt-8 lg:pb-9"}`}>
        <Breadcrumbs items={crumbs} tone={tone} />
        {kicker && <p className={`kicker mt-5 ${dark ? "text-brand-bright" : "text-brand"}`}>{kicker}</p>}
        <h1
          className={`font-display ${kicker ? "mt-1" : "mt-4"} text-[2.6rem] leading-[0.92] font-black tracking-tight uppercase sm:text-[3.5rem] lg:text-[4.5rem]`}
        >
          {title}
          <span className="text-brand">.</span>
        </h1>
        {intro && (
          <p className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-lg ${dark ? "text-white/80" : "text-muted"}`}>
            {intro}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </header>
  );
}

/** Anchor chips for jumping between sub-sections. */
export function SubNav({ items, tone = "light" }: { items: { label: string; href: string }[]; tone?: "light" | "dark" }) {
  return (
    <nav aria-label="In this section">
      <ul className="scroller -mx-4 gap-2 px-4 md:mx-0 md:flex md:flex-wrap md:px-0">
        {items.map((i) => (
          <li key={i.href}>
            <Link
              href={i.href}
              className={`inline-flex h-9 items-center rounded-full border px-4 text-[13px] font-bold whitespace-nowrap transition-colors ${
                tone === "dark"
                  ? "border-white/25 text-white hover:border-white hover:bg-white hover:text-ink"
                  : "border-line text-graphite hover:border-ink hover:bg-ink hover:text-white"
              }`}
            >
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
