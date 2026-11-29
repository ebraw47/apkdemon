import Image from "next/image";
import { getSiteName } from "@/lib/seo";

const LOGO = {
  src: "/images/brand/apkdemon-logo.webp",
  width: 640,
  height: 279,
} as const;

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
};

export default function BrandLogo({
  className = "h-9 w-auto sm:h-10",
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src={LOGO.src}
      alt={getSiteName()}
      width={LOGO.width}
      height={LOGO.height}
      className={className}
      priority={priority}
      sizes="(max-width: 640px) 160px, 220px"
    />
  );
}
