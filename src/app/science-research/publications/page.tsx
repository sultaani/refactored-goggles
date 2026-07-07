"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PatternSection } from "@/components/ui";
import { HexCircuitPattern } from "@/components/patterns";
import { getDocumentResources, DocumentResource } from "@/lib/cms";
import { ArrowLeft, FileText, Download } from "lucide-react";

export default function PublicationsPage() {
  const [publications, setPublications] = useState<DocumentResource[]>([]);

  useEffect(() => {
    async function load() {
      const data = await getDocumentResources();
      setPublications(data);
    }
    load();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <PatternSection className="bg-primary py-16 border-b border-border" patternOpacity={0.05}>
        <div className="mx-auto max-w-7xl px-4">
          <Link href="/science-research" className="inline-flex items-center gap-2 text-sm text-white/80 hover:underline mb-4 font-semibold">
            <ArrowLeft className="h-4 w-4" /> Back to Research Overview
          </Link>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Publications &amp; Papers</h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl">
            Official scientific papers, budget reports, and strategic technology policies sponsored by the Ministry.
          </p>
        </div>
      </PatternSection>

      <section className="py-16 bg-background flex-1">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-6">
            {publications.map((pub) => (
              <div
                key={pub.id}
                className="p-6 rounded-3xl border border-border bg-surface flex flex-col md:flex-row gap-6 justify-between items-start md:items-center hover:border-primary/30 transition-all duration-300 group relative overflow-hidden"
              >
                <HexCircuitPattern color="var(--color-primary)" opacity={0.015} scale={1} />
                <div className="flex items-center gap-4 min-w-0 relative z-10">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary-pale text-primary">
                      {pub.category}
                    </span>
                    <h2 className="text-lg font-bold text-ink group-hover:text-primary transition-colors truncate">
                      {pub.title}
                    </h2>
                    <p className="text-xs text-muted">Published on: {pub.publishedAt}</p>
                    <p className="text-xs md:text-sm text-muted line-clamp-2 max-w-xl">{pub.description}</p>
                  </div>
                </div>
                <a
                  href={pub.fileUrl}
                  download
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-ink-2 border border-border text-sm font-semibold text-primary hover:bg-primary-pale transition-colors shrink-0 relative z-10"
                >
                  Download PDF <Download className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
