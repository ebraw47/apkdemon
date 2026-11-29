interface ChatRobotProps {
  waving?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: "h-9 w-9",
  md: "h-14 w-14",
  lg: "h-[4.25rem] w-[4.25rem]",
} as const;

/** Modern mint robot mascot — optional waving arm. */
export default function ChatRobot({
  waving = false,
  size = "md",
  className = "",
}: ChatRobotProps) {
  return (
    <span
      className={`chat-robot relative inline-flex ${SIZES[size]} ${className}`}
      data-waving={waving ? "true" : "false"}
      aria-hidden
    >
      <svg viewBox="0 0 80 80" className="h-full w-full drop-shadow-lg" fill="none">
        <defs>
          <linearGradient id="robot-body" x1="20" y1="18" x2="60" y2="72" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6ee7b7" />
            <stop offset="0.55" stopColor="#34d399" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="robot-face" x1="28" y1="30" x2="52" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0a1411" />
            <stop offset="1" stopColor="#13241f" />
          </linearGradient>
          <filter id="robot-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* antenna */}
        <line x1="40" y1="10" x2="40" y2="18" stroke="#a7f3d0" strokeWidth="2.2" strokeLinecap="round" />
        <circle className="chat-robot-antenna" cx="40" cy="8" r="3.2" fill="#6ee7b7" filter="url(#robot-glow)" />

        {/* left arm (static) */}
        <g>
          <rect x="12" y="40" width="10" height="18" rx="5" fill="url(#robot-body)" />
          <circle cx="17" cy="60" r="4.5" fill="#a7f3d0" />
        </g>

        {/* right arm (waves) */}
        <g className="chat-robot-arm">
          <rect x="58" y="34" width="10" height="18" rx="5" fill="url(#robot-body)" />
          <circle cx="63" cy="54" r="4.5" fill="#a7f3d0" />
        </g>

        {/* body */}
        <rect x="22" y="22" width="36" height="40" rx="12" fill="url(#robot-body)" filter="url(#robot-glow)" />
        <rect x="28" y="30" width="24" height="16" rx="8" fill="url(#robot-face)" />

        {/* eyes */}
        <circle className="chat-robot-eye" cx="35" cy="38" r="2.6" fill="#6ee7b7" />
        <circle className="chat-robot-eye" cx="45" cy="38" r="2.6" fill="#6ee7b7" />

        {/* smile */}
        <path d="M34 48c2.2 2.4 9.8 2.4 12 0" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" />

        {/* chest light */}
        <circle cx="40" cy="55" r="3" fill="#ecfdf5" opacity="0.9" />
        <circle className="chat-robot-pulse" cx="40" cy="55" r="3" fill="#6ee7b7" opacity="0.55" />
      </svg>
    </span>
  );
}
