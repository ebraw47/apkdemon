import type { Metadata } from "next";
import type { Post } from "@/types/post";
import {
  BRAND,
  getBrandDescription,
  getBrandDomain,
  getBrandName,
  getBrandTitle,
  getBrandUrl,
} from "@/lib/brand";
import {
  cleanExcerpt,
  getFeaturedImage,
} from "@/lib/post-utils";

const SITE_URL = getBrandUrl();
const SITE_NAME = getBrandName();
const SITE_TITLE = getBrandTitle();
const SITE_DESCRIPTION = getBrandDescription();

export const siteIcons: Metadata["icons"] = {
  icon: [
    { url: "/favicon.ico", sizes: "any" },
    { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    {
      url: "/favicon/web-app-manifest-192x192.png",
      sizes: "192x192",
      type: "image/png",
    },
  ],
  apple: "/favicon/apple-touch-icon.png",
  shortcut: "/favicon.ico",
};

export const siteManifest = "/favicon/site.webmanifest";

export function buildPostMetadata(post: Post, path: string): Metadata {
  const title = post.seo?.title || post.title || SITE_NAME;
  const description =
    post.seo?.description ||
    cleanExcerpt(post.excerpt) ||
    undefined;

  const featured = getFeaturedImage(post);
  const ogImageUrl = post.ogImage || featured?.url;
  const ogImageAlt = post.ogImageAlt || featured?.alt || title;
  const canonical = `${SITE_URL.replace(/\/$/, "")}${path}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: BRAND.locale.replace("-", "_"),
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      ...(ogImageUrl && {
        images: [{ url: ogImageUrl, alt: ogImageAlt }],
      }),
    },
    twitter: {
      card: ogImageUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(ogImageUrl && { images: [ogImageUrl] }),
    },
  };
}

export function buildSiteMetadata(
  title: string,
  description: string,
  path = "/"
): Metadata {
  const canonical = `${SITE_URL.replace(/\/$/, "")}${path}`;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical },
    icons: siteIcons,
    manifest: siteManifest,
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: BRAND.locale.replace("-", "_"),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function getSiteName(): string {
  return SITE_NAME;
}

export function getSiteDomain(): string {
  return getBrandDomain();
}

export function getSiteTitle(): string {
  return SITE_TITLE;
}

export function getSiteDescription(): string {
  return SITE_DESCRIPTION;
}

export function getSiteUrl(): string {
  return SITE_URL;
}
