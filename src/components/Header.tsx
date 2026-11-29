import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import CategoryMenu from "@/components/CategoryMenu";
import MobileNav from "@/components/MobileNav";
import SearchBar from "@/components/SearchBar";
import type { CategoryGroup } from "@/lib/categories";
import { getSiteName } from "@/lib/seo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
  { href: "/contact-us", label: "Contact" },
];

interface HeaderProps {
  categories?: CategoryGroup[];
}

export default function Header({ categories = [] }: HeaderProps) {
  return (
    <header className="site-header-bg sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:h-[4.5rem] sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center"
          aria-label={getSiteName()}
        >
          <BrandLogo
            priority
            className="h-10 w-auto max-w-[min(58vw,240px)] object-contain object-left sm:h-12 sm:max-w-[280px]"
          />
        </Link>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3 lg:gap-4">
          <SearchBar className="hidden min-[420px]:block" variant="header" />

          <nav className="hidden items-center gap-4 text-sm font-medium text-body lg:flex lg:gap-6">
            {navLinks.slice(0, 1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-accent-bright"
              >
                {link.label}
              </Link>
            ))}
            <CategoryMenu groups={categories} />
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-accent-bright"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <MobileNav categories={categories} />
        </div>
      </div>
    </header>
  );
}
