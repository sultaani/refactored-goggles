"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PatternSection } from "@/components/ui";
import { getPrograms, Program } from "@/lib/cms";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ProgramsDirectory() {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getPrograms();
      setPrograms(data);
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
          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">Incubator Programs Directory</h1>
          <p className="mt-4 text-lg text-muted max-w-2xl">
            Detailed catalog of the Ministry&apos;s support programs, training initiatives, and youth computer bootcamps.
          </p>
        </div>
      </PatternSection>

      <section className="py-16 bg-background flex-1">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-6">
            {programs.map((program) => (
              <div
                key={program.id}
                className="p-6 rounded-3xl border border-border bg-surface flex flex-col md:flex-row gap-6 justify-between items-start md:items-center hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="space-y-2 max-w-2xl">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary-pale text-primary">
                    Status: {program.status}
                  </span>
                  <h2 className="text-xl font-bold text-ink group-hover:text-primary transition-colors">
                    {program.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    {program.overview}
                  </p>
                </div>
                <Link
                  href={`/innovation-hub/programs/${program.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-ink-2 border border-border text-sm font-semibold text-primary hover:bg-primary-pale transition-colors shrink-0"
                >
                  View Details &amp; Apply <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
