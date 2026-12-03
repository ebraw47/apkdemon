import Link from "next/link";
import Image from "next/image";
import type { Post } from "@/types/post";
import {
  cleanExcerpt,
  getFeaturedImage,
  getPostCategories,
} from "@/lib/post-utils";

interface PostCardProps {
  post: Post;
  compact?: boolean;
}

export default function PostCard({ post, compact = false }: PostCardProps) {
  const featured = getFeaturedImage(post);
  const categories = getPostCategories(post);
  const title = post.title;
  const excerpt = cleanExcerpt(post.excerpt);

  if (compact) {
    return (
      <article className="panel group rounded-lg transition hover:border-accent hover:shadow-[0_8px_32px_rgba(34,197,94,0.12)]">
        <Link href={`/${post.slug}`} className="flex items-center gap-3 p-2.5">
          {featured ? (
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-surface-raised p-1">
              <Image
                src={featured.url}
                alt={featured.alt}
                fill
                className="object-contain p-1"
                sizes="56px"
                unoptimized={/\.png(?:$|\?)/i.test(featured.url)}
              />
            </div>
          ) : (
            <div className="h-14 w-14 shrink-0 rounded-md bg-surface-raised" />
          )}
          <div className="min-w-0 flex-1">
            <h2 className="line-clamp-2 text-sm font-medium leading-snug text-foreground group-hover:text-accent-bright">
              {title}
            </h2>
            <time dateTime={post.date} className="mt-1 block text-xs text-muted">
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="panel group overflow-hidden rounded-xl transition hover:border-accent hover:shadow-[0_8px_32px_rgba(34,197,94,0.12)]">
      <Link href={`/${post.slug}`} className="block">
        {featured ? (
          <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden bg-surface-raised p-6">
            <div className="relative h-full max-h-[11rem] w-auto max-w-[11rem] aspect-square overflow-hidden rounded-2xl">
              <Image
                src={featured.url}
                alt={featured.alt}
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                sizes="176px"
                unoptimized={/\.png(?:$|\?)/i.test(featured.url)}
              />
            </div>
          </div>
        ) : (
          <div className="aspect-[16/9] bg-surface-raised" />
        )}

        <div className="p-5">
          {categories.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {categories.slice(0, 2).map((cat) => (
                <span
                  key={cat.id}
                  className="rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent-bright"
                >
                  {cat.name}
                </span>
              ))}
            </div>
          )}

          <h2 className="text-lg font-semibold leading-snug text-white group-hover:text-accent-bright">
            {title}
          </h2>

          {excerpt && (
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-body">
              {excerpt}
            </p>
          )}

          <time
            dateTime={post.date}
            className="mt-3 block text-xs text-muted"
          >
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>
      </Link>
    </article>
  );
}
