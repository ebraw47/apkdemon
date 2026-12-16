import FacebookIcon from "@/components/FacebookIcon";
import LinkedInIcon from "@/components/LinkedInIcon";
import XIcon from "@/components/XIcon";
import YouTubeIcon from "@/components/YouTubeIcon";
import { BRAND } from "@/lib/brand";

const shellClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border transition hover:bg-white/5";

type SocialLinksProps = {
  className?: string;
  /** Slightly softer border for nested site footer panels */
  mutedBorder?: boolean;
};

/**
 * Footer social row. Icons use official brand colors (not site accent).
 */
export default function SocialLinks({
  className = "mt-3 flex flex-wrap gap-2",
  mutedBorder = false,
}: SocialLinksProps) {
  const shell = mutedBorder
    ? shellClass.replace("border-border", "border-border/80")
    : shellClass;

  return (
    <div className={className}>
      <a
        href={BRAND.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="APK Demon on Facebook"
        className={`${shell} text-[#1877F2] hover:border-[#1877F2]/50 hover:text-[#1877F2]`}
      >
        <FacebookIcon className="h-5 w-5" />
      </a>
      <a
        href={BRAND.youtubeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="APK Demon on YouTube"
        className={`${shell} text-[#FF0000] hover:border-[#FF0000]/50 hover:text-[#FF0000]`}
      >
        <YouTubeIcon className="h-5 w-5" />
      </a>
      <a
        href={BRAND.twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="APK Demon on X (Twitter)"
        className={`${shell} text-[#E7E9EA] hover:border-white/40 hover:text-white`}
      >
        <XIcon className="h-5 w-5" />
      </a>
      <a
        href={BRAND.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="APK Demon on LinkedIn"
        className={`${shell} text-[#0A66C2] hover:border-[#0A66C2]/50 hover:text-[#0A66C2]`}
      >
        <LinkedInIcon className="h-5 w-5" />
      </a>
    </div>
  );
}
