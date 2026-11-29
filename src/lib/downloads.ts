export type DownloadPlatform = {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  description: string;
  primary?: boolean;
};

/**
 * Platform download targets. Replace hrefs with real store / APK URLs when ready.
 */
export const DOWNLOAD_PLATFORMS: DownloadPlatform[] = [
  {
    id: "android",
    label: "Android",
    shortLabel: "APK",
    href: "#download-android",
    description: "Direct APK for Android phones",
  },
  {
    id: "google-play",
    label: "Google Play",
    shortLabel: "Play",
    href: "#download-google-play",
    description: "Install from Google Play",
  },
  {
    id: "ios",
    label: "iOS",
    shortLabel: "App Store",
    href: "#download-ios",
    description: "Download for iPhone & iPad",
  },
  {
    id: "mac",
    label: "Mac",
    shortLabel: "macOS",
    href: "#download-mac",
    description: "Desktop build for Mac",
  },
];
