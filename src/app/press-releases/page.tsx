import React from "react";
import Link from "next/link";
import { ChevronRight, Download, CalendarDays } from "lucide-react";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Press Releases", description: "Official press releases from the Kogi State Ministry of Innovation, Science and Technology." };

const RELEASES = [
  { id: 1, title: "Ministry Launches Kogi Innovation Hub Phase 1", date: "2025-03-14", ref: "KGMIST/PR/2025/001", category: "Launch" },
  { id: 2, title: "Commissioner Attends Federal STI Policy Summit in Abuja", date: "2025-02-28", ref: "KGMIST/PR/2025/002", category: "Event" },
  { id: 3, title: "KGMIST Signs MOU with Confluence University on Research", date: "2025-02-10", ref: "KGMIST/PR/2025/003", category: "Partnership" },
  { id: 4, title: "State Government Approves ₦500M Technology Development Fund", date: "2025-01-22", ref: "KGMIST/PR/2025/004", category: "Policy" },
  { id: 5, title: "Digital Skills Programme to Reach 10,000 Youth in 2025", date: "2025-01-07", ref: "KGMIST/PR/2025/005", category: "Program" },
];

export default function PressReleasesPage() {
  return (
    <div>
      <div className="relative bg-primary overflow-hidden py-14 px-6">
        <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ opacity: 0.05 }}>
          <defs><pattern id="pr-ist" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <polygon points="50,12 63,19 63,35 50,42 37,35 37,19" fill="none" stroke="white" strokeWidth="0.8"/>
          </pattern></defs><rect width="100%" height="100%" fill="url(#pr-ist)"/>
        </svg>
        <div className="relative z-10 mx-auto max-w-7xl">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-4">
            <Link href="/" className="hover:text-white/80">Home</Link><ChevronRight className="h-3 w-3"/>
            <span className="text-white/80">Press Releases</span>
          </nav>
          <h1 className="text-3xl font-bold text-white mb-2">Press Releases</h1>
          <p className="text-sm text-white/70 max-w-lg">Official statements and press releases from the ministry.</p>
        </div>
      </div>

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-3xl px-6">
          <div className="space-y-3">
            {RELEASES.map((r) => (
              <div key={r.id} className="bg-white border border-divider rounded-sm p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-primary transition-colors group">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-primary bg-primary-pale px-2 py-0.5 rounded-sm">{r.category}</span>
                    <span className="text-[11px] text-muted-dark font-mono">{r.ref}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-ink leading-snug group-hover:text-primary transition-colors">{r.title}</h3>
                  <p className="flex items-center gap-1 text-[11px] text-muted-dark mt-1.5">
                    <CalendarDays className="h-3 w-3"/>
                    {new Date(r.date).toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
                <a href="#" className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-primary border border-primary px-3 py-1.5 rounded-sm hover:bg-primary hover:text-white transition-colors">
                  <Download className="h-3.5 w-3.5"/> PDF
                </a>
              </div>
            ))}
          </div>
          <p className="mt-8 text-xs text-muted-dark text-center">
            For media enquiries, contact <a href="mailto:media@kgmist.kg.gov.ng" className="text-primary hover:underline">media@kgmist.kg.gov.ng</a>
          </p>
        </div>
      </div>
    </div>
  );
}
