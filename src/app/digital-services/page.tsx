"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ExternalLink, Search, ArrowRight, Monitor, FileCheck, Users, Database, Globe, BarChart3 } from "lucide-react";
import PageHeader from "@/components/PageHeader";

const SERVICES = [
  { id: 1, title: "e-Government Portal", icon: Globe, category: "Portal", desc: "Access integrated state government services online. Apply, track, and manage requests from one central platform.", status: "live", href: "#" },
  { id: 2, title: "Startup Registration", icon: FileCheck, category: "Registration", desc: "Register your technology startup with the ministry and access official support programs.", status: "live", href: "#" },
  { id: 3, title: "Grant Application", icon: BarChart3, category: "Finance", desc: "Submit applications for state-backed innovation grants and track your application status.", status: "live", href: "#" },
  { id: 4, title: "Research Database", icon: Database, category: "Research", desc: "Access Kogi State's open research repository — publications, datasets, and technical reports.", status: "coming", href: "#" },
  { id: 5, title: "Citizen Tech Portal", icon: Users, category: "Citizen", desc: "Digital services for citizens — from business permits to academic records — available 24/7.", status: "coming", href: "#" },
  { id: 6, title: "KGMIST Dashboard", icon: Monitor, category: "Analytics", desc: "Live analytics dashboard showing ministry KPIs, program outcomes, and technology metrics for Kogi State.", status: "coming", href: "#" },
];

export default function DigitalServicesPage() {
  const [query, setQuery] = useState("");
  const filtered = SERVICES.filter((s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.category.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <PageHeader
        title="Digital Services"
        subtitle="Access official digital services from the Ministry of Innovation, Science and Technology — built to serve citizens, startups, and institutions efficiently."
      />

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6">
          {/* Search */}
          <div className="relative max-w-md mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-dark"/>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services…"
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-divider text-ink text-sm placeholder-muted rounded-sm focus:outline-none focus:border-blue-dark"
            />
          </div>
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-dark">
              <Search className="h-8 w-8 mx-auto mb-3 opacity-40"/>
              <p className="text-sm">No services match your search.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((svc) => (
                <div key={svc.id} className={`bg-white border rounded-sm p-6 flex flex-col gap-4 transition-colors ${svc.status === "live" ? "border-divider hover:border-primary" : "border-divider opacity-70"}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary-pale text-primary">
                      <svc.icon className="h-5 w-5"/>
                    </div>
                    {svc.status === "live"
                      ? <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block"/> Live</span>
                      : <span className="text-[11px] font-semibold text-muted-dark bg-divider px-2 py-0.5 rounded-sm">Coming Soon</span>
                    }
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-primary bg-primary-pale px-2 py-0.5 rounded-sm">{svc.category}</span>
                    <h3 className="text-sm font-semibold text-ink mt-2 mb-1">{svc.title}</h3>
                    <p className="text-xs text-muted-dark leading-relaxed">{svc.desc}</p>
                  </div>
                  {svc.status === "live" ? (
                    <a href={svc.href} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary border border-primary px-4 py-2 rounded-sm hover:bg-primary hover:text-white transition-colors mt-auto w-fit">
                      Access Service <ExternalLink className="h-3.5 w-3.5"/>
                    </a>
                  ) : (
                    <span className="text-xs text-muted-dark mt-auto">Launching soon</span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="mt-12 bg-primary rounded-sm p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <h3 className="text-lg font-bold text-white mb-1">Need a Custom Integration?</h3>
              <p className="text-sm text-white/70">Contact our digital services team to discuss API access or institutional integrations.</p>
            </div>
            <Link href="/contact" className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white text-primary text-sm font-semibold rounded-sm hover:bg-bg-light transition-colors whitespace-nowrap">
              Contact Us <ArrowRight className="h-4 w-4"/>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
