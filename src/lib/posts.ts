import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Category, Post } from "@/types/post";
import {
  FALLBACK_CATEGORY_TREE,
  findCatalogCategory,
  categoryPathSegment,
} from "@/lib/categories";
import {
  cleanExcerpt,
  getFeaturedImage,
  getPostCategories,
  stripHtml,
} from "@/lib/post-utils";

export { cleanExcerpt, getFeaturedImage, getPostCategories, stripHtml };

/** Optional pinned post slugs per category. */
export const PINNED_CATEGORY_POSTS: Record<string, string[]> = {};

const CONTENT_DIR = path.join(process.cwd(), "content", "posts");

/** Slugify heading text for in-page TOC anchors. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&amp;/g, "and")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/** Ensure every h2/h3 in post HTML has a stable id for TOC links. */
function injectHeadingIds(html: string): string {
  const used = new Map<string, number>();
  return html.replace(
    /<(h[23])(\s[^>]*)?>([\s\S]*?)<\/\1>/gi,
    (_full, tag: string, attrs = "", inner: string) => {
      if (/\sid\s*=/.test(attrs)) {
        return `<${tag}${attrs}>${inner}</${tag}>`;
      }
      const plain = stripHtml(inner).trim();
      let base = slugifyHeading(plain) || "section";
      const n = used.get(base) ?? 0;
      used.set(base, n + 1);
      const id = n === 0 ? base : `${base}-${n + 1}`;
      return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
    },
  );
}

type PostFrontmatter = {
  title?: string;
  slug?: string;
  date?: string;
  modified?: string;
  excerpt?: string;
  categories?: string[];
  featuredImage?: string;
  featuredImageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
  richSnippet?: string;
  author?: string;
  authorSlug?: string;
  downloadUrl?: string;
  downloadLabel?: string;
  secondaryDownloadUrl?: string;
  secondaryDownloadLabel?: string;
  facebookUrl?: string;
  facebookLabel?: string;
  inviteQrImage?: string;
  inviteQrAlt?: string;
  appVersion?: string;
  appSize?: string;
  appRequires?: string;
  appPlatform?: string;
  ratingValue?: number | string;
  ratingCount?: number | string;
  ogImage?: string;
  ogImageAlt?: string;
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
  heroCoverImage?: string;
  heroCoverImageAlt?: string;
  hideFeaturedOnHome?: boolean;
  hideFeaturedOnHero?: boolean;
  depositSummary?: string;
  withdrawSummary?: string;
  draft?: boolean;
};

