"use client";

import React from "react";
import Link from "next/link";
import { PatternSection } from "@/components/ui";
import { HexCircuitPattern } from "@/components/patterns";
import { ArrowLeft, ExternalLink, Briefcase } from "lucide-react";

export default function StartupsPage() {
  const startups = [
    {
      name: "Confluence Agritech Solutions",
      sector: "Agricultural Tech",
      founder: "Adebayo Ibrahim",
      desc: "Deploying drone imagery sensors and soil analyzer hardware tools to farmers around Lokoja and Anyigba.",
      location: "Incubator Center, Lokoja"
    },
    {
      name: "KogiPay Technologies",
      sector: "Fintech & Payments",
      founder: "Amara Okeke",
      desc: "Providing local micro-savings ledger wallets and POS processing networks for rural market associations.",
      location: "Incubator Center, Okene"
    },
    {
      name: "Confluence Cyber Defense",
      sector: "Cybersecurity Services",
      founder: "Yusuf Usman",
      desc: "Offering data penetration testing audits and localized server defense applications for regional enterprises.",
      location: "Incubator Center, Lokoja"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PatternSection className="bg-primary py-16 border-b border-border" patternOpacity={0.05}>
        <div className="mx-auto max-w-7xl px-4">
          <Link href="/innovation-hub" className="inline-flex items-center gap-2 text-sm text-white/80 hover:underline mb-4 font-semibold">
            <ArrowLeft className="h-4 w-4" /> Back to Innovation Hub
          </Link>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Incubated Startups Directory</h1>
          <p className="mt-4 text-lg text-white/80 max-w-2xl">
            Explore the local technology companies founded and nurtured inside the Confluence Startup Incubators.
          </p>
        </div>
      </PatternSection>

      <section className="py-16 bg-background flex-1">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {startups.map((st, index) => (
              <div
                key={index}
                className="p-6 rounded-3xl border border-border bg-surface flex flex-col justify-between hover:shadow-md transition-all duration-300 group hover:border-primary/30 relative overflow-hidden"
              >
                <HexCircuitPattern color="var(--color-primary)" opacity={0.015} scale={0.7} />
                <div className="space-y-4 relative z-10">
                  <div className="flex justify-between items-start">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary-pale text-primary">
                      {st.sector}
                    </span>
                    <Briefcase className="h-5 w-5 text-muted/50 group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-ink group-hover:text-primary transition-colors">{st.name}</h3>
                    <p className="text-xs text-muted">Founder: {st.founder}</p>
                  </div>
                  <p className="text-xs md:text-sm text-muted leading-relaxed">{st.desc}</p>
                </div>
                <div className="pt-4 border-t border-border mt-6 relative z-10 flex justify-between items-center text-xs text-muted">
                  <span>{st.location}</span>
                  <span className="flex items-center gap-1 font-semibold text-primary hover:underline cursor-pointer">
                    Visit Site <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
