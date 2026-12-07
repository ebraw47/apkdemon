import Link from "next/link";
import Image from "next/image";
import LandingHeader from "@/components/landing/LandingHeader";
import LandingFooter from "@/components/landing/LandingFooter";
import LandingFaq from "@/components/landing/LandingFaq";
import DownloadButtons from "@/components/landing/DownloadButtons";
import FeatureBand from "@/components/landing/FeatureBand";
import HomeNewsBanner from "@/components/landing/HomeNewsBanner";
import FadeIn from "@/components/motion/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";
import { BRAND } from "@/lib/brand";
import { getPosts, getFeaturedImage } from "@/lib/posts";

export default async function HomePage() {
  const androidGames = await getPosts({ categories: "games", per_page: 12 });

  return (
    <div className="site-page-bg flex min-h-full flex-1 flex-col">
      <LandingHeader />

      <main className="flex-1">
        <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 sm:pt-28 md:min-h-[92vh] md:pt-32">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <Image
              src="/images/landing/hero-controller.webp"
              alt=""
              fill
              priority
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background-top/85 via-background/55 to-background" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,12,10,0.55)_100%)]" />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
            <HomeNewsBanner />
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-16 text-center sm:px-6 sm:pb-20 md:pb-24">
            <div className="mx-auto flex justify-center">
              <Image
                src="/images/brand/apkdemon-logo-hero-fiery.webp"
                alt={BRAND.name}
                width={800}
                height={409}
                priority
                sizes="(max-width: 640px) 280px, (max-width: 1024px) 420px, 520px"
                className="h-auto w-[min(86vw,520px)] object-contain drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
              />
            </div>
            <h1 className="mx-auto mt-5 max-w-4xl font-display text-[2.35rem] font-bold leading-[1.05] tracking-tight text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.55)] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
              Android APK guides for Pakistan
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
              Clear install steps, wallet notes, and risk flags before you
              sideload — Android APK guides in one place.
            </p>

            <div
              className="mx-auto mt-8 grid w-full max-w-lg grid-cols-2 gap-2.5 sm:gap-3"
              id="download"
            >
              <DownloadButtons layout="items" />
              <Link
                href="/games"
                className="group flex h-full min-h-[3.5rem] items-center gap-2.5 rounded-2xl border border-white/20 bg-white/5 px-3 py-3 text-left text-white backdrop-blur-sm transition-colors hover:border-accent/70 hover:bg-white/10 sm:gap-3 sm:px-4 sm:py-3.5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-black/30 text-white sm:h-10 sm:w-10">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M21 6H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h7.5l1.1 1.65a1 1 0 0 0 1.66.03L15.5 18H21a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1ZM8 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm1.5-3a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm3.5 1.5a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm3.25-.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Zm1.75 1.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-white/55 sm:text-[11px]">
                    Browse
                  </span>
                  <span className="block truncate text-xs font-bold text-white sm:text-sm">
                    Games & categories
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </section>

        <FadeIn
          as="section"
          id="android-games"
          className="border-t border-border py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="section-label">Latest guides</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  Android games
                </h2>
                <p className="mt-3 max-w-xl text-body">
                  Fresh APK walkthroughs — what the app shows after install,
                  how deposits look today, and what to check before you tap
                  Download.
                </p>
              </div>
              <Link
                href="/games"
                className="shrink-0 text-sm font-semibold text-accent-bright hover:text-white"
              >
                Browse all games →
              </Link>
            </div>

            {androidGames.length === 0 ? (
              <p className="mt-10 text-muted">No Android games published yet.</p>
            ) : (
              <StaggerContainer className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
                {androidGames.map((post) => {
                  const featured = getFeaturedImage(post);
                  const label =
                    post.title.match(/^(.+?)\s+APK\b/i)?.[1]?.trim() ||
                    post.slug.toUpperCase();
                  return (
                    <StaggerItem key={post.slug}>
                      <Link
                        href={`/${post.slug}`}
                        className="group flex h-full flex-col items-center rounded-2xl border border-border bg-surface/80 p-3 text-center transition hover:border-accent sm:p-4"
                      >
                        <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-surface-raised sm:h-24 sm:w-24">
                          {featured ? (
                            <Image
                              src={featured.url}
                              alt={featured.alt || label}
                              width={96}
                              height={96}
                              className="h-full w-full object-contain p-1.5 transition duration-300 group-hover:scale-[1.04]"
                              sizes="96px"
                              unoptimized={/\.png(?:$|\?)/i.test(featured.url)}
                            />
                          ) : (
                            <span className="text-xs font-bold text-muted">
                              {label.slice(0, 2)}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 line-clamp-2 text-sm font-semibold leading-snug text-white transition group-hover:text-accent-bright">
                          {label}
                        </h3>
                        <span className="mt-1 text-[11px] font-medium text-muted transition group-hover:text-accent-bright">
                          Guide
                        </span>
                      </Link>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            )}
          </div>
        </FadeIn>

        <div id="features">
          <FeatureBand
            eyebrow="What we publish"
            title="Original APK guides — not copy-paste listings"
            description="Each page walks the install path, first-run screens, and the catches that matter in Pakistan: permissions, account walls, and when a wallet tile is under maintenance."
            visual="guides"
          />
          <FeatureBand
            eyebrow="Before you install"
            title="Sideload with a clear checklist"
            description="Unknown-apps prompts, package context, and what to verify before you open a third-party APK. Prefer the download control on the guide — avoid random chat files."
            visual="install"
            reverse
          />
          <FeatureBand
            eyebrow="Payments"
            title="JazzCash, Easypaisa, USDT — when the app shows them"
            description="We only document payment rails that appear in the live app. If EasyPaisa is greyed out and USDT is live, the guide says so."
            visual="wallets"
          />
          <FeatureBand
            id="updates"
            eyebrow="Kept honest"
            title="Pages get refreshed when the flow changes"
            description="APK versions, deposit screens, and promo codes move. When something breaks or a rail returns from maintenance, we update the walkthrough."
            visual="updates"
            reverse
          />
        </div>

        <FadeIn as="section" className="border-t border-border py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="text-center">
              <p className="section-label">Why APK Demon</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Built for readers who sideload carefully
              </h2>
            </div>
            <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Pakistan-first notes",
                  body: "+92 signup, local wallets, and Urdu/English support tips when the app offers them — not generic global blurbs.",
                },
                {
                  title: "Risk flags up front",
                  body: "18+ where required, no earnings promises, and a clear line: we document apps — we do not operate them or hold funds.",
                },
                {
                  title: "Guides you can finish",
                  body: "Install steps, deposit/withdraw screens, FAQ, and a single primary download CTA so you are not hunting links.",
                },
              ].map((item) => (
                <StaggerItem
                  key={item.title}
                  className="rounded-3xl border border-border bg-surface/70 p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {item.body}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeIn>

        <LandingFaq />

        <FadeIn as="section" className="border-t border-border py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-6">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready when you are
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-body">
              Get {BRAND.name} for Android — then open the guides for install
              steps and wallet notes.
            </p>
            <div className="mt-8 flex justify-center">
              <DownloadButtons />
            </div>
            <Link
              href="/contact-us"
              className="mt-8 inline-block text-sm font-semibold text-accent-bright hover:text-white"
            >
              Contact the team →
            </Link>
          </div>
        </FadeIn>
      </main>

      <LandingFooter />
    </div>
  );
}
