"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PatternSection, PatternButton } from "@/components/ui";
import { HexCircuitPattern } from "@/components/patterns";
import { getPrograms, Program } from "@/lib/cms";
import { ArrowLeft, Landmark, DollarSign, HelpCircle, CheckCircle } from "lucide-react";

export default function GrantsPage() {
  const [grants, setGrants] = useState<Program[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getPrograms();
      setGrants(data.filter((p) => p.slug.includes("grant") || p.title.toLowerCase().includes("grant")));
    }
    load();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <PatternSection className="bg-primary/5 py-16 border-b border-border" patternOpacity={0.03}>
        <div className="mx-auto max-w-7xl px-4">
          <Link href="/innovation-hub" className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-4 font-semibold">
            <ArrowLeft className="h-4 w-4" /> Back to Innovation Hub
          </Link>
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">Grants &amp; Ecosystem Subsidies</h1>
          <p className="mt-4 text-lg text-muted max-w-2xl">
            Empowering scientists, innovators, and hardware developers with direct capital sponsorships.
          </p>
        </div>
      </PatternSection>

      <section className="py-16 bg-background flex-1">
        <div className="mx-auto max-w-5xl px-4">
          {grants.length === 0 ? (
            <p className="text-center text-muted">No funding programs are currently accepting applications.</p>
          ) : (
            <div className="grid gap-8">
              {grants.map((grant) => (
                <div
                  key={grant.id}
                  className="rounded-3xl border border-border bg-surface p-8 relative overflow-hidden flex flex-col md:flex-row gap-8 justify-between items-start md:items-center hover:border-primary/30 transition-all duration-300 group"
                >
                  <HexCircuitPattern color="var(--color-primary)" opacity={0.015} scale={1.2} />
                  <div className="space-y-4 max-w-2xl relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                        <DollarSign className="h-5 w-5" />
                      </div>
                      <h2 className="text-2xl font-bold text-ink group-hover:text-primary transition-colors">
                        {grant.title}
                      </h2>
                    </div>
                    <p className="text-sm text-muted leading-relaxed">
                      {grant.overview}
                    </p>
                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-muted">
                      <span className="flex items-center gap-1">
                        <CheckCircle className="h-4 w-4 text-primary" /> Status: Open
                      </span>
                      <span className="flex items-center gap-1">
                        <Landmark className="h-4 w-4 text-primary" /> Type: Direct Seed Match
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/innovation-hub/programs/${grant.slug}`}
                    className="relative z-10 shrink-0"
                  >
                    <PatternButton variant="primary" size="md">
                      Apply Online
                    </PatternButton>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
