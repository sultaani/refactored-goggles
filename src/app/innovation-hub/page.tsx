import React from "react";
import Link from "next/link";
import { getPrograms } from "@/lib/cms";
import { ArrowRight, ChevronRight, Lightbulb, Award, Rocket } from "lucide-react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Innovation Hub",
  description: "Explore Kogi State's innovation programs, grants, and startup support initiatives.",
};
export const revalidate = 300;

function ISTBg() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ opacity: 0.05 }}>
      <defs><pattern id="ih-ist" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
        <polygon points="60,15 76,24 76,42 60,51 44,42 44,24" fill="none" stroke="white" strokeWidth="0.8"/>
        <circle cx="60" cy="8" r="2" fill="white"/><line x1="60" y1="15" x2="60" y2="8" stroke="white" strokeWidth="0.6"/>
      </pattern></defs><rect width="100%" height="100%" fill="url(#ih-ist)"/>
    </svg>
  );
}

const sections = [
  { label: "Programs", href: "/innovation-hub/programs", icon: Lightbulb, desc: "Structured programs designed to grow technology skills, foster startups, and drive Kogi's digital economy." },
  { label: "Grants", href: "/innovation-hub/grants", icon: Award, desc: "State-backed funding for innovators, researchers, and technology entrepreneurs across Kogi State." },
  { label: "Startups", href: "/innovation-hub/startups", icon: Rocket, desc: "The Kogi startup directory — discover and connect with technology ventures born in the state." },
];

export default async function InnovationHubPage() {
  const programs = await getPrograms();
  const active = programs.filter((p) => p.status === "active").slice(0, 3);

  return (
    <div>
      <PageHeader title="Innovation Hub" subtitle="The KGMIST Innovation Hub connects entrepreneurs, researchers, and investors with the resources they need to build transformative solutions." />

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6">
          {/* Section cards */}
          <div className="grid sm:grid-cols-3 gap-5 mb-14">
            {sections.map(({ label, href, icon: Icon, desc }) => (
              <Link key={href} href={href} className="group bg-white border border-divider rounded-sm p-6 flex flex-col gap-4 hover:border-primary transition-colors">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-primary-pale text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5"/>
                </div>
                <div>
                  <h2 className="text-base font-bold text-ink mb-1.5 group-hover:text-primary transition-colors">{label}</h2>
                  <p className="text-xs text-muted-dark leading-relaxed">{desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-auto">
                  Explore <ArrowRight className="h-3.5 w-3.5"/>
                </span>
              </Link>
            ))}
          </div>

          {/* Active programs */}
          {active.length > 0 && (
            <>
              <div className="flex items-end justify-between mb-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">ACTIVE NOW</p>
                  <h2 className="text-xl font-bold text-ink">Current Programs</h2>
                </div>
                <Link href="/innovation-hub/programs" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  View all <ArrowRight className="h-4 w-4"/>
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {active.map((p) => (
                  <Link key={p.id} href={`/innovation-hub/programs/${p.slug}`} className="group bg-white border border-divider rounded-sm p-5 flex flex-col gap-3 hover:border-primary transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-primary bg-primary-pale px-2 py-0.5 rounded-sm">{p.category}</span>
                      <span className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block"/> Active
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-ink leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                    <p className="text-xs text-muted-dark line-clamp-2 leading-relaxed">{p.overview}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-auto">
                      Learn more <ChevronRight className="h-3.5 w-3.5"/>
                    </span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
