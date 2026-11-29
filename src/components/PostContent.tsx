import {
  stripLeadingH1,
  stripLeadingParagraphMatchingExcerpt,
} from "@/lib/schema/parse-content";
import AnimatedPostContent from "@/components/AnimatedPostContent";

interface PostContentProps {
  html: string;
  className?: string;
  /** Skip first H1 when title is rendered in the post hero banner */
  skipLeadingH1?: boolean;
  /** Hero excerpt — used to drop a duplicate intro paragraph from the body */
  excerpt?: string;
}

/**
 * Renders post HTML with Framer Motion scroll reveals
 * and working accordion FAQs when present in the markup.
 */
export default function PostContent({
  html,
  className = "",
  skipLeadingH1: shouldSkipH1 = false,
  excerpt,
}: PostContentProps) {
  let content = html;
  if (shouldSkipH1) content = stripLeadingH1(content);
  if (excerpt) content = stripLeadingParagraphMatchingExcerpt(content, excerpt);

  return (
    <AnimatedPostContent
      html={content}
      className={`post-content entry-content ${className}`}
    />
  );
}
