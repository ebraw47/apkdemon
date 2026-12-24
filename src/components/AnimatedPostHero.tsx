"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { defaultTransition, fadeInUp, staggerContainer } from "@/lib/motion";

interface FeaturedImage {
  url: string;
  alt: string;
}

export type AppFacts = {
  version?: string;
  size?: string;
  requires?: string;
  platform?: string;
};

export type HeroTheme =
  | "default"
  | "gold"
  | "amber"
  | "green"
  | "lime"
  | "olive"
  | "jade"
  | "blue"
  | "azure"
  | "pink"
  | "magenta"
  | "orange"
  | "maroon"
  | "purple"
  | "teal"
  | "brown"
  | "silver"
  | "red"
  | "crimson"
  | "navy"
  | "forest";

interface AnimatedPostHeroProps {
  title: string;
  excerpt?: string;
  featured: FeaturedImage | null;
  coverImage?: string;
  coverImageAlt?: string;
  downloadUrl?: string;
  downloadLabel?: string;
  secondaryDownloadUrl?: string;
  secondaryDownloadLabel?: string;
  appFacts?: AppFacts;
  ratingValue?: number;
  ratingCount?: number;
  theme?: HeroTheme;
}

const staggerPassThrough = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.04,
    },
  },
};

function HeroStars({
  value,
  accent = "default",
}: {
  value: number;
  accent?:
    | "default"
    | "gold"
    | "amber"
    | "green"
    | "lime"
    | "olive"
    | "jade"
    | "blue"
    | "azure"
    | "pink"
    | "magenta"
    | "orange"
    | "maroon"
    | "purple"
    | "teal"
    | "brown"
    | "silver"
    | "red"
    | "crimson"
    | "navy"
    | "forest";
}) {
  const filled =
    accent === "gold"
      ? "#ffea31"
      : accent === "amber"
        ? "#e0a828"
        : accent === "green"
          ? "#00c853"
          : accent === "lime"
            ? "#90d850"
            : accent === "olive"
              ? "#9cbb04"
              : accent === "jade"
                ? "#fadf37"
                : accent === "blue"
              ? "#2f9bff"
              : accent === "azure"
                ? "#2a8cbc"
                  : accent === "pink"
                  ? "#e85a9b"
                  : accent === "magenta"
                    ? "#e907f1"
                  : accent === "orange"
                    ? "#ff9a4a"
                    : accent === "maroon"
                      ? "#e8b84a"
                      : accent === "purple"
                        ? "#f0d898"
                        : accent === "teal"
                          ? "#7aa3b5"
                          : accent === "brown"
                            ? "#f8a800"
                            : accent === "silver"
                              ? "#e8e8e8"
                                : accent === "red"
                                ? "#ff4d52"
                                : accent === "crimson"
                                  ? "#ffe181"
                                : accent === "navy"
                                  ? "#ff7a1a"
                                  : accent === "forest"
                                    ? "#fbd981"
                                    : "#fbbc04";
  const empty =
    accent === "gold"
      ? "#4a4030"
      : accent === "amber"
        ? "#2a2210"
        : accent === "green"
          ? "#1a3324"
          : accent === "lime"
            ? "#1a2410"
            : accent === "olive"
              ? "#d5d8c8"
              : accent === "jade"
                ? "#1a3d2c"
                : accent === "blue"
                ? "#1a2a40"
              : accent === "azure"
                ? "#1a2a38"
                : accent === "pink"
                  ? "#2a1820"
                  : accent === "magenta"
                    ? "#2a102c"
                  : accent === "orange"
                    ? "#2a2418"
                    : accent === "maroon"
                      ? "#2a1218"
                      : accent === "purple"
                        ? "#2a2448"
                        : accent === "teal"
                          ? "#1a3038"
                          : accent === "brown"
                            ? "#2a1810"
                            : accent === "silver"
                              ? "#2a2a2e"
                                : accent === "red"
                                ? "#2a1012"
                                : accent === "crimson"
                                  ? "#3a120e"
                                : accent === "navy"
                                  ? "#1a2438"
                                  : accent === "forest"
                                    ? "#1a3328"
                                    : "#5f6368";
  const key = accent === "default" ? "d" : accent[0];

  return (
    <span className="flex items-center gap-0.5" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        const gradId = `hero-star-${key}-${i}-${Math.round(value * 10)}`;
        return (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className="h-4 w-4 sm:h-[1.125rem] sm:w-[1.125rem]"
          >
            <defs>
              <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
                <stop offset={`${fill * 100}%`} stopColor={filled} />
                <stop offset={`${fill * 100}%`} stopColor={empty} />
              </linearGradient>
            </defs>
            <path
              fill={`url(#${gradId})`}
              d="M10 1.5l2.35 4.76 5.25.76-3.8 3.7.9 5.24L10 13.77l-4.7 2.47.9-5.24-3.8-3.7 5.25-.76L10 1.5z"
            />
          </svg>
        );
      })}
    </span>
  );
}

