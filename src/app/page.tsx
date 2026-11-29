import Link from "next/link";
import Image from "next/image";
import LandingHeader from "@/components/landing/LandingHeader";
import LandingFooter from "@/components/landing/LandingFooter";
import LandingFaq from "@/components/landing/LandingFaq";
import DownloadButtons from "@/components/landing/DownloadButtons";
import FeatureBand from "@/components/landing/FeatureBand";
import FadeIn from "@/components/motion/FadeIn";
import { StaggerContainer, StaggerItem } from "@/components/motion/Stagger";
import { BRAND } from "@/lib/brand";
import { getPosts, getFeaturedImage, cleanExcerpt } from "@/lib/posts";

export default async function HomePage() {
  const androidGames = await getPosts({ categories: "games", per_page: 12 });

  return (
    <div className="site-page-bg flex min-h-full flex-1 flex-col">
      <LandingHeader />

      <main className="flex-1">
        {/* Hero — full-bleed controller visual + brand / CTA */}
        <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-24 sm:pt-28 md:min-h-[92vh] md:pt-32">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <Image
              src="/images/landing/hero-controller.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background-top/85 via-background/55 to-background" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,12,10,0.55)_100%)]" />
          </div>

          <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-16 text-center sm:px-6 sm:pb-20 md:pb-24">
            <FadeIn>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-accent-bright sm:text-base">
                {BRAND.name}
              </p>
              <h1 className="mx-auto mt-5 max-w-4xl font-display text-[2.35rem] font-bold leading-[1.05] tracking-tight text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.55)] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
                Play AAA games across devices
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
                Your library on phone and Mac — Android, iOS, and desktop in one
                hub.
              </p>
            </FadeIn>

            <FadeIn delay={0.12} className="mt-10 flex justify-center" id="download">
              <DownloadButtons />
            </FadeIn>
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
                <p className="section-label">Android</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                  Android games
                </h2>
                <p className="mt-3 max-w-xl text-body">
                  Editorial APK guides for Android — install steps, wallets, and
                  what to check before you sideload.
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
              <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {androidGames.map((post) => {
                  const featured = getFeaturedImage(post);
                  const excerpt = cleanExcerpt(post.excerpt);
                  return (
                    <StaggerItem key={post.slug}>
                      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface/80 transition hover:border-accent">
                        <Link
                          href={`/${post.slug}`}
                          className="relative flex aspect-[16/10] items-center justify-center bg-surface-raised p-6"
                        >
                          {featured ? (
                            <div className="relative h-full max-h-[11rem] w-auto max-w-[11rem] aspect-square overflow-hidden rounded-2xl">
                              <Image
                                src={featured.url}
                                alt={featured.alt}
                                fill
                                className="object-cover transition duration-300 group-hover:scale-[1.02]"
                                sizes="176px"
                              />
                            </div>
                          ) : null}
                        </Link>
                        <div className="flex flex-1 flex-col p-5">
                          <Link href={`/${post.slug}`}>
                            <h3 className="font-display text-lg font-semibold text-white transition group-hover:text-accent-bright">
                              {post.title}
                            </h3>
                          </Link>
                          {excerpt ? (
                            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-body">
                              {excerpt}
                            </p>
                          ) : null}
                          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                            <Link
                              href={`/${post.slug}`}
                              className="text-sm font-semibold text-accent-bright transition hover:text-white"
                            >
                              Open guide →
                            </Link>
                            {post.downloadUrl ? (
                              <Link
                                href={`/${post.slug}`}
                                aria-label={post.downloadLabel || "Download APK"}
                                title={post.downloadLabel || "Download APK"}
                                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink shadow-[0_8px_20px_rgba(52,211,153,0.35)] transition hover:scale-105 hover:bg-accent-bright"
                              >
                                <svg
                                  className="h-4 w-4"
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                  aria-hidden
                                >
                                  <path d="M12 3a1 1 0 0 1 1 1v9.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L11 13.59V4a1 1 0 0 1 1-1ZM5 18a1 1 0 0 1 1 1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1Z" />
                                </svg>
                              </Link>
                            ) : null}
                          </div>
                        </div>
                      </article>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            )}
          </div>
        </FadeIn>

        <div id="features">
          <FeatureBand
            eyebrow="Libraries"
            title="Steam & EPIC, fully connected"
            description="One home for top-tier catalogs. Sync titles you already own and keep everything easy to find."
            visual="platforms"
          />
          <FeatureBand
            eyebrow="Import"
            title="PC games & retro, one-tap import"
            description="Bring blockbusters and classics with you. Carry the games you love without rebuilding a library from scratch."
            visual="import"
            reverse
          />
          <FeatureBand
            eyebrow="Cloud"
            title="No heavy download — play from the cloud"
            description="Skip long installs and storage anxiety. Tap in and stream when you want instant play."
            visual="cloud"
          />
          <FeatureBand
            id="charts"
            eyebrow="Discover"
            title="Fresh charts, hot games on demand"
            description="See what’s trending at a glance. Find the next title fast and end the “what should I play?” loop."
            visual="charts"
            reverse
          />
        </div>

        <FadeIn as="section" className="border-t border-border py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="text-center">
              <p className="section-label">Why players stay</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Built for every screen you carry
              </h2>
            </div>
            <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Cross-device",
                  body: "Move between Android, iOS, and Mac without learning a new home screen each time.",
                },
                {
                  title: "Clear downloads",
                  body: "Android APK, Google Play, iOS, and Mac — four obvious doors, no scavenger hunt.",
                },
                {
                  title: "Guides when you need them",
                  body: "Editorial install notes stay one tap away in Guides for sideload and first-run help.",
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
              Download {BRAND.name} for the device in your hand — then open
              charts, imports, or cloud play.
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
