import Link from "next/link";
import type { CategoryGroup, CategoryLink } from "@/lib/categories";
import type { Post } from "@/types/post";
import PostCard from "@/components/PostCard";

interface CategoryDirectoryProps {
  groups: CategoryGroup[];
  postsBySlug?: Record<string, Post[]>;
}

function CategoryRow({
  title,
  href,
  posts,
}: {
  title: string;
  href: string;
  posts: Post[];
}) {
  if (posts.length === 0) return null;

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <Link
          href={href}
          className="text-base font-semibold text-white transition hover:text-accent-bright"
        >
          {title}
        </Link>
        <Link
          href={href}
          className="shrink-0 text-xs font-medium text-accent-bright hover:text-white"
        >
          View all →
        </Link>
      </div>

      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:thin]">
        {posts.map((post) => (
          <div
            key={post.id}
            className="w-[min(16.5rem,70%)] shrink-0 snap-start sm:w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-2.25rem)/4)]"
          >
            <PostCard post={post} compact />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CategoryDirectory({
  groups,
  postsBySlug = {},
}: CategoryDirectoryProps) {
  const hasAnyPosts = Object.values(postsBySlug).some((posts) => posts.length > 0);

  if (!hasAnyPosts) {
    return (
      <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center">
        <p className="text-lg font-semibold text-white">No guides yet</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-body">
          New APK guides will appear here as they are published. Browse Apps
          and Games categories anytime from the menu.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/apps" className="btn-secondary rounded-xl px-5 py-2.5 text-sm">
            Browse apps
          </Link>
          <Link href="/games" className="btn-secondary rounded-xl px-5 py-2.5 text-sm">
            Browse games
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {groups.map((group) => {
        const childrenWithPosts = group.children.filter(
          (child: CategoryLink) => (postsBySlug[child.slug] ?? []).length > 0
        );
        if (childrenWithPosts.length === 0) return null;

        return (
          <section key={group.slug}>
            <Link
              href={group.href}
              className="section-label inline-block border-b-2 border-accent pb-1"
            >
              {group.name}
            </Link>

            <div className="mt-6 space-y-8">
              {childrenWithPosts.map((child: CategoryLink) => (
                <CategoryRow
                  key={child.slug}
                  title={child.name}
                  href={child.href}
                  posts={postsBySlug[child.slug] ?? []}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
