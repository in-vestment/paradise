import { useId } from "react";

export interface VestmentMarkProps {
  size?: number;
  tone?: "light" | "dark" | "onBrand";
  variant?: "standalone" | "inline";
  className?: string;
}

const MARK_COLORS = {
  light: {
    ink: "#18283f",
    leafStart: "#00855a",
    leafEnd: "#00a672",
    vein: "#a4f3d3",
    veinOpacity: 0.92,
  },
  dark: {
    ink: "#f8fafc",
    leafStart: "#00855a",
    leafEnd: "#00a672",
    vein: "#a4f3d3",
    veinOpacity: 0.92,
  },
  onBrand: {
    ink: "#ffffff",
    leafStart: "#6ee7b7",
    leafEnd: "#a7f3d0",
    vein: "#065f46",
    veinOpacity: 0.72,
  },
} as const;

export function VestmentMark({
  size,
  tone = "light",
  variant = "standalone",
  className,
}: VestmentMarkProps) {
  const gradId = useId();
  const colors = MARK_COLORS[tone];
  const isInline = variant === "inline";
  const resolvedSize = isInline ? size : (size ?? 28);

  return (
    <svg
      width={resolvedSize}
      height={resolvedSize}
      viewBox={isInline ? "5.0 3.8 38.1 40.4" : "0 0 48 48"}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="19.5"
          y1="44.0"
          x2="42.9"
          y2="4.0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={colors.leafStart} />
          <stop offset="100%" stopColor={colors.leafEnd} />
        </linearGradient>
      </defs>
      <path
        d="M5.1 15.74H10.97L18.7 37.4L20.15 44.0H15.38L5.1 15.74Z"
        fill={colors.ink}
      />
      <path
        d="M20.15 44.0C18.2 37.8 17.9 31.2 19.8 24.5C21.2 19.2 23.0 15.2 26.8 11.3C31.4 7.3 37.2 4.6 42.9 4.0C38.8 8.8 37.4 15.6 35.2 24.4C33.0 28.2 28.4 33.2 22.0 35.6C20.8 37.6 20.5 40.8 20.15 44.0Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M20.15 43.9C20.4 36.2 21.8 29.0 24.6 22.6C27.2 17.0 30.6 13.0 34.2 10.6C31.0 13.8 28.2 18.2 26.1 23.6C23.4 30.2 21.8 36.8 20.65 43.9Z"
        fill={colors.vein}
        fillOpacity={colors.veinOpacity}
      />
    </svg>
  );
}
