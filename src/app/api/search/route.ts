import { NextResponse } from "next/server";
import { cleanExcerpt, getFeaturedImage, searchPosts } from "@/lib/posts";

export const revalidate = 60;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim();
  const limitRaw = Number(searchParams.get("limit") || "8");
  const limit = Number.isFinite(limitRaw)
    ? Math.min(Math.max(limitRaw, 1), 24)
    : 8;

  if (q.length < 1) {
    return NextResponse.json({ results: [] });
  }

  try {
    const posts = await searchPosts(q, limit);
    const results = posts.map((post) => {
      const featured = getFeaturedImage(post);
      return {
        slug: post.slug,
        title: post.title,
        excerpt: cleanExcerpt(post.excerpt).slice(0, 120),
        image: featured
          ? { url: featured.url, alt: featured.alt }
          : null,
      };
    });
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}
