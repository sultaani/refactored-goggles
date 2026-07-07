"use client";

import React from "react";
import { DataGridPattern } from "@/components/patterns";

/**
 * PatternButton
 *
 * A styled button with the DataGrid SVG pattern overlaid.
 * The pattern is visible on hover / focus for an interactive tech feel.
 *
 * Variants:
 *  - primary   → navy bg, white text
 *  - secondary → accent blue bg, white text
 *  - outline   → transparent bg, navy border
 *  - ghost     → no bg, no border, navy text
 */

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface PatternButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** Show pattern always, or only on hover */
  patternAlways?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-light focus-visible:ring-primary",
  secondary:
    "bg-accent text-white hover:bg-blue-mid focus-visible:ring-accent",
  outline:
    "border-2 border-primary text-primary hover:bg-primary/5 focus-visible:ring-primary",
  ghost:
    "text-primary hover:bg-primary/5 focus-visible:ring-primary",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm rounded-md",
  md: "px-5 py-2.5 text-base rounded-lg",
  lg: "px-7 py-3.5 text-lg rounded-xl",
};

export default function PatternButton({
  variant = "primary",
  size = "md",
  patternAlways = false,
  className = "",
  children,
  ...rest
}: PatternButtonProps) {
  const patternColor =
    variant === "primary" || variant === "secondary"
      ? "rgba(255,255,255,0.9)"
      : undefined;

  return (
    <button
      className={`
        relative overflow-hidden
        inline-flex items-center justify-center gap-2
        font-semibold tracking-wide
        transition-all duration-200
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        cursor-pointer select-none
        group
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      {...rest}
    >
      {/* Pattern overlay — visible always or on hover */}
      <span
        className={`absolute inset-0 transition-opacity duration-300 ${
          patternAlways
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
        }`}
      >
        <DataGridPattern
          color={patternColor}
          opacity={0.12}
          scale={0.6}
        />
      </span>

      <span className="relative z-10">{children}</span>
    </button>
  );
}
