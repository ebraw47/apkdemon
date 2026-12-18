import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryArchive, {
  generateCategoryArchiveMetadata,
} from "@/components/CategoryArchive";
import {
  categoryPathSegment,
  findCatalogChild,
  getCategoryTree,
  getChildPathSlugs,
} from "@/lib/categories";

export const revalidate = 60;
/** Unknown genres (puzzle, action, …) → framework 404, not a soft page. */
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const catalog = getChildPathSlugs("games");
  try {
    const tree = await getCategoryTree();
    const live = tree
      .find((group) => group.slug === "games")
      ?.children.map((child) => categoryPathSegment(child.slug, "games")) ?? [];
    return [...new Set([...catalog, ...live])].map((slug) => ({ slug }));
  } catch {
    return catalog.map((slug) => ({ slug }));
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!findCatalogChild("games", slug)) {
    return { robots: { index: false, follow: false } };
  }
  return generateCategoryArchiveMetadata({ parentSlug: "games", childPath: slug });
}

export default async function GamesCategoryPage({ params }: PageProps) {
  const { slug } = await params;
  // Dead genres (puzzle, action, …) must 404 — not soft-redirect to casino.
  if (!findCatalogChild("games", slug)) notFound();
  return <CategoryArchive parentSlug="games" childPath={slug} />;
}