function catalogNameForSlug(slug: string): string {
  const match = findCatalogCategory(slug);
  if (match?.entry.name) return match.entry.name;
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function resolveCategories(slugs: string[], counts: Map<string, number>): Category[] {
  return slugs.map((slug) => {
    const match = findCatalogCategory(slug);
    const parent = match?.parent?.slug;
    return {
      id: slug,
      name: catalogNameForSlug(slug),
      slug,
      description: "",
      count: counts.get(slug) ?? 0,
      parent,
    };
  });
}

function parsePostFile(filePath: string, counts: Map<string, number>): Post | null {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const fm = data as PostFrontmatter;

  if (fm.draft) return null;

  const fileSlug = path.basename(filePath, path.extname(filePath));
  const slug = (fm.slug || fileSlug).trim();
  if (!slug) return null;

  const title = (fm.title || slug).trim();
  const date = fm.date ? String(fm.date) : new Date().toISOString().slice(0, 10);
  const modified = fm.modified ? String(fm.modified) : date;
  const excerpt = (fm.excerpt || "").trim();
  const categorySlugs = Array.isArray(fm.categories)
    ? fm.categories.map(String).filter(Boolean)
    : [];

  const html = injectHeadingIds(marked.parse(content, { async: false }) as string);

  return {
    id: slug,
    slug,
    date,
    modified,
    title,
    content: html,
    excerpt,
    categorySlugs,
    categories: resolveCategories(categorySlugs, counts),
    featuredImage: fm.featuredImage
      ? {
          url: fm.featuredImage,
          alt: fm.featuredImageAlt || title,
        }
      : undefined,
    downloadUrl: fm.downloadUrl?.trim() || undefined,
    downloadLabel: fm.downloadLabel?.trim() || undefined,
    secondaryDownloadUrl: fm.secondaryDownloadUrl?.trim() || undefined,
    secondaryDownloadLabel: fm.secondaryDownloadLabel?.trim() || undefined,
    facebookUrl: fm.facebookUrl?.trim() || undefined,
    facebookLabel: fm.facebookLabel?.trim() || undefined,
    inviteQrImage: fm.inviteQrImage?.trim() || undefined,
    inviteQrAlt: fm.inviteQrAlt?.trim() || undefined,
    appVersion: fm.appVersion?.trim() || undefined,
    appSize: fm.appSize?.trim() || undefined,
    appRequires: fm.appRequires?.trim() || undefined,
    appPlatform: fm.appPlatform?.trim() || undefined,
    ratingValue: (() => {
      const n = Number(fm.ratingValue);
      return Number.isFinite(n) ? n : undefined;
    })(),
    ratingCount: (() => {
      const n = Number(fm.ratingCount);
      return Number.isFinite(n) ? n : undefined;
    })(),
    ogImage: fm.ogImage?.trim() || undefined,
    ogImageAlt: fm.ogImageAlt?.trim() || undefined,
    heroTheme:
      fm.heroTheme === "gold" ||
      fm.heroTheme === "amber" ||
      fm.heroTheme === "green" ||
      fm.heroTheme === "lime" ||
      fm.heroTheme === "olive" ||
      fm.heroTheme === "jade" ||
      fm.heroTheme === "blue" ||
      fm.heroTheme === "azure" ||
      fm.heroTheme === "pink" ||
      fm.heroTheme === "magenta" ||
      fm.heroTheme === "orange" ||
      fm.heroTheme === "maroon" ||
      fm.heroTheme === "purple" ||
      fm.heroTheme === "teal" ||
      fm.heroTheme === "brown" ||
      fm.heroTheme === "silver" ||
      fm.heroTheme === "red" ||
      fm.heroTheme === "crimson" ||
      fm.heroTheme === "navy" ||
      fm.heroTheme === "forest"
        ? fm.heroTheme
        : undefined,
    heroCoverImage: fm.heroCoverImage?.trim() || undefined,
    heroCoverImageAlt: fm.heroCoverImageAlt?.trim() || undefined,
    hideFeaturedOnHome: fm.hideFeaturedOnHome === true,
    hideFeaturedOnHero: fm.hideFeaturedOnHero === true,
    depositSummary: fm.depositSummary?.trim() || undefined,
    withdrawSummary: fm.withdrawSummary?.trim() || undefined,
    seo: {
      title: fm.seoTitle,
      description: fm.seoDescription,
      focusKeyword: fm.focusKeyword,
      richSnippet: fm.richSnippet,
    },
    author: fm.author
      ? { name: fm.author, slug: fm.authorSlug }
      : undefined,
  };
}

function listPostFiles(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((name) => name.endsWith(".md") || name.endsWith(".mdx"))
    .map((name) => path.join(CONTENT_DIR, name));
}

function computeCategoryCounts(posts: Post[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const slug of post.categorySlugs) {
      counts.set(slug, (counts.get(slug) ?? 0) + 1);
    }
  }
  return counts;
}

let cachedPosts: Post[] | null = null;

