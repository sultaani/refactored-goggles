import React from "react";
import Link from "next/link";
import { ChevronRight, Eye, Target, Compass } from "lucide-react";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Vision & Mission", description: "The vision, mission, and core values of the Kogi State Ministry of Innovation, Science and Technology." };

const VALUES = [
  { label: "Innovation", desc: "We champion new ideas and transformative solutions that address Kogi State's development challenges." },
  { label: "Integrity", desc: "We operate with transparency, accountability, and the highest ethical standards in all our engagements." },
  { label: "Inclusivity", desc: "We ensure that technology benefits reach every community — urban or rural, young or old." },
  { label: "Excellence", desc: "We pursue world-class standards in science, technology, and public service delivery." },
  { label: "Collaboration", desc: "We build strong partnerships with government, private sector, academia, and civil society." },
];

export default function VisionMissionPage() {
  return (
    <div>
      <div className="relative bg-primary overflow-hidden py-14 px-6">
        <svg aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ opacity: 0.05 }}>
          <defs><pattern id="vm-ist" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <polygon points="50,12 63,19 63,35 50,42 37,35 37,19" fill="none" stroke="white" strokeWidth="0.8"/>
          </pattern></defs><rect width="100%" height="100%" fill="url(#vm-ist)"/>
        </svg>
        <div className="relative z-10 mx-auto max-w-3xl">
          <nav className="flex items-center gap-2 text-xs text-white/50 mb-4 flex-wrap">
            <Link href="/" className="hover:text-white/80">Home</Link><ChevronRight className="h-3 w-3"/>
            <Link href="/about" className="hover:text-white/80">About</Link><ChevronRight className="h-3 w-3"/>
            <span className="text-white/80">Vision &amp; Mission</span>
          </nav>
          <h1 className="text-3xl font-bold text-white mb-2">Vision &amp; Mission</h1>
          <p className="text-sm text-white/70">Our strategic direction and the principles that guide every ministry initiative.</p>
        </div>
      </div>
      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-3xl px-6 space-y-6">
          {[
            { icon: Eye, label: "Vision", content: "To make Kogi State a technology-enabled, innovation-driven state that delivers sustainable prosperity and improved quality of life for all its citizens by 2056." },
            { icon: Target, label: "Mission", content: "To formulate and implement policies that promote science, technology, and innovation; build a vibrant digital economy; and harness technology to improve governance and public service delivery across Kogi State." },
            { icon: Compass, label: "Strategic Objectives", content: null, items: [
              "Develop a world-class innovation ecosystem anchored in Lokoja as the state capital.",
              "Drive digital transformation of government services across all 21 LGAs.",
              "Build a technology-ready workforce through STEM education and skills development.",
              "Attract technology investment and establish Kogi as a competitive destination for tech businesses.",
              "Promote indigenous research and development with practical applications for state needs.",
            ]},
          ].map(({ icon: Icon, label, content, items }) => (
            <div key={label} className="bg-white border border-divider rounded-sm p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary-pale text-primary">
                  <Icon className="h-5 w-5"/>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary">{label}</p>
              </div>
              {content && <p className="text-sm text-ink leading-relaxed border-l-4 border-primary pl-4 italic">{content}</p>}
              {items && (
                <ul className="space-y-2.5">
                  {items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink leading-relaxed">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2"/>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Values */}
          <div className="bg-white border border-divider rounded-sm p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-6">CORE VALUES</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {VALUES.map(({ label, desc }) => (
                <div key={label} className="p-4 bg-bg-light border border-divider rounded-sm">
                  <p className="text-sm font-bold text-primary mb-1">{label}</p>
                  <p className="text-xs text-muted-dark leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
