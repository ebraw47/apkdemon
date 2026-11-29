import FadeIn from "@/components/motion/FadeIn";

interface FeatureBandProps {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  visual: "platforms" | "import" | "cloud" | "charts";
  reverse?: boolean;
}

const visualStyles: Record<FeatureBandProps["visual"], string> = {
  platforms:
    "from-cyan-500/30 via-emerald-400/10 to-transparent",
  import: "from-amber-400/25 via-orange-500/10 to-transparent",
  cloud: "from-sky-400/25 via-teal-400/10 to-transparent",
  charts: "from-lime-400/30 via-emerald-500/10 to-transparent",
};

const visualLabels: Record<FeatureBandProps["visual"], string> = {
  platforms: "Steam · EPIC",
  import: "PC · Retro",
  cloud: "Cloud Play",
  charts: "Top Charts",
};

export default function FeatureBand({
  id,
  eyebrow,
  title,
  description,
  visual,
  reverse = false,
}: FeatureBandProps) {
  return (
    <FadeIn
      as="section"
      id={id}
      className="border-t border-border/70 py-16 sm:py-20 md:py-24"
    >
      <div
        className={`mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          <p className="section-label">{eyebrow}</p>
          <h2 className="mt-3 max-w-lg font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
            {title}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-body sm:text-lg">
            {description}
          </p>
        </div>

        <div
          className={`relative overflow-hidden rounded-[2rem] border border-white/10 bg-surface min-h-[16rem] sm:min-h-[20rem]`}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${visualStyles[visual]}`}
          />
          <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:22px_22px]" />
          <div className="relative flex h-full min-h-[16rem] flex-col items-center justify-center gap-4 p-8 sm:min-h-[20rem]">
            <div className="rounded-full border border-white/20 bg-black/35 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
              {visualLabels[visual]}
            </div>
            <div className="h-28 w-28 rounded-[1.75rem] border border-white/20 bg-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur sm:h-36 sm:w-36" />
            <p className="max-w-[14rem] text-center text-sm text-white/70">
              Visual stage — swap in product art when assets are ready.
            </p>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
