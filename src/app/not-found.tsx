import Link from "next/link";
import SiteLayout from "@/components/SiteLayout";

export default function NotFound() {
  return (
    <SiteLayout>
      <div className="mx-auto flex max-w-2xl flex-col items-start px-5 py-16 sm:px-6 sm:py-24">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent-bright">
          404
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-lg text-body">
          This URL is gone or never existed. Browse current Android APK guides
          instead of empty category archives.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-background transition hover:bg-accent-bright"
          >
            Home
          </Link>
          <Link
            href="/games/casino"
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-white transition hover:border-accent hover:text-accent-bright"
          >
            Casino guides
          </Link>
          <Link
            href="/blog"
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-white transition hover:border-accent hover:text-accent-bright"
          >
            All guides
          </Link>
        </div>
      </div>
    </SiteLayout>
  );
}
