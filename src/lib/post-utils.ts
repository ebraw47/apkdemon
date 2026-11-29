import type { Category, FeaturedImage, Post } from "@/types/post";

/** Decode common HTML entities (e.g. &amp; → &, &#8230; → …). */
export function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, n: string) =>
      String.fromCharCode(Number(n))
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) =>
      String.fromCharCode(parseInt(h, 16))
    )
    .replace(/&hellip;/g, "…")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

/** Strip HTML tags and decode entities. */
export function stripHtml(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, "")).trim();
}

/**
 * Clean excerpts: decode entities and drop a truncated trailing sentence
 * (e.g. "… attractions of CX777 is…").
 */
export function cleanExcerpt(html: string): string {
  let text = stripHtml(html).replace(/\s+/g, " ").trim();
  if (!text) return "";

  const hadEllipsis = /…$/.test(text) || /\.\.\.$/.test(text);
  if (hadEllipsis) {
    text = text.replace(/…$/, "").replace(/\.\.\.$/, "").trim();
    const sentences = text.split(/(?<=[.!?])\s+/);
    if (sentences.length > 1 && !/[.!?]$/.test(sentences[sentences.length - 1]!)) {
      sentences.pop();
      text = sentences.join(" ");
    }
  }

  return text.trim();
}

export function getFeaturedImage(post: Post): FeaturedImage | null {
  if (!post.featuredImage?.url) return null;
  return {
    url: post.featuredImage.url,
    alt: post.featuredImage.alt || post.title,
    width: post.featuredImage.width,
    height: post.featuredImage.height,
  };
}

export function getPostCategories(post: Post): Category[] {
  return post.categories;
}
