"use client";

interface GraalLogoProps {
  className?: string;
  iconSize?: number;
  showTagline?: boolean;
}

export default function GraalLogo({
  className = "",
  iconSize = 40,
  showTagline = true,
}: GraalLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Wine glass icon matching GRAAL brand */}
        <rect x="8" y="4" width="24" height="2.5" rx="1" fill="currentColor" />
        <rect x="9" y="9" width="22" height="2.5" rx="1" fill="currentColor" />
        <rect x="11" y="14" width="18" height="2.5" rx="1" fill="currentColor" />
        <path
          d="M12 17 Q10 26 20 32 Q30 26 28 17Z"
          fill="currentColor"
          opacity="0.15"
        />
        <line x1="20" y1="32" x2="20" y2="42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="12" y1="42" x2="28" y2="42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <div>
        <div
          className="font-serif font-bold tracking-[0.15em] leading-none"
          style={{ fontSize: iconSize * 0.6 }}
        >
          GRAAL
        </div>
        {showTagline && (
          <div
            className="tracking-[0.2em] opacity-70"
            style={{ fontSize: iconSize * 0.22 }}
          >
            club and restaurant
          </div>
        )}
      </div>
    </div>
  );
}
