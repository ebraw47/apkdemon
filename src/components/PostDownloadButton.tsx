import Image from "next/image";
import type { AppFacts } from "@/components/AnimatedPostHero";

interface PostDownloadButtonProps {
  inviteQrImage?: string;
  inviteQrAlt?: string;
  appFacts?: AppFacts;
  className?: string;
}

export default function PostDownloadButton({
  inviteQrImage,
  inviteQrAlt = "Invitation QR code",
  appFacts,
  className = "",
}: PostDownloadButtonProps) {
  const factItems = [
    appFacts?.version ? { label: "Version", value: appFacts.version } : null,
    appFacts?.size ? { label: "Size", value: appFacts.size } : null,
    appFacts?.requires ? { label: "Requires", value: appFacts.requires } : null,
    appFacts?.platform ? { label: "Platform", value: appFacts.platform } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  const hasFacts = factItems.length > 0;
  const hasQr = Boolean(inviteQrImage);

  if (!hasFacts && !hasQr) return null;

  return (
    <div
      className={`rounded-2xl border border-accent/40 bg-gradient-to-br from-accent/15 via-surface to-surface px-5 py-5 sm:px-6 ${className}`}
    >
      <div
        className={
          hasQr
            ? "flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
            : ""
        }
      >
        <div className={hasQr ? "min-w-0 flex-1" : ""}>
          {hasFacts ? (
            <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {factItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-accent/25 bg-accent/10 px-3 py-2.5"
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-bright">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-white">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        {inviteQrImage ? (
          <figure className="mx-auto shrink-0 text-center sm:mx-0">
            <div className="mx-auto overflow-hidden rounded-lg bg-white p-2 shadow-sm ring-1 ring-white/10">
              <Image
                src={inviteQrImage}
                alt={inviteQrAlt}
                width={120}
                height={120}
                className="h-[120px] w-[120px] object-contain"
              />
            </div>
            <figcaption className="mt-2 text-xs font-medium text-muted">
              Scan QR
            </figcaption>
          </figure>
        ) : null}
      </div>
    </div>
  );
}
