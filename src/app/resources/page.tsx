import React from "react";
import Link from "next/link";
import { getDocumentResources } from "@/lib/cms";
import { Download, FileText, ChevronRight, Search } from "lucide-react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Resources",
  description: "Download policies, reports, and official documents from the Kogi State Ministry of Innovation, Science and Technology.",
};
export const revalidate = 600;

const TYPES = ["All", "Policy", "Report", "Framework", "Form", "Guidelines"];

const TYPE_COLORS: Record<string, string> = {
  Policy: "bg-blue-50 text-blue-700",
  Report: "bg-amber-50 text-amber-700",
  Framework: "bg-purple-50 text-purple-700",
  Form: "bg-emerald-50 text-emerald-700",
  Guidelines: "bg-rose-50 text-rose-700",
};

export default async function ResourcesPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const all = await getDocumentResources();
  const filtered = type && type !== "All"
    ? all.filter((r) => r.type?.toLowerCase() === type.toLowerCase())
    : all;

  return (
    <div>
      <PageHeader title="Resources & Downloads" subtitle="Access official documents, policies, reports, and forms from the ministry." />

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {TYPES.map((t) => (
              <Link key={t} href={t === "All" ? "/resources" : `/resources?type=${t}`}
                className={`px-4 py-1.5 text-xs font-semibold rounded-sm border transition-colors
                  ${(!type && t === "All") || type === t
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-muted-dark border-divider hover:border-primary hover:text-primary"}`}
              >{t}</Link>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-dark">
              <Search className="h-8 w-8 mx-auto mb-3 opacity-40"/>
              <p className="text-sm">No documents found in this category.</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filtered.map((doc) => (
                <div key={doc.id} className="bg-white border border-divider rounded-sm p-5 flex gap-4 hover:border-primary transition-colors group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary-pale text-primary">
                    <FileText className="h-5 w-5"/>
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-ink leading-snug group-hover:text-primary transition-colors">{doc.title}</h3>
                      {doc.type && (
                        <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-sm shrink-0 ${TYPE_COLORS[doc.type] || "bg-primary-pale text-primary"}`}>
                          {doc.type}
                        </span>
                      )}
                    </div>
                    {doc.description && <p className="text-xs text-muted-dark line-clamp-1 leading-relaxed">{doc.description}</p>}
                    <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-3 text-[11px] text-muted-dark">
                        {doc.fileSize && <span>{doc.fileSize}</span>}
                        {doc.publishedAt && <span>{new Date(doc.publishedAt).toLocaleDateString("en-NG", { month: "short", year: "numeric" })}</span>}
                      </div>
                      {doc.fileUrl ? (
                        <a href={doc.fileUrl} download className="inline-flex items-center gap-1 text-xs font-semibold text-primary border border-primary px-3 py-1 rounded-sm hover:bg-primary hover:text-white transition-colors">
                          <Download className="h-3 w-3"/> Download
                        </a>
                      ) : (
                        <span className="text-xs text-muted-dark italic">Coming soon</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
