import React from "react";
import Link from "next/link";
import Image from "next/image";
import { getNewsArticles, getEvents, getPrograms } from "@/lib/cms";
import NewsletterForm from "@/components/NewsletterForm";
import HeroCarousel from "@/components/HeroCarousel";
import LeadershipSection from "@/components/LeadershipSection";
import {
  ArrowRight,
  Download,
  Users,
  FileText,
  Phone,
  ChevronRight,
  MapPin,
  Clock,
} from "lucide-react";

export const revalidate = 60;

function ISTPattern({ color = "currentColor", opacity = 0.045 }: { color?: string; opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      role="presentation"
      className="absolute inset-0 w-full h-full pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      style={{ opacity }}
    >
      <defs>
        <pattern id="ist-pg" x="0" y="0" width="160" height="160" patternUnits="userSpaceOnUse">
          <polygon points="80,20 104,34 104,62 80,76 56,62 56,34" fill="none" stroke={color} strokeWidth="0.9" />
          <polygon points="80,32 98,42 98,62 80,72 62,62 62,42" fill="none" stroke={color} strokeWidth="0.6" />
          <polygon points="80,44 92,51 92,65 80,72 68,65 68,51" fill="none" stroke={color} strokeWidth="0.4" />
          <line x1="80" y1="20" x2="80" y2="4" stroke={color} strokeWidth="0.6" />
          <line x1="104" y1="34" x2="118" y2="26" stroke={color} strokeWidth="0.6" />
          <line x1="104" y1="62" x2="118" y2="70" stroke={color} strokeWidth="0.6" />
          <line x1="80" y1="76" x2="80" y2="92" stroke={color} strokeWidth="0.6" />
          <line x1="56" y1="62" x2="42" y2="70" stroke={color} strokeWidth="0.6" />
          <line x1="56" y1="34" x2="42" y2="26" stroke={color} strokeWidth="0.6" />
          <circle cx="80" cy="4" r="2.5" fill={color} />
          <circle cx="118" cy="26" r="2.5" fill={color} />
          <circle cx="118" cy="70" r="2.5" fill={color} />
          <circle cx="80" cy="92" r="2.5" fill={color} />
          <circle cx="42" cy="70" r="2.5" fill={color} />
          <circle cx="42" cy="26" r="2.5" fill={color} />
          <line x1="0" y1="8" x2="160" y2="8" stroke={color} strokeWidth="0.4" strokeDasharray="6 5" />
          <line x1="0" y1="152" x2="160" y2="152" stroke={color} strokeWidth="0.4" strokeDasharray="6 5" />
          <line x1="8" y1="0" x2="8" y2="160" stroke={color} strokeWidth="0.4" strokeDasharray="6 5" />
          <line x1="152" y1="0" x2="152" y2="160" stroke={color} strokeWidth="0.4" strokeDasharray="6 5" />
          <circle cx="20" cy="8" r="1.2" fill={color} />
          <circle cx="50" cy="8" r="1.2" fill={color} />
          <circle cx="110" cy="8" r="1.2" fill={color} />
          <circle cx="140" cy="8" r="1.2" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#ist-pg)" />
    </svg>
  );
}

