import {
  buildImageSitemapEntries,
  renderImageUrlset,
} from "@/lib/sitemap";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/** Image sitemap → /image-sitemap.xml */
export async function GET() {
  const entries = await buildImageSitemapEntries();
  const body = renderImageUrlset(entries);

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      // Always serve a fresh sitemap (avoid stale lastmod).
      "Cache-Control": "no-store, must-revalidate",
    },
  });
}
