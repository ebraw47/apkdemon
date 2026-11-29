import { BRAND } from "@/lib/brand";
import { getAllPostsWithMedia, stripHtml } from "@/lib/posts";

export type ChatGame = {
  slug: string;
  name: string;
  title: string;
  excerpt: string;
  href: string;
  downloadLabel?: string;
  version?: string;
  size?: string;
  platform?: string;
  depositNote: string;
  withdrawNote: string;
  /** Tokens used to match chat questions (slug + name parts). */
  matchKeys: string[];
};

function shortName(title: string, slug: string): string {
  const beforeDash = title.split(/[—–|-]/)[0]?.trim();
  if (beforeDash && beforeDash.length <= 28) return beforeDash.replace(/\s+APK.*$/i, "").trim();
  return slug.replace(/-/g, " ").toUpperCase();
}

function matchKeysFor(slug: string, name: string): string[] {
  const keys = new Set<string>();
  keys.add(slug.toLowerCase());
  keys.add(slug.replace(/-/g, "").toLowerCase());
  keys.add(name.toLowerCase());
  for (const part of name.toLowerCase().split(/\s+/)) {
    if (part.length >= 2) keys.add(part);
  }
  return [...keys];
}

function sentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 40 && s.length < 320);
}

function findTopicNote(
  plain: string,
  keywords: RegExp[],
  fallback: string
): string {
  const hits = sentences(plain).filter((s) => keywords.some((re) => re.test(s)));
  if (hits.length === 0) return fallback;
  // Prefer sentences that mention maintenance / USDT / JazzCash / EasyPaisa
  const ranked = [...hits].sort((a, b) => {
    const score = (s: string) =>
      (/\busdt|crypto|trc20\b/i.test(s) ? 3 : 0) +
      (/\bmaintenance|jazz\s*cash|easypaisa|withdraw|deposit\b/i.test(s) ? 2 : 0);
    return score(b) - score(a);
  });
  return ranked[0] || fallback;
}

function isGamePost(categorySlugs: string[], downloadUrl?: string): boolean {
  if (downloadUrl) return true;
  return categorySlugs.some(
    (s) =>
      s === "games" ||
      s === "casino-games" ||
      s.endsWith("-games") ||
      ["action", "arcade", "card", "casino", "sports-games"].includes(s)
  );
}

/**
 * Builds chatbot game cards from every published post.
 * New markdown posts under content/posts are picked up automatically.
 */
export async function getChatbotCatalog(): Promise<ChatGame[]> {
  const posts = await getAllPostsWithMedia();

  return posts
    .filter((post) => isGamePost(post.categorySlugs, post.downloadUrl))
    .map((post) => {
      const name = shortName(post.title, post.slug);
      const plain = stripHtml(post.content);
      const excerpt = stripHtml(post.excerpt) || post.title;

      const depositFallback = `Open the ${name} guide, then use Deposit inside the official app. Follow the methods shown on screen (USDT / QR / local wallets). Details: /${post.slug}`;
      const withdrawFallback = `Withdrawals are handled inside ${name}, not by ${BRAND.name}. Open Withdraw in the app, pick a live method, and confirm. See /${post.slug} for current notes.`;

      return {
        slug: post.slug,
        name,
        title: post.title,
        excerpt: excerpt.slice(0, 180),
        href: `/${post.slug}`,
        downloadLabel: post.downloadLabel,
        version: post.appVersion,
        size: post.appSize,
        platform: post.appPlatform,
        depositNote:
          post.depositSummary?.trim() ||
          findTopicNote(
            plain,
            [/\bdeposit\b/i, /\btop\s*up\b/i, /\busdt\b/i, /\brecharge\b/i],
            depositFallback
          ),
        withdrawNote:
          post.withdrawSummary?.trim() ||
          findTopicNote(
            plain,
            [/\bwithdraw/i, /\bcash\s*out\b/i, /\bpayout\b/i],
            withdrawFallback
          ),
        matchKeys: matchKeysFor(post.slug, name),
      } satisfies ChatGame;
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
