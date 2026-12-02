import Link from "next/link";
import { DOWNLOAD_PLATFORMS } from "@/lib/downloads";

function PlatformIcon({ id }: { id: string }) {
  const className = "h-5 w-5 shrink-0";

  if (id === "android") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M17.6 9.48 19.44 6.3a.5.5 0 0 0-.87-.5l-1.9 3.29A12.2 12.2 0 0 0 12 8.5c-1.6 0-3.1.3-4.47.79L5.63 5.8a.5.5 0 1 0-.87.5L6.6 9.48C3.9 11.1 2 14.1 2 17.5h20c0-3.4-1.9-6.4-4.4-8.02ZM7.75 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm8.5 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
      </svg>
    );
  }

  return null;
}

function HeroPlatformLink({
  platform,
}: {
  platform: (typeof DOWNLOAD_PLATFORMS)[number];
}) {
  return (
    <Link
      id={`download-${platform.id}`}
      href={platform.href}
      className="group flex h-full min-h-[3.5rem] items-center gap-2.5 rounded-2xl border border-white/20 bg-white/5 px-3 py-3 text-left text-white backdrop-blur-sm transition-colors hover:border-accent/70 hover:bg-white/10 sm:gap-3 sm:px-4 sm:py-3.5"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-black/30 text-white sm:h-10 sm:w-10">
        <PlatformIcon id={platform.id} />
      </span>
      <span className="min-w-0">
        <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-white/55 sm:text-[11px]">
          Get for
        </span>
        <span className="block truncate text-xs font-bold text-white sm:text-sm">
          {platform.label}
        </span>
      </span>
    </Link>
  );
}

interface DownloadButtonsProps {
  layout?: "hero" | "compact" | "items";
  className?: string;
}

export default function DownloadButtons({
  layout = "hero",
  className = "",
}: DownloadButtonsProps) {
  if (layout === "compact") {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {DOWNLOAD_PLATFORMS.map((platform) => (
          <Link
            key={platform.id}
            href={platform.href}
            className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-raised px-3 py-2 text-xs font-semibold text-white transition hover:border-accent hover:text-accent-bright"
          >
            <PlatformIcon id={platform.id} />
            {platform.label}
          </Link>
        ))}
      </div>
    );
  }

  if (layout === "items") {
    return (
      <>
        {DOWNLOAD_PLATFORMS.map((platform) => (
          <HeroPlatformLink key={platform.id} platform={platform} />
        ))}
      </>
    );
  }

  return (
    <div
      className={`grid w-full max-w-md grid-cols-1 gap-3 ${className}`}
      role="group"
      aria-label="Download for Android"
    >
      {DOWNLOAD_PLATFORMS.map((platform) => (
        <HeroPlatformLink key={platform.id} platform={platform} />
      ))}
    </div>
  );
}
