import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import SearchBar from "@/components/SearchBar";
import AnimatedPostGrid from "@/components/AnimatedPostGrid";
import FadeIn from "@/components/motion/FadeIn";
import { buildSiteMetadata } from "@/lib/seo";
import { searchPosts } from "@/lib/posts";

export const revalidate = 60;

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({
  searchParams,
}: PageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = (q || "").trim();
  const base = !query
    ? buildSiteMetadata(
        "Search",
        "Search APK Demon guides for Android apps and games.",
        "/search"
      )
    : buildSiteMetadata(
        `Search: ${query}`,
        `Results for “${query}” on APK Demon.`,
        `/search?q=${encodeURIComponent(query)}`
      );
  // Search is a utility UI — keep it out of the index (empty/zero-result soft 404s).
  return {
    ...base,
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = (q || "").trim();
  const results = query ? await searchPosts(query, 36) : [];

  return (
    <SiteLayout>
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6 sm:py-12">
        <FadeIn>
          <h1 className="text-3xl font-bold tracking-tight text-white">Search</h1>
          <p className="mt-2 text-body">
            Find Android app and game guides by name or keyword.
          </p>
          <div className="mt-6">
            <SearchBar variant="page" initialQuery={query} autoFocus={!query} />
          </div>
        </FadeIn>

        <div className="mt-10">
          {!query ? (
            <p className="text-muted">Type a game or app name to start.</p>
          ) : results.length === 0 ? (
            <p className="text-muted">
              No guides matched “{query}”. Try another spelling or a shorter
              keyword.
            </p>
          ) : (
            <>
              <p className="mb-6 text-sm text-muted">
                {results.length} result{results.length === 1 ? "" : "s"} for “
                {query}”
              </p>
              <AnimatedPostGrid
                posts={results}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              />
            </>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
