import React, { Suspense } from "react";
import Link from "next/link";
import { getNewsArticles, getPrograms, getEvents, getDocumentResources } from "@/lib/cms";
import { ChevronRight, Search as SearchIcon, FileText, Newspaper, Calendar, Lightbulb } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Search" };

function typeIcon(type: string) {
  if (type === "news") return <Newspaper className="h-3.5 w-3.5"/>;
  if (type === "program") return <Lightbulb className="h-3.5 w-3.5"/>;
  if (type === "event") return <Calendar className="h-3.5 w-3.5"/>;
  return <FileText className="h-3.5 w-3.5"/>;
}

async function SearchResults({ q }: { q: string }) {
  const [news, programs, events, docs] = await Promise.all([
    getNewsArticles(), getPrograms(), getEvents(), getDocumentResources(),
  ]);

  const term = q.toLowerCase().trim();
  if (!term) return null;

  const results = [
    ...news.filter((n) => n.title.toLowerCase().includes(term) || n.summary?.toLowerCase().includes(term) || n.category?.toLowerCase().includes(term))
      .map((n) => ({ id: n.id, title: n.title, summary: n.summary, href: `/news/${n.slug}`, type: "news", label: n.category || "News" })),
    ...programs.filter((p) => p.title.toLowerCase().includes(term) || p.overview?.toLowerCase().includes(term))
      .map((p) => ({ id: p.id, title: p.title, summary: p.overview, href: `/innovation-hub/programs/${p.slug}`, type: "program", label: "Program" })),
    ...events.filter((e) => e.title.toLowerCase().includes(term) || e.location?.toLowerCase().includes(term))
      .map((e) => ({ id: e.id, title: e.title, summary: e.description || e.location, href: `/events/${e.slug}`, type: "event", label: "Event" })),
    ...docs.filter((d) => d.title.toLowerCase().includes(term) || d.description?.toLowerCase().includes(term))
      .map((d) => ({ id: d.id, title: d.title, summary: d.description, href: `/resources`, type: "document", label: d.type || "Document" })),
  ];

  if (results.length === 0) return (
    <div className="text-center py-16">
      <SearchIcon className="h-10 w-10 mx-auto mb-4 text-muted-dark opacity-40"/>
      <p className="text-sm font-semibold text-ink mb-1">No results found for &ldquo;{q}&rdquo;</p>
      <p className="text-xs text-muted-dark">Try different keywords or browse the navigation above.</p>
    </div>
  );

  return (
    <div>
      <p className="text-sm text-muted-dark mb-6">
        Found <strong className="text-ink">{results.length} result{results.length !== 1 ? "s" : ""}</strong> for <strong className="text-primary">&ldquo;{q}&rdquo;</strong>
      </p>
      <div className="space-y-3">
        {results.map((r) => (
          <Link key={`${r.type}-${r.id}`} href={r.href}
            className="flex gap-4 bg-white border border-divider rounded-sm p-5 hover:border-primary transition-colors group"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-primary-pale text-primary mt-0.5">
              {typeIcon(r.type)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-primary">{r.label}</span>
              </div>
              <h3 className="text-sm font-semibold text-ink leading-snug group-hover:text-primary transition-colors">{r.title}</h3>
              {r.summary && <p className="text-xs text-muted-dark mt-1 line-clamp-1 leading-relaxed">{r.summary}</p>}
            </div>
            <ChevronRight className="h-4 w-4 text-muted-dark group-hover:text-primary transition-colors self-center ml-auto shrink-0"/>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;

  return (
    <div>
      <div className="relative bg-primary overflow-hidden py-14 px-6">
        <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ opacity: 0.05 }}>
          <defs><pattern id="sr-ist" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <polygon points="50,12 63,19 63,35 50,42 37,35 37,19" fill="none" stroke="white" strokeWidth="0.8"/>
          </pattern></defs><rect width="100%" height="100%" fill="url(#sr-ist)"/>
        </svg>
        <div className="relative z-10 mx-auto max-w-3xl">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-4">
            <Link href="/" className="hover:text-white/80">Home</Link><ChevronRight className="h-3 w-3"/>
            <span className="text-white/80">Search</span>
          </nav>
          <h1 className="text-3xl font-bold text-white mb-5">Search</h1>
          <form method="GET">
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-dark"/>
              <input
                name="q"
                defaultValue={q}
                type="text"
                placeholder="Search news, programs, events, documents…"
                className="w-full pl-11 pr-4 py-3.5 text-sm border-0 rounded-sm bg-white text-ink placeholder-muted-dark focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </form>
        </div>
      </div>

      <div className="bg-bg-light py-12">
        <div className="mx-auto max-w-3xl px-6">
          {q ? (
            <Suspense fallback={<p className="text-sm text-muted-dark">Searching…</p>}>
              <SearchResults q={q}/>
            </Suspense>
          ) : (
            <div className="text-center py-12 text-muted-dark">
              <SearchIcon className="h-10 w-10 mx-auto mb-4 opacity-30"/>
              <p className="text-sm">Enter a keyword above to search across all ministry content.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
