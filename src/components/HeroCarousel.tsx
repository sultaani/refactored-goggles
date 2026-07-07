import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroCarousel() {
  return (
    <div className="relative w-full overflow-hidden" style={{ minHeight: "500px", height: "70vh" }}>
      {/* Hero Image — no colour overlay, no gradient */}
      <Image
        src="/hero_science_lab_1781527742872.png"
        alt="Kogi State Ministry of Innovation, Science and Technology"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Minimal dark scrim — just enough for text legibility */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/80 mb-3">
            Kogi State Development Plan 2024–2056
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5 drop-shadow-md">
            Driving Innovation &amp; Technology in Kogi State
          </h1>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl drop-shadow">
            The Ministry of Innovation, Science and Technology is committed to building
            a modern, technology-led economy that empowers every Kogi citizen.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-ink text-sm font-semibold rounded-sm hover:bg-bg-light transition-colors shadow-md"
            >
              About the Ministry <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/innovation-hub/programs"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-white text-white text-sm font-semibold rounded-sm hover:bg-white hover:text-ink transition-colors shadow-md"
            >
              View Programs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
