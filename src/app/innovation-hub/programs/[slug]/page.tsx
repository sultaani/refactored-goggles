"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PatternSection, PatternButton } from "@/components/ui";
import { HexCircuitPattern } from "@/components/patterns";
import { getProgramBySlug, Program } from "@/lib/cms";
import { ArrowLeft, CheckCircle2, Trophy, HelpCircle, FileText } from "lucide-react";

export default function ProgramDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const [program, setProgram] = useState<Program | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (slug) {
        const data = await getProgramBySlug(slug);
        setProgram(data || null);
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted animate-pulse">Loading program details...</p>
      </div>
    );
  }

  if (!program) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
        <h2 className="text-2xl font-bold text-ink mb-2">Program Not Found</h2>
        <p className="text-muted mb-6">The requested program does not exist or has been archived.</p>
        <Link href="/innovation-hub/programs" className="text-primary hover:underline">
          Return to directory
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <PatternSection className="bg-primary py-16 border-b border-border" patternOpacity={0.05}>
        <div className="mx-auto max-w-7xl px-4">
          <Link href="/innovation-hub/programs" className="inline-flex items-center gap-2 text-sm text-white/80 hover:underline mb-4 font-semibold">
            <ArrowLeft className="h-4 w-4" /> Back to Directory
          </Link>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/20">
                Cohort Status: {program.status}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{program.title}</h1>
            </div>
            {program.status === "open" && program.applicationUrl && (
              <a href={program.applicationUrl}>
                <PatternButton variant="primary" size="md">
                  Apply Online Now
                </PatternButton>
              </a>
            )}
          </div>
        </div>
      </PatternSection>

      <section className="py-16 bg-background flex-1">
        <div className="mx-auto max-w-4xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {/* Main Info */}
            <div className="md:col-span-2 space-y-8 rounded-3xl border border-border bg-surface p-8 relative overflow-hidden">
              <HexCircuitPattern color="var(--color-primary)" opacity={0.02} scale={1.1} />
              
              <div className="space-y-4 relative z-10">
                <h2 className="text-xl font-bold text-ink border-b border-border pb-2">Overview</h2>
                <p className="text-sm md:text-base text-ink-2 leading-relaxed">{program.overview}</p>
              </div>

              <div className="space-y-4 relative z-10">
                <h2 className="text-xl font-bold text-ink border-b border-border pb-2 flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" /> Objectives
                </h2>
                <p className="text-sm text-muted leading-relaxed">{program.objectives}</p>
              </div>

              <div className="space-y-4 relative z-10">
                <h2 className="text-xl font-bold text-ink border-b border-border pb-2 flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-accent" /> Key Benefits
                </h2>
                <p className="text-sm text-muted leading-relaxed">{program.benefits}</p>
              </div>
            </div>

            {/* Sidebar Guidelines */}
            <div className="space-y-6">
              <div className="rounded-3xl border border-border bg-surface p-6 space-y-4">
                <h3 className="font-bold text-ink flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" /> Eligibility
                </h3>
                <p className="text-xs text-muted leading-relaxed">{program.eligibility}</p>
              </div>

              {program.documents && program.documents.length > 0 && (
                <div className="rounded-3xl border border-border bg-surface p-6 space-y-4">
                  <h3 className="font-bold text-ink flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" /> Download Guides
                  </h3>
                  <div className="space-y-2">
                    {program.documents.map((doc, index) => (
                      <a
                        key={index}
                        href={doc.url}
                        download
                        className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-ink-2 border border-border text-xs text-muted hover:text-primary transition-colors"
                      >
                        <span className="font-medium truncate mr-2">{doc.title}</span>
                        <FileText className="h-4 w-4 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
