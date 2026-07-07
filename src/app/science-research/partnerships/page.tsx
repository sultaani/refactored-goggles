"use client";

import React from "react";
import Link from "next/link";
import { PatternSection } from "@/components/ui";
import { HexCircuitPattern } from "@/components/patterns";
import { ArrowLeft, Globe, Milestone } from "lucide-react";

export default function PartnershipsPage() {
  const collabs = [
    {
      partner: "National Space Research and Development Agency (NASRDA)",
      focus: "Space Research & Satellite Agri-analytics",
      desc: "Deploying high-resolution geographic satellite imagery for agricultural planning, vegetation indexing, soil monitoring, and mineral mapping across the state.",
      status: "Active Agreement (Signed 2026)"
    },
    {
      partner: "Kogi State University / Kabba ICT",
      focus: "Digital Literacy & Local Computer Training",
      desc: "Joint curriculum development for secondary schools and setup of rural digital testing centers to promote software engineering training.",
      status: "Implementation Phase"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PatternSection className="bg-primary py-16 border-b border-border" patternOpacity={0.05}>
        <div className="mx-auto max-w-7xl px-4">
          <Link href="/science-research" className="inline-flex items-center gap-2 text-sm text-white/80 hover:underline mb-4 font-semibold">
            <ArrowLeft className="h-4 w-4" /> Back to Research Overview
          </Link>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Strategic Partnerships</h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl">
            Active collaborations with national space agencies and tertiary research institutions.
          </p>
        </div>
      </PatternSection>

      <section className="py-16 bg-background flex-1">
        <div className="mx-auto max-w-4xl px-4">
          <div className="space-y-8">
            {collabs.map((collab, index) => (
              <div
                key={index}
                className="p-8 rounded-3xl border border-border bg-surface relative overflow-hidden flex flex-col md:flex-row gap-6 hover:border-primary/30 transition-all duration-300 group"
              >
                <HexCircuitPattern color="var(--color-primary)" opacity={0.015} scale={1} />
                <div className="p-3.5 rounded-xl bg-primary/10 text-primary shrink-0 h-fit w-fit">
                  <Globe className="h-6 w-6" />
                </div>
                <div className="space-y-3 relative z-10">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent/10 text-accent border border-accent/20">
                    {collab.status}
                  </span>
                  <h2 className="text-xl font-bold text-ink group-hover:text-primary transition-colors">
                    {collab.partner}
                  </h2>
                  <p className="text-xs font-bold text-muted uppercase tracking-wider">Focus: {collab.focus}</p>
                  <p className="text-sm text-muted leading-relaxed">
                    {collab.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
