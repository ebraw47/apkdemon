import Link from "next/link";
import Image from "next/image";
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
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/favicon/favicon.svg"
                alt={`${siteName} mark`}
                width={40}
                height={40}
                className="rounded-lg"
                unoptimized
              />
              <span className="font-display text-xl font-bold text-white">
                {siteName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Your game universe on Android, iOS, and Mac — charts, imports, and
              cloud play in one place.
            </p>
            <p className="mt-3 text-sm text-muted">
              <a
                href={`mailto:${BRAND.email}`}
                className="text-accent-bright hover:text-white"
              >
                {BRAND.email}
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
            © {year} {siteName}. All rights reserved.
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