export default async function HomePage() {
  const [allNews, allEvents, allPrograms] = await Promise.all([
    getNewsArticles(),
    getEvents(),
    getPrograms(),
  ]);

  const news = allNews.slice(0, 3);
  const events = allEvents.filter((e) => e.status === "upcoming").slice(0, 4);
  const spotlight = allPrograms[0];

  const quickActions = [
    { label: "Apply for Grant", href: "/innovation-hub/grants", icon: FileText },
    { label: "Download Policy", href: "/resources", icon: Download },
    { label: "View Programs", href: "/innovation-hub/programs", icon: Users },
    { label: "Contact Ministry", href: "/contact", icon: Phone },
  ];

  const partners = [
    "NASRDA", "Kogi State University", "Kabba ICT Centre",
    "NISS", "Federal Ministry of S&T", "Confluence University",
  ];

  return (
    <div className="flex flex-col min-h-screen bg-bg-light">

      {/* ════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════ */}
      <section className="relative w-full">
        <HeroCarousel />
      </section>

      {/* ════════════════════════════════════════
          2. QUICK ACTIONS
      ════════════════════════════════════════ */}
      <section className="bg-white border-b border-divider relative z-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-divider">
            {quickActions.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                className="flex flex-col sm:flex-row items-center sm:items-center gap-3 px-6 py-5 text-center sm:text-left hover:bg-bg-light transition-colors group"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary-pale text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-sm font-semibold text-ink group-hover:text-primary transition-colors leading-tight">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          3. LEADERSHIP SECTION (Reference Match)
      ════════════════════════════════════════ */}
      <LeadershipSection />

      {/* ════════════════════════════════════════
          4. LATEST NEWS
      ════════════════════════════════════════ */}
      <section className="py-16 bg-bg-light">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">LATEST NEWS</p>
              <h2 className="text-2xl font-bold text-ink">News &amp; Announcements</h2>
            </div>
            <Link href="/news" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              View all news <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {news.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-divider rounded-sm flex flex-col hover:border-l-[3px] hover:border-l-primary transition-all group"
              >
                <div className="h-40 bg-primary-pale flex items-center justify-center overflow-hidden">
                  <div className="text-primary opacity-20">
                    <svg viewBox="0 0 80 80" className="h-16 w-16">
                      <rect width="80" height="80" fill="none"/>
                      <polygon points="40,10 52,17 52,31 40,38 28,31 28,17" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                      <polygon points="40,18 48,23 48,33 40,38 32,33 32,23" fill="none" stroke="currentColor" strokeWidth="1"/>
                    </svg>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1 gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary-pale px-2 py-0.5 rounded-sm">
                      {item.category}
                    </span>
                    <span className="text-[11px] text-muted-dark">
                      {new Date(item.publishedAt).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                  </div>
                  <h3 className="font-semibold text-sm text-ink leading-snug group-hover:text-primary transition-colors">
                    <Link href={`/news/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="text-xs text-muted-dark line-clamp-2 flex-1 leading-relaxed">{item.summary}</p>
                  <Link
                    href={`/news/${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-auto"
                  >
                    Read more <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 sm:hidden text-center">
            <Link href="/news" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
              View all news <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          4. UPCOMING EVENTS
      ════════════════════════════════════════ */}
      <section className="py-16 bg-white border-y border-divider">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">CALENDAR</p>
              <h2 className="text-2xl font-bold text-ink">Upcoming Events</h2>
            </div>
            <Link href="/events" className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              All events <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {events.length === 0 && (
              <p className="text-sm text-muted-dark col-span-2">No upcoming events scheduled.</p>
            )}
            {events.map((event) => (
              <Link
                key={event.id}
                href={`/events/${event.slug}`}
                className="flex gap-4 p-5 bg-bg-light border border-divider rounded-sm hover:border-primary transition-colors group"
              >
                <div className="flex flex-col items-center justify-center bg-primary text-white rounded-sm px-3 py-2 shrink-0 min-w-[52px]">
                  <span className="text-lg font-bold leading-none">
                    {new Date(event.startDate).getDate()}
                  </span>
                  <span className="text-[10px] font-semibold uppercase opacity-80">
                    {new Date(event.startDate).toLocaleDateString("en-NG", { month: "short" })}
                  </span>
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <h3 className="font-semibold text-sm text-ink leading-snug group-hover:text-primary transition-colors truncate">
                    {event.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 text-[11px] text-muted-dark">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{event.location}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(event.startDate).toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          5. INNOVATION SPOTLIGHT
      ════════════════════════════════════════ */}
      {spotlight && (
        <section className="relative py-16 overflow-hidden bg-primary">
          <ISTPattern color="#ffffff" opacity={0.06} />
          <div className="relative z-10 mx-auto max-w-7xl px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-2">INNOVATION SPOTLIGHT</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">{spotlight.title}</h2>
                <p className="text-sm text-white/75 leading-relaxed mb-6">{spotlight.overview}</p>
                <div className="flex flex-wrap gap-4 text-xs text-white/60 mb-8">
                  <span className="bg-white/10 px-3 py-1.5 rounded-sm font-medium uppercase tracking-wide">
                    Status: {spotlight.status.toUpperCase()}
                  </span>
                </div>
                <Link
                  href={`/innovation-hub/programs/${spotlight.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary text-sm font-semibold rounded-sm hover:bg-bg-light transition-colors"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="hidden md:block">
                <div className="bg-white/10 border border-white/20 rounded-sm p-8 space-y-4">
                  {[
                    { label: "Eligibility", value: spotlight.eligibility },
                    { label: "Benefits", value: spotlight.benefits },
                  ].map(({ label, value }) => (
                    <div key={label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-white/50 mb-1">{label}</p>
                      <p className="text-sm text-white/85 leading-relaxed">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════
          6. PARTNERS
      ════════════════════════════════════════ */}
      <section className="py-10 bg-white border-b border-divider">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-dark text-center mb-6">
            Our Partners &amp; Collaborators
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {partners.map((name) => (
              <div
                key={name}
                className="px-5 py-2.5 border border-divider rounded-sm text-xs font-semibold text-muted-dark uppercase tracking-wide grayscale hover:grayscale-0 hover:text-primary hover:border-primary transition-all"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          7. NEWSLETTER SIGNUP
      ════════════════════════════════════════ */}
      <section className="py-14 bg-bg-light">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">STAY UPDATED</p>
          <h2 className="text-2xl font-bold text-ink mb-3">Subscribe to Our Newsletter</h2>
          <p className="text-sm text-muted-dark mb-6">
            Receive official ministry updates, policy releases, and innovation news directly in your inbox.
          </p>
          <NewsletterForm />
          <p className="text-xs text-muted-dark mt-3">No spam. Unsubscribe at any time.</p>
        </div>
      </section>

    </div>
  );
}
