import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Mandate", description: "The statutory mandate of the Kogi State Ministry of Innovation, Science and Technology." };

const MANDATES = [
  "Formulate, implement, and coordinate policies for science, technology, and innovation in Kogi State.",
  "Establish and manage technology incubation centres, science parks, and innovation hubs.",
  "Facilitate research and development activities in collaboration with academic and research institutions.",
  "Promote the commercialisation of research findings and indigenous technologies.",
  "Develop and implement digital government services in partnership with relevant MDAs.",
  "Coordinate the state's participation in national and international science and technology programmes.",
  "Regulate and supervise technology-related activities within the state in accordance with applicable laws.",
  "Promote STEM education and build a technology-ready workforce for Kogi State.",
  "Establish partnerships with the private sector, development partners, and diaspora networks for tech investment.",
  "Advise the Kogi State Government on emerging technologies and their application for public good.",
];

export default function MandatePage() {
  return (
    <div>
      <div className="relative bg-primary overflow-hidden py-14 px-6">
        <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ opacity: 0.05 }}>
          <defs><pattern id="m-ist" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <polygon points="50,12 63,19 63,35 50,42 37,35 37,19" fill="none" stroke="white" strokeWidth="0.8"/>
          </pattern></defs><rect width="100%" height="100%" fill="url(#m-ist)"/>
        </svg>
        <div className="relative z-10 mx-auto max-w-3xl">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-4 flex-wrap">
            <Link href="/" className="hover:text-white/80">Home</Link><ChevronRight className="h-3 w-3"/>
            <Link href="/about" className="hover:text-white/80">About</Link><ChevronRight className="h-3 w-3"/>
            <span className="text-white/80">Mandate</span>
          </nav>
          <h1 className="text-3xl font-bold text-white mb-2">Our Mandate</h1>
          <p className="text-sm text-white/70 max-w-lg">The statutory functions and responsibilities of the Ministry as conferred by the Kogi State Government.</p>
        </div>
      </div>
      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-3xl px-6">
          <div className="bg-white border border-divider rounded-sm p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-6">STATUTORY FUNCTIONS</p>
            <ol className="space-y-4">
              {MANDATES.map((item, i) => (
                <li key={i} className="flex gap-4 text-sm text-ink leading-relaxed">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-primary text-white text-xs font-bold mt-0.5">{i + 1}</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-6 bg-primary-pale border border-primary/20 rounded-sm p-5">
            <p className="text-xs text-ink leading-relaxed">
              <span className="font-semibold">Legal basis:</span> These functions are derived from the Kogi State Ministry Law and the enabling executive order establishing the Ministry of Innovation, Science and Technology under the Kogi State Development Plan 2024–2056.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
