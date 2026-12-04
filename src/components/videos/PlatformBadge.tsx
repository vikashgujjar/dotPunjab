import type { VideoPlatform } from "@/types/content";
import { SocialGlyph } from "@/components/common/SocialIcon";

export const platformLabel: Record<VideoPlatform, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
};

const platformBg: Record<VideoPlatform, string> = {
  instagram: "bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af]",
  facebook: "bg-facebook",
  youtube: "bg-youtube",
};

export function PlatformBadge({
  platform,
  withLabel = false,
  className = "",
}: {
  platform: VideoPlatform;
  withLabel?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-xs text-white shadow-sm ${platformBg[platform]} ${
        withLabel ? "px-2 py-1 text-[11px] font-bold" : "size-7 justify-center"
      } ${className}`}
    >
      <SocialGlyph platform={platform} className="size-3.5" />
      {withLabel ? platformLabel[platform] : <span className="sr-only">{platformLabel[platform]}</span>}
    </span>
  );
}
