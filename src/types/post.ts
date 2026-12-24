export interface PostSeo {
  title?: string;
  description?: string;
  focusKeyword?: string;
  richSnippet?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  count: number;
  parent?: string;
}

export interface FeaturedImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Post {
  id: string;
  slug: string;
  date: string;
  modified: string;
  title: string;
  content: string;
  excerpt: string;
  categorySlugs: string[];
  categories: Category[];
  featuredImage?: FeaturedImage;
  /** Official APK / store / site download URL */
  downloadUrl?: string;
  downloadLabel?: string;
  /** Optional second CTA (e.g. Mac shortcut zip) */
  secondaryDownloadUrl?: string;
  secondaryDownloadLabel?: string;
  /** Optional social / community link for this game guide */
  facebookUrl?: string;
  facebookLabel?: string;
  /** Invitation / referral QR image path under /public */
  inviteQrImage?: string;
  inviteQrAlt?: string;
  /** Optional store-style app facts shown in the post hero */
  appVersion?: string;
  appSize?: string;
  appRequires?: string;
  /** Optional explicit review score for hero + schema (1–5) */
  ratingValue?: number;
  /** Optional explicit review count for hero + schema */
  ratingCount?: number;
  /** Optional wide social share image (prefer ~1200×630) */
  ogImage?: string;
  ogImageAlt?: string;
  appPlatform?: string;
  /** Hero color theme — gold, amber, green, lime, olive, jade, blue, azure, pink, magenta, orange, maroon, purple, teal, brown, silver, red, crimson, navy, forest */
  heroTheme?:
    | "default"
    | "gold"
    | "amber"
    | "green"
    | "lime"
    | "olive"
    | "jade"
    | "blue"
    | "azure"
    | "pink"
    | "magenta"
    | "orange"
    | "maroon"
    | "purple"
    | "teal"
    | "brown"
    | "silver"
    | "red"
    | "crimson"
    | "navy"
    | "forest";
  /** Full-bleed hero background image */
  heroCoverImage?: string;
  heroCoverImageAlt?: string;
  /** Hide featured logo on homepage / listing cards (still shows on post hero) */
  hideFeaturedOnHome?: boolean;
  /** Hide featured logo on post hero (still shows on homepage / cards) */
  hideFeaturedOnHero?: boolean;
  /** Optional chatbot overrides (auto-extracted from content if omitted) */
  depositSummary?: string;
  withdrawSummary?: string;
  seo?: PostSeo;
  author?: {
    name: string;
    slug?: string;
  };
}
