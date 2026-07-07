import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Organisational Structure", description: "The organisational structure of the Kogi State Ministry of Innovation, Science and Technology." };

const DIRECTORATES = [
  { name: "Innovation & Entrepreneurship", units: ["Startup Support Unit", "Grants Administration", "Innovation Hub Management"] },
  { name: "Science & Research", units: ["Research Coordination", "Publications & Dissemination", "Academic Partnerships"] },
  { name: "Digital Services & e-Government", units: ["e-Services Development", "Cybersecurity", "Data Management"] },
  { name: "Policy, Planning & Statistics", units: ["Policy Development", "M&E Unit", "Statistics & Analytics"] },
  { name: "Finance & Administration", units: ["Budget & Finance", "Procurement", "HR & Admin"] },
  { name: "Public Affairs & Communications", units: ["Media Relations", "Website & Digital Comms", "Protocol"] },
];

export default function StructurePage() {
  return (
    <div>
      <div className="relative bg-primary overflow-hidden py-14 px-6">
        <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ opacity: 0.05 }}>
          <defs><pattern id="str-ist" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <polygon points="50,12 63,19 63,35 50,42 37,35 37,19" fill="none" stroke="white" strokeWidth="0.8"/>
          </pattern></defs><rect width="100%" height="100%" fill="url(#str-ist)"/>
        </svg>
        <div className="relative z-10 mx-auto max-w-7xl">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-4 flex-wrap">
            <Link href="/" className="hover:text-white/80">Home</Link><ChevronRight className="h-3 w-3"/>
            <Link href="/about" className="hover:text-white/80">About</Link><ChevronRight className="h-3 w-3"/>
            <span className="text-white/80">Structure</span>
          </nav>
          <h1 className="text-3xl font-bold text-white mb-2">Organisational Structure</h1>
          <p className="text-sm text-white/70 max-w-lg">How the ministry is organised to deliver on its mandate.</p>
        </div>
      </div>

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6">
          {/* Apex */}
          <div className="flex flex-col items-center mb-10">
            <div className="bg-primary text-white px-8 py-4 rounded-sm text-center shadow-md w-full max-w-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider opacity-70 mb-0.5">Political Head</p>
              <p className="text-sm font-bold">Honourable Commissioner</p>
            </div>
            <div className="w-px h-6 bg-primary/30"/>
            <div className="bg-white border border-primary text-ink px-8 py-4 rounded-sm text-center w-full max-w-xs">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-dark mb-0.5">Administrative Head</p>
              <p className="text-sm font-bold">Permanent Secretary</p>
            </div>
            <div className="w-px h-6 bg-primary/30"/>
            <div className="bg-white border border-divider text-ink px-8 py-3 rounded-sm text-center w-full max-w-xs">
              <p className="text-xs text-muted-dark">Directorates</p>
            </div>
          </div>

          {/* Directorates grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIRECTORATES.map((dir, i) => (
              <div key={i} className="bg-white border border-divider rounded-sm overflow-hidden hover:border-primary transition-colors">
                <div className="bg-primary-pale border-b border-divider px-5 py-3">
                  <p className="text-xs font-bold text-primary uppercase tracking-wide">Directorate {i + 1}</p>
                  <p className="text-sm font-semibold text-ink leading-snug mt-0.5">{dir.name}</p>
                </div>
                <ul className="px-5 py-4 space-y-2">
                  {dir.units.map((u) => (
                    <li key={u} className="flex items-center gap-2 text-xs text-muted-dark">
                      <span className="h-1 w-1 rounded-full bg-primary shrink-0"/>
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-8 text-xs text-muted-dark text-center">
            A detailed organogram (PDF) will be available for download once formally approved. Contact the ministry for interim enquiries.
          </p>
        </div>
      </div>
    </div>
  );
}
