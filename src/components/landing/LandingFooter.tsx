import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import FacebookIcon from "@/components/FacebookIcon";
import { BRAND } from "@/lib/brand";
import { getSiteName } from "@/lib/seo";
import DownloadButtons from "@/components/landing/DownloadButtons";

const legal = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/dmca", label: "DMCA" },
  { href: "/responsible-gaming", label: "Responsible Gaming" },
];

export default function LandingFooter() {
  const year = new Date().getFullYear();
  const siteName = getSiteName();

  return (
    <footer className="border-t border-border bg-background-bottom">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label={siteName}
            >
              <BrandLogo className="h-12 w-auto max-w-[240px] object-contain object-left" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Editorial Android APK guides for Pakistan — install paths,
              permissions, and risk flags on {BRAND.domain}.
            </p>
            <p className="mt-3 text-sm text-muted">
              <a
                href={`mailto:${BRAND.email}`}
                className="text-accent-bright hover:text-white"
              >
                {BRAND.email}
              </a>
            </p>
            <p className="mt-3">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="APK Demon on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-accent-bright transition hover:border-accent hover:bg-white/5 hover:text-white"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Get the app
            </p>
            <DownloadButtons layout="compact" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {year} {siteName}. All rights reserved. · Sideload at your own
            risk · Not affiliated with app developers
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-accent-bright">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
