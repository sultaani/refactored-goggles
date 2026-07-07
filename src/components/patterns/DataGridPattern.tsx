"use client";

import React from "react";

/**
 * DataGridPattern
 *
 * A compact SVG pattern for smaller UI elements: buttons, tabs, badges, cards.
 * Uses a simplified version of the hex-circuit motif — small hexagons with
 * short circuit traces — so it reads cleanly at small sizes.
 */

interface DataGridPatternProps {
  className?: string;
  color?: string;
  opacity?: number;
  scale?: number;
  style?: React.CSSProperties;
}

export default function DataGridPattern({
  className = "",
  color = "currentColor",
  opacity = 0.08,
  scale = 1,
  style,
}: DataGridPatternProps) {
  const tileSize = 40 * scale;
  const id = React.useId();
  const patternId = `data-grid-${id}`;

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
          {/* Mini hexagon */}
          <MiniHex cx={20 * scale} cy={20 * scale} r={8 * scale} stroke={color} sw={scale} />

          {/* Circuit traces from hex edges */}
          <line
            x1={20 * scale}
            y1={12 * scale}
            x2={20 * scale}
            y2={2 * scale}
            stroke={color}
            strokeWidth={0.5 * scale}
          />
          <line
            x1={20 * scale}
            y1={28 * scale}
            x2={20 * scale}
            y2={38 * scale}
            stroke={color}
            strokeWidth={0.5 * scale}
          />
          <line
            x1={12 * scale}
            y1={20 * scale}
            x2={2 * scale}
            y2={20 * scale}
            stroke={color}
            strokeWidth={0.5 * scale}
          />
          <line
            x1={28 * scale}
            y1={20 * scale}
            x2={38 * scale}
            y2={20 * scale}
            stroke={color}
            strokeWidth={0.5 * scale}
          />

          {/* Node dots at trace ends */}
          <circle cx={20 * scale} cy={2 * scale} r={1.2 * scale} fill={color} />
          <circle cx={20 * scale} cy={38 * scale} r={1.2 * scale} fill={color} />
          <circle cx={2 * scale} cy={20 * scale} r={1.2 * scale} fill={color} />
          <circle cx={38 * scale} cy={20 * scale} r={1.2 * scale} fill={color} />

          {/* Corner data dots */}
          <circle cx={4 * scale} cy={4 * scale} r={0.6 * scale} fill={color} opacity={0.4} />
          <circle cx={36 * scale} cy={4 * scale} r={0.6 * scale} fill={color} opacity={0.4} />
          <circle cx={4 * scale} cy={36 * scale} r={0.6 * scale} fill={color} opacity={0.4} />
          <circle cx={36 * scale} cy={36 * scale} r={0.6 * scale} fill={color} opacity={0.4} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

function MiniHex({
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
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");

  return (
    <polygon
      points={pts}
      fill="none"
      stroke={stroke}
      strokeWidth={0.6 * sw}
      strokeLinejoin="round"
    />
  );
}
