import React from "react";
import Link from "next/link";
import { getNewsArticles } from "@/lib/cms";
import { notFound } from "next/navigation";
import { ChevronRight, CalendarDays, User, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const revalidate = 60;

export async function generateStaticParams() {
  const articles = await getNewsArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getNewsArticles();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.summary };
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const articles = await getNewsArticles();
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.id !== article.id && a.category === article.category).slice(0, 3);

  return (
    <div className="bg-bg-light min-h-screen">
      {/* Hero */}
      <div className="bg-primary py-12 px-6">
        <div className="mx-auto max-w-3xl">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-5">
            <Link href="/" className="hover:text-white/80">Home</Link><ChevronRight className="h-3 w-3"/>
            <Link href="/news" className="hover:text-white/80">News</Link><ChevronRight className="h-3 w-3"/>
            <span className="text-white/80 truncate max-w-[200px]">{article.title}</span>
          </nav>
          <span className="text-[11px] font-semibold uppercase tracking-wider bg-accent/10 text-accent px-2 py-0.5 rounded-sm mb-3 inline-block">{article.category}</span>
          <h1 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4">{article.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-white/60">
            <span className="flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5"/>
              {new Date(article.publishedAt).toLocaleDateString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            </span>
            {article.author && <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5"/>{article.author}</span>}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-6 py-10">
        <div className="bg-white border border-divider rounded-sm p-8 mb-8">
          <p className="text-base text-muted-dark leading-relaxed font-medium border-l-4 border-primary pl-4 mb-6 italic">{article.summary}</p>
          {article.body ? (
            <div className="prose prose-sm max-w-none text-ink leading-relaxed" dangerouslySetInnerHTML={{ __html: article.body }} />
          ) : (
            <div className="space-y-4 text-sm text-ink leading-relaxed">
              <p>{article.summary}</p>
              <p>This article contains the full content of the announcement from the Kogi State Ministry of Innovation, Science and Technology. For more information, please contact the ministry press office.</p>
            </div>
          )}
        </div>

        <Link href="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline mb-10">
          <ArrowLeft className="h-4 w-4"/> Back to News
        </Link>

        {related.length > 0 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-5">RELATED ARTICLES</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((r) => (
                <Link key={r.id} href={`/news/${r.slug}`} className="bg-white border border-divider rounded-sm p-4 hover:border-primary transition-colors group">
                  <span className="text-[11px] font-semibold text-primary uppercase tracking-wide block mb-1">{r.category}</span>
                  <h3 className="text-xs font-semibold text-ink leading-snug group-hover:text-primary transition-colors">{r.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
