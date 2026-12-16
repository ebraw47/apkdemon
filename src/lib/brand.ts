export const BRAND = {
  name: "APK Demon",
  shortName: "APK Demon",
  domain: "apkdemon.com.pk",
  url: "https://apkdemon.com.pk",
  wwwUrl: "https://www.apkdemon.com.pk",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@apkdemon.com.pk",
  facebookUrl:
    "https://www.facebook.com/share/1cpjaUjvJC/?mibextid=wwXIfr",
  linkedinUrl: "https://www.linkedin.com/in/apkdemon-site-177087456/",
  youtubeUrl: "https://www.youtube.com/channel/UCVAYeXr9s9BZSdqgKIBPciQ",
  twitterUrl: "https://x.com/apkdemon",
  title: "APK Demon | Android APK Guides for Pakistan",
  description:
    "APK Demon publishes clear Android APK install guides for apps and games in Pakistan — steps, wallets, permissions, and risk notes before you sideload.",
  locale: "en-PK",
  language: "English",
  region: "Pakistan",
  userAgent: "APKDemon-NextJS/1.0",
  foundingLocation: "Pakistan",
} as const;

function looksLikeEmail(value: string | undefined): boolean {
  return Boolean(value && value.includes("@"));
}

export function getBrandName(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_NAME?.trim();
  if (!fromEnv || looksLikeEmail(fromEnv)) {
    return BRAND.name;
  }
  return fromEnv;
}

export function getBrandDomain(): string {
  return BRAND.domain;
}

export function getBrandUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? BRAND.url;
}

export function getBrandTitle(): string {
  return process.env.NEXT_PUBLIC_SITE_TITLE ?? BRAND.title;
}

export function getBrandDescription(): string {
  return process.env.NEXT_PUBLIC_SITE_DESCRIPTION ?? BRAND.description;
}
