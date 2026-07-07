import React from "react";
import Link from "next/link";
import { ChevronRight, Image as ImageIcon } from "lucide-react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo and media gallery of the Kogi State Ministry of Innovation, Science and Technology.",
};

const PLACEHOLDER_ITEMS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  caption: [
    "Commissioner at Kogi Tech Summit 2024",
    "Innovation Hub Launch, Lokoja",
    "STEM Workshop — Secondary Schools Programme",
    "Signing Ceremony with NASRDA",
    "Digital Skills Bootcamp, Kabba",
    "ICT Infrastructure Tour",
    "Stakeholders' Roundtable — Tech Policy Review",
    "Startup Demo Day — Confluence University",
    "Governor's Address at Tech Fair",
    "Research Lab Commissioning",
    "International Partnership Meeting",
    "Youth Coding Competition",
  ][i] || `Gallery image ${i + 1}`,
  category: ["Event", "Program", "Workshop", "Partnership"][i % 4],
}));

const CATS = ["All", "Event", "Program", "Workshop", "Partnership"];

export default function GalleryPage({ searchParams }: { searchParams: { category?: string } }) {
  const { category } = searchParams;
  const filtered = category && category !== "All"
    ? PLACEHOLDER_ITEMS.filter((p) => p.category === category)
    : PLACEHOLDER_ITEMS;

  return (
    <div>
      <PageHeader title="Photo Gallery" subtitle="Visual archive of ministry events, programs, and activities." />

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATS.map((cat) => (
              <Link key={cat} href={cat === "All" ? "/gallery" : `/gallery?category=${cat}`}
                className={`px-4 py-1.5 text-xs font-semibold rounded-sm border transition-colors
                  ${(!category && cat === "All") || category === cat
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-muted-dark border-divider hover:border-primary hover:text-primary"}`}
              >{cat}</Link>
            ))}
          </div>

          {/* Notice */}
          <div className="mb-6 bg-primary-pale border border-accent/20 rounded-sm px-5 py-3 flex items-center gap-3">
            <ImageIcon className="h-4 w-4 text-accent shrink-0"/>
            <p className="text-xs text-ink">
              <span className="font-semibold">Media pending:</span> Actual ministry photos will be uploaded here.
              Connect Cloudinary or upload images to the CMS to populate this gallery.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((item) => (
              <div key={item.id} className="group relative bg-primary-pale border border-divider rounded-sm overflow-hidden aspect-[4/3] flex flex-col items-center justify-center hover:border-primary transition-colors cursor-pointer">
                {/* Pattern placeholder */}
                <svg viewBox="0 0 80 60" className="h-10 w-10 text-primary opacity-20 mb-2">
                  <polygon points="40,5 52,12 52,26 40,33 28,26 28,12" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                  <polygon points="40,12 48,17 48,23 40,27 32,23 32,17" fill="none" stroke="currentColor" strokeWidth="1"/>
                </svg>
                <div className="absolute bottom-0 left-0 right-0 bg-primary/90 p-2 translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="text-[10px] text-white font-medium leading-tight">{item.caption}</p>
                  <p className="text-[9px] text-white/60 mt-0.5 uppercase tracking-wide">{item.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
