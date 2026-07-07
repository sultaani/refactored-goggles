import React from "react";
import Link from "next/link";
import { ArrowRight, Target, Eye, Landmark, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About the Ministry",
  description: "Learn about the mandate, vision, and structure of the Kogi State Ministry of Innovation, Science and Technology.",
};

function ISTPattern() {
  return (
    <svg aria-hidden="true" role="presentation" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ opacity: 0.05 }}>
      <defs>
        <pattern id="about-ist" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
          <polygon points="60,15 76,24 76,42 60,51 44,42 44,24" fill="none" stroke="white" strokeWidth="0.8"/>
          <polygon points="60,23 70,29 70,41 60,47 50,41 50,29" fill="none" stroke="white" strokeWidth="0.5"/>
          <circle cx="60" cy="8" r="2" fill="white"/>
          <line x1="60" y1="15" x2="60" y2="8" stroke="white" strokeWidth="0.6"/>
          <line x1="0" y1="0" x2="120" y2="0" stroke="white" strokeWidth="0.3" strokeDasharray="5 4"/>
          <line x1="0" y1="120" x2="120" y2="120" stroke="white" strokeWidth="0.3" strokeDasharray="5 4"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#about-ist)"/>
    </svg>
  );
}

const subPages = [
  { label: "Mandate", href: "/about/mandate", icon: Landmark, desc: "Our legal and institutional mandate as established by the Kogi State Government." },
  { label: "Vision & Mission", href: "/about/vision-mission", icon: Eye, desc: "Our strategic vision and the mission that guides all ministry activities." },
  { label: "Org Structure", href: "/about/structure", icon: Target, desc: "How the ministry is organised — directorates, units, and lines of authority." },
];

export default function AboutPage() {
  return (
    <div>
      {/* Page header */}
      <PageHeader 
        title="About the Ministry" 
        subtitle="The Kogi State Ministry of Innovation, Science and Technology was established to coordinate and drive state-level policy on technology adoption, scientific research, and digital transformation." 
      />

      {/* Content */}
      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6">
          {/* Overview */}
          <div className="grid md:grid-cols-2 gap-10 mb-14">
            <div>
              <h2 className="text-xl font-bold text-ink mb-4">Who We Are</h2>
              <div className="space-y-3 text-sm text-muted-dark leading-relaxed">
                <p>
                  The Kogi State Ministry of Innovation, Science and Technology (KGMIST) is the state government
                  body responsible for formulating, implementing, and coordinating policies and programmes in the
                  areas of science, technology, and innovation.
                </p>
                <p>
                  We work in partnership with federal agencies, academic institutions, the private sector, and
                  international organisations to build a technology-enabled economy that delivers prosperity for
                  all Kogi citizens.
                </p>
                <p>
                  Under the Kogi State Development Plan 2024–2056, KGMIST serves as the anchor ministry for the
                  state's digital transformation agenda, innovation ecosystem development, and science infrastructure.
                </p>
              </div>
            </div>
            <div className="bg-white border border-divider rounded-sm p-6 space-y-5">
              {[
                { label: "Established", value: "2024" },
                { label: "Commissioner", value: "Dr. Helen Adeniyi Aderibigbe" },
                { label: "Headquarters", value: "Kogi State Secretariat, Lokoja" },
                { label: "Directorates", value: "6 Operational Directorates" },
                { label: "State Plan", value: "Kogi Development Plan 2024–2056" },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between items-start border-b border-divider pb-4 last:border-0 last:pb-0">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-dark">{label}</span>
                  <span className="text-sm font-medium text-ink text-right max-w-[60%]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sub-pages grid */}
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-6">EXPLORE</p>
          <div className="grid sm:grid-cols-3 gap-5">
            {subPages.map(({ label, href, icon: Icon, desc }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col gap-4 p-6 bg-white border border-divider rounded-sm hover:border-primary transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary-pale text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5"/>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-ink mb-1 group-hover:text-primary transition-colors">{label}</h3>
                  <p className="text-xs text-muted-dark leading-relaxed">{desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-auto">
                  Learn more <ArrowRight className="h-3.5 w-3.5"/>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
