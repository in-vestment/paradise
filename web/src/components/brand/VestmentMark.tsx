export interface VestmentMarkProps {
  size?: number;
  tone?: "light" | "dark" | "onBrand";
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
  size = 28,
  tone = "light",
  className,
}: VestmentMarkProps) {
  const colors = MARK_COLORS[tone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10.5 11.5L21.6 38.2C22.4 40.1 25.1 40.1 25.9 38.2L27.2 35.1L17.9 11.5C17.2 9.8 15.5 8.8 13.7 8.8H12.2C10.8 8.8 9.9 10.2 10.5 11.5Z"
        fill={colors.ink}
      />
      <path
        d="M23.8 36.2C24.2 21.5 31.2 11.2 41.2 8.8C41.8 18.9 36.3 29.2 25.4 37.1L23.8 36.2Z"
        fill={colors.leaf}
      />
      <path
        d="M26.2 33.4C29.4 26.2 33.4 20.4 37.8 15.6"
        stroke={colors.vein}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
    </svg>
  );
}
