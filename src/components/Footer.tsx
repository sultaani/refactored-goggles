import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const FOOTER_LINKS = [
  {
    heading: "About",
    links: [
      { label: "Mandate", href: "/about/mandate" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "Org Structure", href: "/about/structure" },
      { label: "Leadership", href: "/leadership" },
    ],
  },
  {
    heading: "Programs",
    links: [
      { label: "Innovation Hub", href: "/innovation-hub" },
      { label: "Grants", href: "/innovation-hub/grants" },
      { label: "Startups", href: "/innovation-hub/startups" },
      { label: "Science & Research", href: "/science-research" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Digital Services", href: "/digital-services" },
      { label: "Resources", href: "/resources" },
      { label: "Events", href: "/events" },
      { label: "Press Releases", href: "/press-releases" },
    ],
  },
  {
    heading: "Media",
    links: [
      { label: "News", href: "/news" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-primary text-white/80">
      {/* IST band */}
      <div className="border-t-4 border-accent" />

      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <Image src="/images/kmist-logo.png" alt="KGMIST" width={44} height={44} className="object-contain rounded-full" style={{ width: 44, height: 44 }} />
              <div>
                <p className="text-sm font-bold text-white leading-tight">Kogi State Ministry</p>
                <p className="text-xs text-white/60 leading-tight">of Innovation, Science &amp; Technology</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-white/60 max-w-xs">
              The Kogi State Ministry of Innovation, Science and Technology drives technology-led
              development through innovation ecosystems, research, and digital public services.
            </p>
            <address className="not-italic space-y-2 text-xs text-white/60">
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-accent-light" />
                Kogi State Secretariat, Lokoja, Kogi State, Nigeria
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-accent-light" />
                <a href="tel:+2340000000000" className="hover:text-white transition-colors">+234 000 000 0000</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-accent-light" />
                <a href="mailto:info@kgmist.kg.gov.ng" className="hover:text-white transition-colors">info@kgmist.kg.gov.ng</a>
              </p>
            </address>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <p className="text-xs font-bold uppercase tracking-widest text-white mb-4">{col.heading}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-xs text-white/60 hover:text-white transition-colors leading-relaxed">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] text-white/40">
            © {year} Kogi State Ministry of Innovation, Science &amp; Technology. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-white/40">
            <Link href="/sitemap.xml" className="hover:text-white/70 flex items-center gap-1 transition-colors">
              Sitemap <ExternalLink className="h-3 w-3" />
            </Link>
            <span>|</span>
            <span>A Kogi State Government Initiative</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
