import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import SearchBar from "@/components/SearchBar";
import { getSiteName } from "@/lib/seo";

const links = [
  { href: "/games", label: "Games" },
  { href: "/apps", label: "Apps" },
  { href: "/blog", label: "Guides" },
  { href: "#faq", label: "FAQ" },
];

export default function LandingHeader() {
  const siteName = getSiteName();

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-4 px-5 sm:h-20 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center"
          aria-label={siteName}
        >
          <BrandLogo className="h-11 w-auto max-w-[min(58vw,260px)] object-contain object-left sm:h-14 sm:max-w-[320px]" />
        </Link>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3">
          <SearchBar className="hidden min-[480px]:block" variant="landing" />

          <nav className="hidden items-center gap-6 text-sm font-medium text-white/70 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/search"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-accent hover:text-white min-[480px]:hidden"
            aria-label="Search"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
          </Link>

          <Link
            href="#download"
            className="rounded-full bg-white px-4 py-2 text-xs font-bold text-ink transition hover:bg-accent-bright sm:text-sm"
          >
            Download
          </Link>
        </div>
      </div>
    </header>
  );
}
