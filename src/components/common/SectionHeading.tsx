import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Editorial section heading: small red kicker, large mixed-case display title,
 * optional extra controls and a "View all" pill. Same props as Phase 2.
 */
export function SectionHeading({
  title,
  href,
  linkLabel = "View all",
  kicker,
  tone = "light",
  as: Tag = "h2",
  className = "",
  children,
}: {
  title: React.ReactNode;
  href?: string;
  linkLabel?: string;
  kicker?: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b pb-4 lg:mb-8 ${
        dark ? "border-white/15" : "border-line"
      } ${className}`}
    >
      <div className="min-w-0">
        {kicker && (
          <p className={`kicker mb-2 flex items-center gap-2 ${dark ? "text-brand-bright" : "text-brand"}`}>
            <span className="size-1.5 rounded-full bg-current" aria-hidden />
            {kicker}
          </p>
        )}
        <Tag className={`section-title text-[1.75rem] sm:text-[2.125rem] lg:text-[2.5rem] ${dark ? "text-white" : "text-ink"}`}>
          {title}
        </Tag>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {children}
        {href && <ViewAllLink href={href} label={linkLabel} tone={tone} />}
      </div>
    </div>
  );
}

export function ViewAllLink({
  href,
  label = "View all",
  tone = "light",
}: {
  href: string;
  label?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-[13px] font-bold transition-colors ${
        tone === "dark"
          ? "border-white/25 text-white hover:border-white hover:bg-white hover:text-ink"
          : "border-line text-ink hover:border-ink"
      }`}
    >
      {label}
      <ArrowRight className="size-3.5 text-brand transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}
