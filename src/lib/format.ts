const IST = "Asia/Kolkata";

/** "2 Dec 2026" */
export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: IST,
  }).format(new Date(iso));
}

/** "2 Dec 2026, 9:00 am IST" */
export function formatDateTime(iso: string) {
  const s = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: IST,
  }).format(new Date(iso));
  return `${s} IST`;
}

/** "9:00 am" in IST */
export function formatTime(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: IST,
  }).format(new Date(iso));
}

/** 754 -> "12:34" */
export function formatDuration(seconds?: number) {
  if (seconds == null) return undefined;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return `${h ? `${h}:` : ""}${mm}:${String(s).padStart(2, "0")}`;
}

/** 138 -> "2h 18m" */
export function formatRuntime(minutes: number) {
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

export const languageLabel = { pa: "ਪੰਜਾਬੀ", hi: "हिंदी", en: "English" } as const;
export const languageName = { pa: "Punjabi", hi: "Hindi", en: "English" } as const;
