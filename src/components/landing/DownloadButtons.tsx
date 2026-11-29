import Link from "next/link";
import { DOWNLOAD_PLATFORMS } from "@/lib/downloads";

function PlatformIcon({ id }: { id: string }) {
  const className = "h-5 w-5 shrink-0";

  switch (id) {
    case "android":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M17.6 9.48 19.44 6.3a.5.5 0 0 0-.87-.5l-1.9 3.29A12.2 12.2 0 0 0 12 8.5c-1.6 0-3.1.3-4.47.79L5.63 5.8a.5.5 0 1 0-.87.5L6.6 9.48C3.9 11.1 2 14.1 2 17.5h20c0-3.4-1.9-6.4-4.4-8.02ZM7.75 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm8.5 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
        </svg>
      );
    case "google-play":
      // Official Google Play triangle (blue / green / yellow / red)
      return (
        <svg className={className} viewBox="0 0 24 24" aria-hidden>
          <path
            fill="#4285F4"
            d="M3.61 1.814 13.792 12 3.61 22.186A.996.996 0 0 1 3 21.266V2.734a1 1 0 0 1 .61-.92Z"
          />
          <path
            fill="#34A853"
            d="M16.843 15.326 5.864 21.658a1.01 1.01 0 0 1-1.01.03L13.792 12l3.051 3.326Z"
          />
          <path
            fill="#FBBC04"
            d="m16.843 8.674-3.051 3.326 3.051 3.326 2.807-1.626a1 1 0 0 0 0-1.73L16.843 8.674Z"
          />
          <path
            fill="#EA4335"
            d="M5.864 2.342 16.843 8.674 13.792 12 4.854 2.312a.997.997 0 0 1 1.01.03Z"
          />
        </svg>
      );
    case "ios":
      // Official Apple logo silhouette (with leaf)
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
      );
    case "mac":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10A1.5 1.5 0 0 1 18.5 17H5.5A1.5 1.5 0 0 1 4 15.5v-10ZM2 19.25c0-.4.3-.75.75-.75h18.5c.4 0 .75.35.75.75S21.65 20 21.25 20H2.75A.75.75 0 0 1 2 19.25Z" />
        </svg>
      );
    default:
      return null;
  }
}

function iconShellClass(id: string) {
  if (id === "google-play") {
    return "flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5";
  }
  return "flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-black/30 text-white";
}

interface DownloadButtonsProps {
  layout?: "hero" | "compact" | "items";
  className?: string;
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
      className="group flex items-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-4 py-3.5 text-left text-white backdrop-blur-sm transition-colors hover:border-accent/70 hover:bg-white/10"
    >
      <span className={iconShellClass(platform.id)}>
        <PlatformIcon id={platform.id} />
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
          Get for
        </span>
        <span className="block truncate text-sm font-bold text-white">
          {platform.label}
        </span>
      </span>
    </Link>
  );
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
            {platform.id === "google-play" ? (
              <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-white p-0.5">
                <PlatformIcon id={platform.id} />
              </span>
            ) : (
              <PlatformIcon id={platform.id} />
            )}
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
      className={`grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
      role="group"
      aria-label="Download for your platform"
    >
      {DOWNLOAD_PLATFORMS.map((platform) => (
        <HeroPlatformLink key={platform.id} platform={platform} />
      ))}
    </div>
  );
}