function loadAllPosts(): Post[] {
  if (cachedPosts && process.env.NODE_ENV === "production") {
    return cachedPosts;
  }

  const files = listPostFiles();
  const prelim: Post[] = [];

  for (const file of files) {
    try {
      const post = parsePostFile(file, new Map());
      if (post) prelim.push(post);
    } catch (error) {
      console.error(`[posts] Failed to parse ${file}:`, error);
    }
  }

  const counts = computeCategoryCounts(prelim);
  const posts = prelim
    .map((post) => ({
      ...post,
      categories: resolveCategories(post.categorySlugs, counts),
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (process.env.NODE_ENV === "production") {
    cachedPosts = posts;
  }

  return posts;
}

export async function getPosts(
  params: { per_page?: number; categories?: string } = {}
): Promise<Post[]> {
  let posts = loadAllPosts();

  if (params.categories) {
    const slug = String(params.categories);
    posts = posts.filter((post) => post.categorySlugs.includes(slug));
  }

  const limit = params.per_page ?? 10;
  return posts.slice(0, limit);
}

function scorePost(post: Post, tokens: string[]): number {
  const title = post.title.toLowerCase();
  const excerpt = stripHtml(post.excerpt).toLowerCase();
  const slug = post.slug.toLowerCase();
  const categories = post.categories.map((c) => c.name.toLowerCase()).join(" ");
  const keyword = (post.seo?.focusKeyword || "").toLowerCase();
  const haystack = `${title} ${excerpt} ${slug} ${categories} ${keyword}`;

  let score = 0;
  for (const token of tokens) {
    if (!token) continue;
    if (title.includes(token)) score += 8;
    if (slug.includes(token)) score += 6;
    if (keyword.includes(token)) score += 5;
    if (categories.includes(token)) score += 3;
    if (excerpt.includes(token)) score += 2;
    if (!haystack.includes(token)) return 0;
  }
  return score;
}

/** Search published posts by title, slug, excerpt, categories, and focus keyword. */
export async function searchPosts(
  query: string,
  limit = 24
): Promise<Post[]> {
  const normalized = query.trim().toLowerCase().replace(/\s+/g, " ");
  if (!normalized) return [];

  const tokens = normalized.split(" ").filter(Boolean);
  const ranked = loadAllPosts()
    .map((post) => ({ post, score: scorePost(post, tokens) }))
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || b.post.date.localeCompare(a.post.date));

  return ranked.slice(0, limit).map((row) => row.post);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return loadAllPosts().find((post) => post.slug === slug) ?? null;
}

export async function getAllPostSlugs(): Promise<string[]> {
  return loadAllPosts().map((post) => post.slug);
}

export async function getAllPostsWithMedia(): Promise<Post[]> {
  return loadAllPosts();
}

export async function getCategories(): Promise<Category[]> {
  const posts = loadAllPosts();
  const counts = computeCategoryCounts(posts);
  const categories: Category[] = [];

  for (const group of FALLBACK_CATEGORY_TREE) {
    const childCount = group.children.reduce(
      (sum, child) => sum + (counts.get(child.slug) ?? 0),
      0
    );
    categories.push({
      id: group.slug,
      name: group.name,
      slug: group.slug,
      description: "",
      count: childCount || (counts.get(group.slug) ?? 0),
    });

    for (const child of group.children) {
      categories.push({
        id: child.slug,
        name: child.name,
        slug: child.slug,
        description: "",
        count: counts.get(child.slug) ?? 0,
        parent: group.slug,
      });
    }
  }

  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const categories = await getCategories();
  return (
    categories.find(
      (category) =>
        category.slug === slug ||
        categoryPathSegment(category.slug, category.parent ?? "") === slug
    ) ?? null
  );
}

export async function getPostsByCategory(categorySlug: string): Promise<Post[]> {
  return getPosts({ categories: categorySlug, per_page: 100 });
}

export async function mergePinnedCategoryPosts(
  categorySlug: string,
  posts: Post[]
): Promise<Post[]> {
  const pinnedSlugs = PINNED_CATEGORY_POSTS[categorySlug] ?? [];
  if (pinnedSlugs.length === 0) return posts;

  const seen = new Set(posts.map((post) => post.slug));
  const extras = await Promise.all(
    pinnedSlugs
      .filter((slug) => !seen.has(slug))
      .map((slug) => getPostBySlug(slug))
  );

  return [...extras.filter((post): post is Post => post !== null), ...posts];
}

/** Posts for homepage category rows, keyed by category slug. */
export async function getCategoryRowPosts(
  slugs: string[]
): Promise<Record<string, Post[]>> {
  const empty = Object.fromEntries(slugs.map((slug) => [slug, [] as Post[]]));
  const all = loadAllPosts();
  const grouped: Record<string, Post[]> = { ...empty };

  for (const slug of slugs) {
    grouped[slug] = all.filter((post) => post.categorySlugs.includes(slug));
  }

  for (const slug of slugs) {
    grouped[slug] = await mergePinnedCategoryPosts(slug, grouped[slug] ?? []);
  }

  return grouped;
}
