interface MonogramProps {
  size?: number;
  className?: string;
  showFrame?: boolean;
}

/**
 * Original geometric SBH personal monogram.
 * Built from shared structural verticals, chamfered corners, and a single datum accent.
 */
export function Monogram({ size = 36, className = '', showFrame = true }: MonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {showFrame && (
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="9"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
      )}
      {/* S */}
      <path
        d="M20.5 19H12V31H20.5V45H11"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* B */}
      <path
        d="M27 19V45M27 19H35.5C37.985 19 39.5 20.5 39.5 24.2C39.5 27.9 37.985 29.8 35.5 29.8H27M27 31.2H36.2C38.8 31.2 40.5 33.1 40.5 38C40.5 42.9 38.8 45 36.2 45H27"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* H */}
      <path
        d="M46 19V45M54 19V45M46 31.5H54"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="square"
      />
      {/* Burnt orange precision datum */}
      <rect x="48.5" y="13" width="4" height="4" fill="var(--accent)" />
    </svg>
  );
}
