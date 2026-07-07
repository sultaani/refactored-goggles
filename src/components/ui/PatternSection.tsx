"use client";

import React from "react";
import { HexCircuitPattern } from "@/components/patterns";

/**
 * PatternSection
 *
 * A generic section wrapper that layers the HexCircuit SVG pattern behind
 * its children.  Use for heroes, content bands, feature grids, etc.
 */

interface PatternSectionProps {
  children: React.ReactNode;
  className?: string;
  /** Pattern color — will inherit text color by default */
  patternColor?: string;
  /** Pattern opacity — defaults to 0.04 (4 %) per PRD */
  patternOpacity?: number;
  /** Additional pattern scale */
  patternScale?: number;
  /** HTML tag to render — defaults to <section> */
  as?: React.ElementType;
  id?: string;
}

export default function PatternSection({
  children,
  className = "",
  patternColor,
  patternOpacity = 0.04,
  patternScale = 1,
  as: Tag = "section",
  id,
}: PatternSectionProps) {
  return (
    <Tag id={id} className={`relative overflow-hidden ${className}`}>
      <HexCircuitPattern
        color={patternColor}
        opacity={patternOpacity}
        scale={patternScale}
      />
      <div className="relative z-10">{children}</div>
    </Tag>
  );
}
