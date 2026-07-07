import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getLeadershipProfiles } from "@/lib/cms";
import { ChevronRight, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Leadership",
  description: "Meet the leadership team of the Kogi State Ministry of Innovation, Science and Technology.",
};
export const revalidate = 300;

function ISTPattern() {
  return (
    <svg aria-hidden="true" role="presentation" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ opacity: 0.05 }}>
      <defs>
        <pattern id="lead-ist" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
          <polygon points="60,15 76,24 76,42 60,51 44,42 44,24" fill="none" stroke="white" strokeWidth="0.8"/>
          <circle cx="60" cy="8" r="2" fill="white"/>
          <line x1="60" y1="15" x2="60" y2="8" stroke="white" strokeWidth="0.6"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lead-ist)"/>
    </svg>
  );
}

export default async function LeadershipPage() {
  const profiles = await getLeadershipProfiles();
  const commissioner = profiles.find((p) => p.tier === "political");
  const directors = profiles.filter((p) => p.tier === "senior-management");
  const others = profiles.filter((p) => !["political", "senior-management"].includes(p.tier ?? ""));

  return (
    <div>
      <PageHeader title="Our Leadership" subtitle="The ministry is led by distinguished professionals committed to advancing Kogi State's innovation and technology agenda." />

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6">

          {/* Commissioner spotlight */}
          {commissioner && (
            <div className="mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-6">POLITICAL LEADERSHIP</p>
              <div className="bg-white border border-divider rounded-sm overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-64 bg-primary-pale flex items-end justify-center p-6 shrink-0">
                  <div className="w-40 h-48 rounded-sm overflow-hidden bg-primary/10">
                    <Image
                      src="/images/Helen.png"
                      alt={commissioner.name}
                      width={160}
                      height={192}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">{commissioner.position}</p>
                  <h2 className="text-2xl font-bold text-ink mb-3">{commissioner.name}</h2>
                  <p className="text-sm text-muted-dark leading-relaxed mb-5 max-w-2xl">{commissioner.bio}</p>
                  <div className="flex flex-wrap gap-3">
                    {commissioner.email && (
                      <a href={`mailto:${commissioner.email}`} className="inline-flex items-center gap-1.5 text-xs font-medium text-primary border border-primary px-3 py-1.5 rounded-sm hover:bg-primary hover:text-white transition-colors">
                        <Mail className="h-3.5 w-3.5"/> {commissioner.email}
                      </a>
                    )}
                    {commissioner.phone && (
                      <a href={`tel:${commissioner.phone}`} className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-dark border border-divider px-3 py-1.5 rounded-sm hover:border-primary hover:text-primary transition-colors">
                        <Phone className="h-3.5 w-3.5"/> {commissioner.phone}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Senior management */}
          {directors.length > 0 && (
            <div className="mb-14">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-6">SENIOR MANAGEMENT</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {directors.map((p) => (
                  <div key={p.id} className="bg-white border border-divider rounded-sm p-5 flex gap-4 hover:border-primary transition-colors">
                    <div className="w-14 h-14 rounded-sm bg-primary-pale flex items-center justify-center shrink-0 text-primary font-bold text-lg">
                      {p.name.split(" ").map((n: string) => n[0] ?? "").slice(0, 2).join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-primary mb-0.5">{p.position}</p>
                      <p className="text-sm font-semibold text-ink leading-snug">{p.name}</p>
                      {p.email && (
                        <a href={`mailto:${p.email}`} className="text-xs text-muted-dark hover:text-primary transition-colors mt-1 block truncate">{p.email}</a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Others */}
          {others.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-6">DIRECTORATE HEADS</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {others.map((p) => (
                  <div key={p.id} className="bg-white border border-divider rounded-sm p-4 text-center hover:border-primary transition-colors">
                    <div className="w-12 h-12 rounded-full bg-primary-pale text-primary flex items-center justify-center mx-auto mb-3 font-bold">
                      {p.name.split(" ").map((n: string) => n[0] ?? "").slice(0, 2).join("")}
                    </div>
                    <p className="text-sm font-semibold text-ink leading-snug">{p.name}</p>
                    <p className="text-[11px] text-muted-dark mt-0.5">{p.position}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
