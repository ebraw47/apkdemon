export type DownloadPlatform = {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  description: string;
  primary?: boolean;
};

/**
 * Platform download targets. Replace href with a real APK / store URL when ready.
 */
export const DOWNLOAD_PLATFORMS: DownloadPlatform[] = [
  {
    id: "android",
    label: "Android",
    shortLabel: "APK",
    href: "#android-games",
    description: "Browse Android casino game guides",
  },
];
