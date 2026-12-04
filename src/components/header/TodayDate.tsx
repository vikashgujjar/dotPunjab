"use client";

import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const subscribe = () => () => {};

/**
 * Today's date in IST for the utility bar. Rendered only in the browser (the
 * server snapshot is empty), so cached pages never show a stale date. The fixed
 * min-width keeps the bar from shifting when it appears.
 */
export function TodayDate() {
  const today = useSyncExternalStore(
    subscribe,
    () => fmt.format(new Date()),
    () => "",
  );
  return (
    <span className="inline-block min-w-[13.5rem] font-semibold text-graphite" suppressHydrationWarning>
      {today}
    </span>
  );
}
