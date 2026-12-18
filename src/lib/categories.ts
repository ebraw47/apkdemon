import type { Category } from "@/types/post";

export type CategoryLink = {
  name: string;
  slug: string;
  href: string;
  count?: number;
  id?: string;
};

export type CategoryGroup = {
  name: string;
  slug: string;
  href: string;
  children: CategoryLink[];
};

/** Site is casino-only: no Apps catalog, no non-casino game genres. */
const HIDDEN_CHILDREN: Record<string, Set<string>> = {
  games: new Set(["music-games", "music"]),
};

function isHiddenChild(parentSlug: string, childSlug: string): boolean {
  const hidden = HIDDEN_CHILDREN[parentSlug];
  if (!hidden) return false;
  return hidden.has(childSlug) || hidden.has(categoryPathSegment(childSlug, parentSlug));
}

const GAME_CHILDREN: Array<{ name: string; slug: string }> = [
  { name: "Casino", slug: "casino-games" },
];

/** Public URL segment. Games that share a name with apps use a -games slug. */
export function categoryPathSegment(wpSlug: string, parentSlug: string): string {
  if (parentSlug === "games" && wpSlug.endsWith("-games")) {
    return wpSlug.slice(0, -6);
  }
  return wpSlug;
}

export function categoryHref(parentSlug: string, childWpSlug?: string): string {
  if (!childWpSlug) return `/${parentSlug}`;
  return `/${parentSlug}/${categoryPathSegment(childWpSlug, parentSlug)}`;
}

function toLink(
  name: string,
  slug: string,
  parentSlug: string,
  count?: number,
  id?: string
): CategoryLink {
  return {
    name,
    slug,
    href: categoryHref(parentSlug, slug),
    count,
    id,
  };
}

export const FALLBACK_CATEGORY_TREE: CategoryGroup[] = [
  {
    name: "Games",
    slug: "games",
    // Point hub nav at the live archive (thin /games redirects there too).
    href: categoryHref("games", "casino-games"),
    children: GAME_CHILDREN.map((item) => toLink(item.name, item.slug, "games")),
  },
];

function flattenCatalog(): CategoryLink[] {
  return FALLBACK_CATEGORY_TREE.flatMap((group) => [
    { name: group.name, slug: group.slug, href: group.href },
    ...group.children,
  ]);
}

export function findCatalogCategory(slug: string): {
  entry: CategoryLink;
  parent?: CategoryGroup;
  group?: CategoryGroup;
} | null {
  for (const group of FALLBACK_CATEGORY_TREE) {
    if (group.slug === slug) {
      return { entry: group, group };
    }
    const child = group.children.find(
      (item) =>
        item.slug === slug ||
        categoryPathSegment(item.slug, group.slug) === slug
    );
    if (child) {
      return { entry: child, parent: group };
    }
  }
  return null;
}

export function findCatalogChild(
  parentSlug: string,
  pathSlug: string
): CategoryLink | null {
  const group = FALLBACK_CATEGORY_TREE.find((item) => item.slug === parentSlug);
  if (!group) return null;
  return (
    group.children.find(
      (item) =>
        item.slug === pathSlug ||
        categoryPathSegment(item.slug, parentSlug) === pathSlug
    ) ?? null
  );
}

export function getChildPathSlugs(parentSlug: string): string[] {
  const group = FALLBACK_CATEGORY_TREE.find((item) => item.slug === parentSlug);
  if (!group) return [];
  return group.children.map((item) => categoryPathSegment(item.slug, parentSlug));
}

export function getAllCategoryHrefs(
  tree: CategoryGroup[] = FALLBACK_CATEGORY_TREE
): string[] {
  return tree.flatMap((group) => [group.href, ...group.children.map((child) => child.href)]);
}

function applyCounts(
  tree: CategoryGroup[],
  categories: Category[]
): CategoryGroup[] {
  const bySlug = new Map(categories.map((category) => [category.slug, category]));

  return tree.map((group) => {
    const children = group.children
      .filter((child) => !isHiddenChild(group.slug, child.slug))
      .map((child) => {
        const live = bySlug.get(child.slug);
        return toLink(
          child.name,
          child.slug,
          group.slug,
          live?.count ?? child.count,
          live?.id ?? child.id
        );
      });

    return {
      ...group,
      children,
    };
  });
}

export async function getCategoryTree(): Promise<CategoryGroup[]> {
  try {
    const { getCategories } = await import("@/lib/posts");
    const categories = await getCategories();
    return applyCounts(FALLBACK_CATEGORY_TREE, categories);
  } catch (error) {
    console.error("[categories] Local tree failed:", error);
    return FALLBACK_CATEGORY_TREE;
  }
}

export function getAllCategorySlugs(tree: CategoryGroup[] = FALLBACK_CATEGORY_TREE): string[] {
  return tree.flatMap((group) => [group.slug, ...group.children.map((child) => child.slug)]);
}

export function catalogHasSlug(slug: string): boolean {
  return flattenCatalog().some((item) => item.slug === slug);
}

export function resolvePostCatalogTrail(
  categories: Array<{ slug: string; name?: string }>
): { parent?: CategoryGroup; child?: CategoryLink } {
  let parent: CategoryGroup | undefined;
  let child: CategoryLink | undefined;

  for (const category of categories) {
    const match =
      findCatalogCategory(category.slug) ||
      (category.name
        ? findCatalogCategory(category.name.toLowerCase())
        : null);
    if (!match) continue;
    if (match.parent) {
      return { parent: match.parent, child: match.entry };
    }
    if (match.group) {
      parent = match.group;
    }
  }

  return { parent, child };
}

export function buildPostCatalogCrumbs(
  categories: Array<{ slug: string; name?: string }>,
  postSlug: string
): Array<{ label: string; href?: string }> {
  const { parent, child } = resolvePostCatalogTrail(categories);
  const crumbs: Array<{ label: string; href?: string }> = [];
  if (parent) crumbs.push({ label: parent.name, href: parent.href });
  if (child) crumbs.push({ label: child.name, href: child.href });
  crumbs.push({ label: postSlug, href: `/${postSlug}` });
  return crumbs;
}
