import FacebookIcon from "@/components/FacebookIcon";
import LinkedInIcon from "@/components/LinkedInIcon";
import { BRAND } from "@/lib/brand";

const linkClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-accent-bright transition hover:border-accent hover:bg-white/5 hover:text-white";

type SocialLinksProps = {
  className?: string;
  /** Slightly softer border for nested site footer panels */
  mutedBorder?: boolean;
};

/**
 * Footer social row. Add new platforms in BRAND + icons here when ready.
 */
export default function SocialLinks({
  className = "mt-3 flex flex-wrap gap-2",
  mutedBorder = false,
}: SocialLinksProps) {
  const btnClass = mutedBorder
    ? linkClass.replace("border-border", "border-border/80")
    : linkClass;

  return (
    <div className={className}>
      <a
        href={BRAND.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="APK Demon on Facebook"
        className={btnClass}
      >
        <FacebookIcon className="h-5 w-5" />
      </a>
      <a
        href={BRAND.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="APK Demon on LinkedIn"
        className={btnClass}
      >
        <LinkedInIcon className="h-5 w-5" />
      </a>
    </div>
  );
}
