import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/SiteLayout";
import Breadcrumbs from "@/components/Breadcrumbs";
import PostContent from "@/components/PostContent";
import AnimatedPostHero from "@/components/AnimatedPostHero";
import PostDownloadButton from "@/components/PostDownloadButton";
import JsonLd from "@/components/JsonLd";
import FadeIn from "@/components/motion/FadeIn";
import { buildPostCatalogCrumbs } from "@/lib/categories";
import { buildPostMetadata, getSiteName } from "@/lib/seo";
import { buildPostSchemaGraph } from "@/lib/schema/builders";
import { getPostAppFacts, getPostRating } from "@/lib/rating";
import FloatingFacebook from "@/components/FloatingFacebook";
import {
  getAllPostSlugs,
  getFeaturedImage,
  getPostBySlug,
  getPostCategories,
  cleanExcerpt,
} from "@/lib/posts";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const slugs = await getAllPostSlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = await getPostBySlug(slug);
    if (!post) return {};
    return buildPostMetadata(post, `/${slug}`);
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;

  let post: Awaited<ReturnType<typeof getPostBySlug>> = null;

  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  if (!post) notFound();

  const featured = post.hideFeaturedOnHero ? null : getFeaturedImage(post);
  const categories = getPostCategories(post);
  const postTitle = post.title;
  const excerpt = cleanExcerpt(post.excerpt);
  const rating = getPostRating(post);
  const appFacts = getPostAppFacts(post);

  const breadcrumbs = [
    { label: getSiteName(), href: "/" },
    ...buildPostCatalogCrumbs(categories, slug),
  ];

  const schemaGraph = buildPostSchemaGraph(post, slug, categories, breadcrumbs);

  const pageTheme =
    post.heroTheme === "pink"
      ? "post-page-theme-pink"
      : post.heroTheme === "blue"
        ? "post-page-theme-blue"
        : post.heroTheme === "azure"
          ? "post-page-theme-azure"
          : post.heroTheme === "green"
          ? "post-page-theme-green"
          : post.heroTheme === "lime"
            ? "post-page-theme-lime"
            : post.heroTheme === "olive"
              ? "post-page-theme-olive"
              : post.heroTheme === "jade"
                ? "post-page-theme-jade"
                : post.heroTheme === "teal"
              ? "post-page-theme-teal"
              : post.heroTheme === "brown"
                ? "post-page-theme-brown"
                : post.heroTheme === "gold"
                  ? "post-page-theme-gold"
                  : post.heroTheme === "amber"
                    ? "post-page-theme-amber"
                    : post.heroTheme === "orange"
                    ? "post-page-theme-orange"
                    : post.heroTheme === "maroon"
                      ? "post-page-theme-maroon"
                      : post.heroTheme === "purple"
                        ? "post-page-theme-purple"
                        : post.heroTheme === "silver"
                          ? "post-page-theme-silver"
                          : post.heroTheme === "red"
                            ? "post-page-theme-red"
                            : post.heroTheme === "navy"
                              ? "post-page-theme-navy"
                              : post.heroTheme === "forest"
                                ? "post-page-theme-forest"
                                : post.heroTheme === "magenta"
                                  ? "post-page-theme-magenta"
                                  : post.heroTheme === "crimson"
                                    ? "post-page-theme-crimson"
                                    : "";

  return (
    <SiteLayout>
      <JsonLd data={schemaGraph} />
      <article
        className={`mx-auto max-w-4xl px-5 py-8 sm:px-6 sm:py-10 ${pageTheme}`.trim()}
      >
        <FadeIn>
          <Breadcrumbs items={breadcrumbs} />
        </FadeIn>

        <AnimatedPostHero
          title={postTitle}
          excerpt={excerpt || undefined}
          featured={featured}
          coverImage={post.heroCoverImage}
          coverImageAlt={post.heroCoverImageAlt}
          downloadUrl={post.downloadUrl}
          downloadLabel={post.downloadLabel || "Download APK"}
          secondaryDownloadUrl={post.secondaryDownloadUrl}
          secondaryDownloadLabel={
            post.secondaryDownloadLabel || "Download"
          }
          appFacts={appFacts}
          ratingValue={rating.value}
          ratingCount={rating.count}
          theme={
            post.heroTheme === "gold" ||
            post.heroTheme === "amber" ||
            post.heroTheme === "green" ||
            post.heroTheme === "lime" ||
            post.heroTheme === "olive" ||
            post.heroTheme === "jade" ||
            post.heroTheme === "blue" ||
            post.heroTheme === "azure" ||
            post.heroTheme === "pink" ||
            post.heroTheme === "magenta" ||
            post.heroTheme === "orange" ||
            post.heroTheme === "maroon" ||
            post.heroTheme === "purple" ||
            post.heroTheme === "teal" ||
            post.heroTheme === "brown" ||
            post.heroTheme === "silver" ||
            post.heroTheme === "red" ||
            post.heroTheme === "crimson" ||
            post.heroTheme === "navy" ||
            post.heroTheme === "forest"
              ? post.heroTheme
              : "default"
          }
        />

        {post.inviteQrImage ? (
          <FadeIn delay={0.08} className="mb-8">
            <PostDownloadButton
              inviteQrImage={post.inviteQrImage}
              inviteQrAlt={post.inviteQrAlt}
            />
          </FadeIn>
        ) : null}

        <FadeIn delay={0.12}>
          <PostContent
            html={post.content}
            skipLeadingH1
            excerpt={excerpt || undefined}
          />
        </FadeIn>

        {post.facebookUrl ? (
          <>
            <FadeIn delay={0.18} className="mt-10">
              <div className="rounded-2xl border border-border-strong bg-surface px-5 py-5 text-center sm:px-6">
                <p className="text-sm text-body">
                  Follow updates and community posts for this game.
                </p>
                <a
                  href={post.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2.5 rounded-xl border border-border-strong bg-surface-raised px-6 py-3 text-sm font-semibold text-white transition hover:border-[#1877F2] hover:text-white"
                >
                  <svg
                    className="h-5 w-5 shrink-0"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path
                      fill="#1877F2"
                      d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                    />
                  </svg>
                  {post.facebookLabel || "Facebook"}
                </a>
              </div>
            </FadeIn>
            <FloatingFacebook
              href={post.facebookUrl}
              label={post.facebookLabel || "Facebook"}
            />
          </>
        ) : null}
      </article>
    </SiteLayout>
  );
}
