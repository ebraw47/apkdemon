import { getSiteUrl } from "@/lib/seo";

export const revalidate = 86400;

function robotsBody(siteUrl: string): string {
  return `# APK Demon robots.txt
# AI / training preferences are expressed via bot-specific Disallow rules below.
# (Content-Signal is intentionally omitted — it is not a standard robots.txt
# directive and fails validators / Lighthouse.)

User-agent: *
Allow: /
Disallow: /api/
Disallow: /_next/
Disallow: /search
Disallow: /search?

User-agent: Amazonbot
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: Bytespider
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: CloudflareBrowserRenderingCrawler
Disallow: /

User-agent: GPTBot
Disallow: /

User-agent: meta-externalagent
Disallow: /

Sitemap: ${siteUrl}/sitemap-index.xml
`;
}

export function GET() {
  const siteUrl = getSiteUrl().replace(/\/$/, "");

  return new Response(robotsBody(siteUrl), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
