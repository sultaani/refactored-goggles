"use client";

import React from "react";

/**
 * HexCircuitPattern
 *
 * A pure SVG pattern extracted from the ministry's ist.png reference image.
 * Renders interconnected hexagons with circuit-board traces and node dots.
 * No raster images or colors from the original — only geometric shapes.
 *
 * Usage: apply as a background overlay on sections, heroes, cards, etc.
 */

interface HexCircuitPatternProps {
  /** CSS class for the wrapper */
  className?: string;
  /** Stroke color — defaults to currentColor so it inherits from the theme */
  color?: string;
  /** Opacity of the entire pattern layer (0–1). PRD specifies 3–5 % */
  opacity?: number;
  /** Scale the pattern tile size (1 = default 120px tile) */
  scale?: number;
  /** Optional inline style overrides */
  style?: React.CSSProperties;
}

export default function HexCircuitPattern({
  className = "",
  color = "currentColor",
  opacity = 0.045,
  scale = 1,
  style,
}: HexCircuitPatternProps) {
  const tileSize = 120 * scale;
  const id = React.useId();
  const patternId = `hex-circuit-${id}`;

  return (
    <svg
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity,
        ...style,
      }}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width={tileSize}
          height={tileSize}
          patternUnits="userSpaceOnUse"
        >
          {/* ── Hexagon cluster (center) ── */}
          <HexShape cx={60 * scale} cy={60 * scale} r={22 * scale} stroke={color} sw={scale} />
          <HexShape cx={60 * scale} cy={22 * scale} r={16 * scale} stroke={color} sw={scale} />
          <HexShape cx={93 * scale} cy={40 * scale} r={16 * scale} stroke={color} sw={scale} />
          <HexShape cx={93 * scale} cy={80 * scale} r={16 * scale} stroke={color} sw={scale} />
          <HexShape cx={60 * scale} cy={98 * scale} r={16 * scale} stroke={color} sw={scale} />
          <HexShape cx={27 * scale} cy={80 * scale} r={16 * scale} stroke={color} sw={scale} />
          <HexShape cx={27 * scale} cy={40 * scale} r={16 * scale} stroke={color} sw={scale} />

          {/* ── Circuit traces (horizontal lines with branches) ── */}
          {/* Top trace */}
          <line
            x1={0}
            y1={12 * scale}
            x2={tileSize}
            y2={12 * scale}
            stroke={color}
            strokeWidth={0.6 * scale}
          />
          {/* Branch down from top trace */}
          <line
            x1={30 * scale}
            y1={12 * scale}
            x2={30 * scale}
            y2={28 * scale}
            stroke={color}
            strokeWidth={0.6 * scale}
          />
          <line
            x1={90 * scale}
            y1={12 * scale}
            x2={90 * scale}
            y2={24 * scale}
            stroke={color}
            strokeWidth={0.6 * scale}
          />

          {/* Bottom trace */}
          <line
            x1={0}
            y1={108 * scale}
            x2={tileSize}
            y2={108 * scale}
            stroke={color}
            strokeWidth={0.6 * scale}
          />
          {/* Branch up from bottom trace */}
          <line
            x1={45 * scale}
            y1={108 * scale}
            x2={45 * scale}
            y2={96 * scale}
            stroke={color}
            strokeWidth={0.6 * scale}
          />
          <line
            x1={75 * scale}
            y1={108 * scale}
            x2={75 * scale}
            y2={96 * scale}
            stroke={color}
            strokeWidth={0.6 * scale}
          />

          {/* Mid-left trace */}
          <line
            x1={0}
            y1={60 * scale}
            x2={12 * scale}
            y2={60 * scale}
            stroke={color}
            strokeWidth={0.6 * scale}
          />
          {/* Mid-right trace */}
          <line
            x1={108 * scale}
            y1={60 * scale}
            x2={tileSize}
            y2={60 * scale}
            stroke={color}
            strokeWidth={0.6 * scale}
          />

          {/* Diagonal branches */}
          <line
            x1={12 * scale}
            y1={60 * scale}
            x2={18 * scale}
            y2={50 * scale}
            stroke={color}
            strokeWidth={0.5 * scale}
          />
          <line
            x1={12 * scale}
            y1={60 * scale}
            x2={18 * scale}
            y2={70 * scale}
            stroke={color}
            strokeWidth={0.5 * scale}
          />
          <line
            x1={108 * scale}
            y1={60 * scale}
            x2={102 * scale}
            y2={48 * scale}
            stroke={color}
            strokeWidth={0.5 * scale}
          />
          <line
            x1={108 * scale}
            y1={60 * scale}
            x2={102 * scale}
            y2={72 * scale}
            stroke={color}
            strokeWidth={0.5 * scale}
          />

          {/* ── Circuit node dots ── */}
          <circle cx={30 * scale} cy={12 * scale} r={1.8 * scale} fill={color} />
          <circle cx={90 * scale} cy={12 * scale} r={1.8 * scale} fill={color} />
          <circle cx={12 * scale} cy={60 * scale} r={1.8 * scale} fill={color} />
          <circle cx={108 * scale} cy={60 * scale} r={1.8 * scale} fill={color} />
          <circle cx={45 * scale} cy={108 * scale} r={1.8 * scale} fill={color} />
          <circle cx={75 * scale} cy={108 * scale} r={1.8 * scale} fill={color} />
          <circle cx={30 * scale} cy={28 * scale} r={1.2 * scale} fill={color} />
          <circle cx={90 * scale} cy={24 * scale} r={1.2 * scale} fill={color} />
          <circle cx={45 * scale} cy={96 * scale} r={1.2 * scale} fill={color} />
          <circle cx={75 * scale} cy={96 * scale} r={1.2 * scale} fill={color} />

          {/* ── Data stream dots (vertical columns — binary feel) ── */}
          {[6, 18, 42, 54, 78, 102, 114].map((x) =>
            [8, 20, 36, 48, 72, 84, 100, 112].map((y) => (
              <circle
                key={`ds-${x}-${y}`}
                cx={x * scale}
                cy={y * scale}
                r={0.5 * scale}
                fill={color}
                opacity={0.5}
              />
            ))
          )}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

/* ── Helper: flat-top hexagon polygon ── */
function HexShape({
  cx,
  cy,
  r,
  stroke,
  sw = 1,
}: {
  cx: number;
  cy: number;
  r: number;
  stroke: string;
  sw: number;
}) {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 6; // flat-top orientation
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");

  return (
    <polygon
      points={pts}
      fill="none"
      stroke={stroke}
      strokeWidth={0.7 * sw}
      strokeLinejoin="round"
    />
  );
}
