"use client";

import { useSyncExternalStore } from "react";
import { isLocale, LOCALE_STORAGE_KEY, type Locale } from "@/lib/i18n";

const EVENT = "dp-lang-change";

function read(): Locale {
  const v = document.documentElement.dataset.lang;
  return isLocale(v) ? v : "en";
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Current interface language ("en" during server render and hydration). */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, read, () => "en");
}

/** Switch the interface language in place: no navigation, remembered for next visit. */
export function setLocale(l: Locale) {
  document.documentElement.dataset.lang = l;
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, l);
  } catch {}
  document.cookie = `${LOCALE_STORAGE_KEY}=${l}; path=/; max-age=31536000; samesite=lax`;
  window.dispatchEvent(new Event(EVENT));
}
