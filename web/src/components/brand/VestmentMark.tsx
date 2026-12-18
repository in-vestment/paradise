export interface VestmentMarkProps {
  size?: number;
  tone?: "light" | "dark" | "onBrand";
  variant?: "standalone" | "inline";
  className?: string;
}

const MARK_COLORS = {
  light: {
    ink: "#18283f",
    leaf: "#2769ef",
    vein: "#ffffff",
  },
  dark: {
    ink: "#f8fafc",
    leaf: "#5b93ff",
    vein: "#0e1a2b",
  },
  onBrand: {
    ink: "#ffffff",
    leaf: "#bfdbfe",
    vein: "#2769ef",
  },
} as const;

export function VestmentMark({
  size,
  tone = "light",
  variant = "standalone",
  className,
}: VestmentMarkProps) {
  const colors = MARK_COLORS[tone];
  const isInline = variant === "inline";
  const resolvedSize = isInline ? size : (size ?? 28);

  return (
    <svg
      width={resolvedSize}
      height={resolvedSize}
      viewBox={isInline ? "6.6 2.0 35.9 42.1" : "0 0 48 48"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7.2 18.4L17.0 42.6C17.7 44.3 20.1 44.3 20.8 42.6L22.0 39.8L13.8 18.4C13.2 16.9 11.7 16.0 10.1 16.0H8.8C7.5 16.0 6.7 17.2 7.2 18.4Z"
        fill={colors.ink}
      />
      <path
        d="M18.8 40.8C19.6 22.8 28.2 8.2 42.2 2.2C42.0 17.8 34.4 31.8 20.5 41.6L18.8 40.8Z"
        fill={colors.leaf}
      />
      <path
        d="M21.4 37.6C27.6 25.8 33.4 16.4 38.6 8.4"
        stroke={colors.vein}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeOpacity="0.76"
      />
    </svg>
  );
}
