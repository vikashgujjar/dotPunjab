import Link from "next/link";
import { Languages } from "lucide-react";

/**
 * Slim note shown only when the interface is in Punjabi or Hindi (CSS, by
 * <html data-lang>): stories appear in that language where an editor has
 * published a version, otherwise in their original language.
 */
export function LanguageNotice() {
  return (
    <aside aria-label="Language note" className="lang-notice border-b border-line bg-soft text-[13px] text-graphite">
      <div className="container-site flex flex-wrap items-center gap-x-3 gap-y-1 py-2">
        <Languages className="size-4 shrink-0 text-brand" aria-hidden />
        <p
          data-l="pa"
          lang="pa"
          className="flex flex-wrap items-center gap-x-3"
        >
          ਜਿਨ੍ਹਾਂ ਖ਼ਬਰਾਂ ਦਾ ਪੰਜਾਬੀ ਰੂਪ ਮੌਜੂਦ ਹੈ, ਉਹ ਪੰਜਾਬੀ ਵਿੱਚ ਦਿਖਾਈਆਂ ਜਾਂਦੀਆਂ ਹਨ; ਬਾਕੀ ਆਪਣੀ
          ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਹਨ।
          <Link
            href="/language/pa"
            className="font-bold text-brand hover:underline"
          >
            ਸਾਰੀਆਂ ਪੰਜਾਬੀ ਖ਼ਬਰਾਂ →
          </Link>
        </p>
        <p
          data-l="hi"
          lang="hi"
          className="flex flex-wrap items-center gap-x-3"
        >
          जिन ख़बरों का हिंदी संस्करण उपलब्ध है, वे हिंदी में दिखती हैं; बाकी अपनी मूल भाषा में
          हैं।
          <Link
            href="/language/hi"
            className="font-bold text-brand hover:underline"
          >
            सभी हिंदी ख़बरें →
          </Link>
        </p>
      </div>
    </aside>
  );
}
