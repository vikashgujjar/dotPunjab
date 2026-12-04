import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BreakingItem } from "@/types/content";

export function BreakingList({ items }: { items: (BreakingItem & { time: string })[] }) {
  if (items.length === 0) {
    return <p className="rounded-sm bg-mist p-5 text-muted">There are no active alerts right now.</p>;
  }
  return (
    <ol className="relative border-l-2 border-brand/25 pl-6">
      {items.map((item) => (
        <li key={item.id} className="relative pb-7 last:pb-0">
          <span className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-brand ring-4 ring-brand-tint" aria-hidden />
          <time dateTime={item.startsAt} className="kicker text-brand">
            {item.time} IST
          </time>
          <p className="headline mt-1 text-[1.25rem] sm:text-[1.4rem]">
            {item.href ? (
              <Link href={item.href} className="group inline">
                <span className="link-headline">{item.headline}</span>
                <ArrowRight className="ml-1.5 inline size-4 text-brand transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            ) : (
              item.headline
            )}
          </p>
        </li>
      ))}
    </ol>
  );
}
