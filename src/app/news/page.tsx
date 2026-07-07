import React from "react";
import Link from "next/link";
import { getNewsArticles } from "@/lib/cms";
import { ChevronRight, Search, CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "News & Announcements",
  description: "Latest news, announcements, and updates from the Kogi State Ministry of Innovation, Science and Technology.",
};
export const revalidate = 60;

const CATEGORIES = ["All", "Innovation", "Policy", "Events", "Partnerships", "Digital", "Science"];

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const all = await getNewsArticles();
  const filtered = category && category !== "All"
    ? all.filter((n) => n.category?.toLowerCase() === category.toLowerCase())
    : all;

  return (
    <div>
      <PageHeader title="News & Announcements" subtitle="Official updates, press statements, and announcements from the ministry." />

      <div className="bg-bg-light py-12">
        <div className="mx-auto max-w-7xl px-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={cat === "All" ? "/news" : `/news?category=${cat}`}
                className={`px-4 py-1.5 text-xs font-semibold rounded-sm border transition-colors
                  ${(!category && cat === "All") || category === cat
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-muted-dark border-divider hover:border-primary hover:text-primary"}`}
              >
                {cat}
              </Link>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-dark">
              <Search className="h-8 w-8 mx-auto mb-3 opacity-40"/>
              <p className="text-sm">No articles found in this category.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <article key={item.id} className="bg-white border border-divider rounded-sm flex flex-col hover:border-l-[3px] hover:border-l-primary transition-all group">
                  <div className="h-44 bg-primary-pale flex items-center justify-center">
                    <svg viewBox="0 0 80 60" className="h-12 w-12 text-primary opacity-20">
                      <polygon points="40,5 52,12 52,26 40,33 28,26 28,12" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div className="p-5 flex flex-col gap-3 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary-pale px-2 py-0.5 rounded-sm">{item.category}</span>
                      <span className="flex items-center gap-1 text-[11px] text-muted-dark">
                        <CalendarDays className="h-3 w-3"/>
                        {new Date(item.publishedAt).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                    </div>
                    <h2 className="text-sm font-semibold text-ink leading-snug group-hover:text-primary transition-colors">
                      <Link href={`/news/${item.slug}`}>{item.title}</Link>
                    </h2>
                    <p className="text-xs text-muted-dark line-clamp-2 flex-1 leading-relaxed">{item.summary}</p>
                    <Link href={`/news/${item.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-auto">
                      Read more <ChevronRight className="h-3.5 w-3.5"/>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
