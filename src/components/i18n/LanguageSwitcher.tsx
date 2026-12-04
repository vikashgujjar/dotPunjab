"use client";

import { languages } from "@/lib/site";
import { setLocale, useLocale } from "./locale";

/**
 * ਪੰਜਾਬੀ | हिंदी | English: switches the interface language in place (no
 * redirect). `variant="pills"` is the segmented control used in the mobile drawer.
 */
export function LanguageSwitcher({
  tone = "light",
  variant = "inline",
  label = "Website language",
}: {
  tone?: "light" | "dark";
  variant?: "inline" | "pills";
  label?: string;
}) {
  const locale = useLocale();
  const dark = tone === "dark";
  if (variant === "pills") {
    return (
      <div role="group" aria-label={label}>
        <ul className="grid grid-cols-3 gap-1 rounded-full bg-mist p-1">
          {languages.map((l) => {
            const on = locale === l.code;
            return (
              <li key={l.code}>
                <button
                  type="button"
                  lang={l.code}
                  aria-pressed={on}
                  onClick={() => setLocale(l.code)}
                  className={`native-label flex h-10 w-full items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                    on
                      ? "bg-brand text-white shadow"
                      : "text-graphite hover:bg-white hover:text-brand"
                  }`}
                >
                  {l.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
  return (
    <div role="group" aria-label={label}>
      <ul
        className={`flex w-fit items-center divide-x ${dark ? "divide-white/25" : "divide-ink/20"}`}
      >
        {languages.map((l) => {
          const on = locale === l.code;
          return (
            <li key={l.code}>
              <button
                type="button"
                lang={l.code}
                aria-pressed={on}
                title={`Show the website in ${l.name}`}
                onClick={() => setLocale(l.code)}
                className={`native-label relative block px-2.5 py-1 font-semibold transition-colors ${
                  dark
                    ? on
                      ? "text-white"
                      : "text-white/70 hover:text-white"
                    : on
                      ? "text-brand"
                      : "text-ink hover:text-brand"
                }`}
              >
                {l.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-brand transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0"}`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