export default function AnimatedPostHero({
  title,
  excerpt,
  featured,
  coverImage,
  coverImageAlt = "",
  downloadUrl,
  downloadLabel = "Download APK",
  secondaryDownloadUrl,
  secondaryDownloadLabel = "Download",
  appFacts,
  ratingValue,
  ratingCount,
  theme = "default",
}: AnimatedPostHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const isGold = theme === "gold";
  const isAmber = theme === "amber";
  const isGreen = theme === "green";
  const isLime = theme === "lime";
  const isOlive = theme === "olive";
  const isJade = theme === "jade";
  const isBlue = theme === "blue";
  const isAzure = theme === "azure";
  const isPink = theme === "pink";
  const isMagenta = theme === "magenta";
  const isOrange = theme === "orange";
  const isMaroon = theme === "maroon";
  const isPurple = theme === "purple";
  const isTeal = theme === "teal";
  const isBrown = theme === "brown";
  const isSilver = theme === "silver";
  const isRed = theme === "red";
  const isCrimson = theme === "crimson";
  const isNavy = theme === "navy";
  const isForest = theme === "forest";
  const hasCover = Boolean(coverImage);
  /** App icon stays visible even with a full-bleed cover (brand mark in hero). */
  const showFeatured = Boolean(featured);
  const featuredUnoptimized = Boolean(
    featured?.url && /\.png(?:$|\?)/i.test(featured.url),
  );

  function linkProps(url: string) {
    const external = /^https?:\/\//i.test(url);
    const asFile =
      !external && /\.(zip|apk|dmg|pkg|webloc|exe|msi)(?:$|\?)/i.test(url);
    const fileName = asFile
      ? url.split("/").pop()?.split("?")[0] || undefined
      : undefined;
    return {
      href: url,
      ...(external
        ? { target: "_blank" as const, rel: "noopener noreferrer sponsored" }
        : asFile
          ? { download: fileName }
          : {}),
    };
  }

  const factItems = [
    appFacts?.version ? { label: "Version", value: appFacts.version } : null,
    appFacts?.size ? { label: "Size", value: appFacts.size } : null,
    appFacts?.requires ? { label: "Requires", value: appFacts.requires } : null,
    appFacts?.platform ? { label: "Platform", value: appFacts.platform } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  const ratingRow =
    typeof ratingValue === "number" && typeof ratingCount === "number" ? (
      <div className="mt-3 flex flex-col gap-2">
        <div
          className="post-hero-rating-meta flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted"
          aria-label={`Rated ${ratingValue.toFixed(1)} out of 5 from ${ratingCount.toLocaleString("en-US")} reviews`}
        >
          <span className="post-hero-rating-score font-semibold text-white">
            {ratingValue.toFixed(1)}
          </span>
          <HeroStars
            value={ratingValue}
            accent={
              isGold
                ? "gold"
                : isAmber
                  ? "amber"
                  : isGreen
                    ? "green"
                    : isLime
                      ? "lime"
                      : isOlive
                        ? "olive"
                        : isJade
                          ? "jade"
                          : isBlue
                          ? "blue"
                        : isAzure
                          ? "azure"
                          : isPink
                            ? "pink"
                            : isMagenta
                              ? "magenta"
                            : isOrange
                              ? "orange"
                              : isMaroon
                                ? "maroon"
                                : isPurple
                                  ? "purple"
                                  : isTeal
                                    ? "teal"
                                    : isBrown
                                      ? "brown"
                                      : isSilver
                                        ? "silver"
                                        : isRed
                                          ? "red"
                                          : isCrimson
                                            ? "crimson"
                                          : isNavy
                                            ? "navy"
                                            : isForest
                                              ? "forest"
                                              : "default"
            }
          />
          <span className="text-xs sm:text-sm">
            ({ratingCount.toLocaleString("en-US")} reviews)
          </span>
        </div>
        <p className="post-hero-age inline-flex w-fit items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-200">
          <span
            className="post-hero-age-badge flex h-5 min-w-5 items-center justify-center rounded bg-amber-400 px-1 text-[10px] font-black text-black"
            aria-hidden
          >
            18+
          </span>
          Adults only · under 18 not allowed
        </p>
      </div>
    ) : null;

  const appFactsRow =
    factItems.length > 0 ? (
      <dl className="mt-4 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4">
        {factItems.map((item) => (
          <div
            key={item.label}
            className="post-hero-fact rounded-xl border border-accent/25 bg-accent/10 px-3 py-2.5 backdrop-blur-sm"
          >
            <dt className="post-hero-fact-label text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-bright">
              {item.label}
            </dt>
            <dd className="post-hero-fact-value mt-1 text-sm font-semibold text-white">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    ) : null;

  const downloadIcon = (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 3a1 1 0 0 1 1 1v9.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L11 13.59V4a1 1 0 0 1 1-1ZM5 18a1 1 0 0 1 1 1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1Z" />
    </svg>
  );

  const downloadCta =
    downloadUrl || secondaryDownloadUrl ? (
      <div className="mt-4 flex w-full max-w-xl flex-col gap-2.5 sm:flex-row sm:flex-wrap">
        {downloadUrl ? (
          <a
            {...linkProps(downloadUrl)}
            className="btn-download-classy inline-flex w-full items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide sm:w-auto"
          >
            {downloadIcon}
            {downloadLabel}
          </a>
        ) : null}
        {secondaryDownloadUrl ? (
          <a
            {...linkProps(secondaryDownloadUrl)}
            className="btn-download-secondary inline-flex w-full items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold tracking-wide sm:w-auto"
          >
            {downloadIcon}
            {secondaryDownloadLabel}
          </a>
        ) : null}
      </div>
    ) : null;

  const headerClass = [
    "panel mb-6 rounded-2xl p-4 sm:mb-8 sm:p-6",
    isGold ? "post-hero-theme-gold" : "",
    isAmber ? "post-hero-theme-amber" : "",
    isGreen ? "post-hero-theme-green" : "",
    isLime ? "post-hero-theme-lime" : "",
    isOlive ? "post-hero-theme-olive" : "",
    isJade ? "post-hero-theme-jade" : "",
    isBlue ? "post-hero-theme-blue" : "",
    isAzure ? "post-hero-theme-azure" : "",
    isPink ? "post-hero-theme-pink" : "",
    isMagenta ? "post-hero-theme-magenta" : "",
    isOrange ? "post-hero-theme-orange" : "",
    isMaroon ? "post-hero-theme-maroon" : "",
    isPurple ? "post-hero-theme-purple" : "",
    isTeal ? "post-hero-theme-teal" : "",
    isBrown ? "post-hero-theme-brown" : "",
    isSilver ? "post-hero-theme-silver" : "",
    isRed ? "post-hero-theme-red" : "",
    isCrimson ? "post-hero-theme-crimson" : "",
    isNavy ? "post-hero-theme-navy" : "",
    isForest ? "post-hero-theme-forest" : "",
    hasCover ? "post-hero-has-cover" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const cover = hasCover ? (
    <>
      <div className="post-hero-cover" aria-hidden>
        <Image
          src={coverImage!}
          alt={coverImageAlt}
          fill
          priority
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover object-right"
        />
      </div>
      <div className="post-hero-cover-shade" aria-hidden />
    </>
  ) : null;

  const textBlock = (
    <div className={`min-w-0 ${hasCover ? "max-w-xl" : "flex-1"}`}>
      <h1 className="post-hero-title text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl">
        {title}
      </h1>
      {excerpt && (
        <p className="post-hero-excerpt mt-3 text-sm leading-relaxed text-body sm:text-base">
          {excerpt}
        </p>
      )}
      {ratingRow}
      {downloadCta}
      {appFactsRow}
    </div>
  );

  if (prefersReducedMotion) {
    return (
      <header className={headerClass}>
        {cover}
        <div className="post-hero-inner flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
          {textBlock}
          {showFeatured && featured ? (
            <figure className="post-hero-logo mx-auto aspect-square h-44 w-44 shrink-0 sm:mx-0 sm:h-56 sm:w-56">
              <Image
                src={featured.url}
                alt={featured.alt}
                width={240}
                height={240}
                className="h-full w-full object-contain"
                priority
                unoptimized={featuredUnoptimized}
              />
            </figure>
          ) : null}
        </div>
      </header>
    );
  }

  return (
    <motion.header
      className={headerClass}
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      {cover}
      <motion.div
        className="post-hero-inner flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-5"
        variants={staggerPassThrough}
      >
        <motion.div
          className={`min-w-0 ${hasCover ? "max-w-xl" : "flex-1"}`}
          variants={staggerPassThrough}
        >
          <motion.h1
            className="post-hero-title text-xl font-bold leading-tight text-white sm:text-2xl md:text-3xl"
            variants={fadeInUp}
            transition={defaultTransition}
          >
            {title}
          </motion.h1>

          {excerpt && (
            <motion.p
              className="post-hero-excerpt mt-3 text-sm leading-relaxed text-body sm:text-base"
              variants={fadeInUp}
              transition={defaultTransition}
            >
              {excerpt}
            </motion.p>
          )}

          {ratingRow ? (
            <motion.div variants={fadeInUp} transition={defaultTransition}>
              {ratingRow}
            </motion.div>
          ) : null}

          {downloadCta ? (
            <motion.div variants={fadeInUp} transition={defaultTransition}>
              {downloadCta}
            </motion.div>
          ) : null}

          {appFactsRow ? (
            <motion.div variants={fadeInUp} transition={defaultTransition}>
              {appFactsRow}
            </motion.div>
          ) : null}
        </motion.div>

        {showFeatured && featured ? (
          <motion.figure
            className="post-hero-logo mx-auto aspect-square h-44 w-44 shrink-0 sm:mx-0 sm:h-56 sm:w-56"
            variants={fadeInUp}
            transition={defaultTransition}
          >
            <motion.div
              className="h-full w-full"
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={featured.url}
                alt={featured.alt}
                width={240}
                height={240}
                className="h-full w-full object-contain"
                priority
                unoptimized={featuredUnoptimized}
              />
            </motion.div>
          </motion.figure>
        ) : null}
      </motion.div>
    </motion.header>
  );
}
