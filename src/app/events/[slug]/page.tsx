"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PatternSection, PatternButton } from "@/components/ui";
import { HexCircuitPattern } from "@/components/patterns";
import { getEventBySlug, Event as CMSEvent } from "@/lib/cms";
import { ArrowLeft, Calendar, MapPin, CheckCircle2 } from "lucide-react";

export default function EventDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const [event, setEvent] = useState<CMSEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    async function load() {
      if (slug) {
        const data = await getEventBySlug(slug);
        setEvent(data || null);
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted animate-pulse">Loading event...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
        <h2 className="text-2xl font-bold text-ink mb-2">Event Not Found</h2>
        <p className="text-muted mb-6">The requested event has passed or been removed.</p>
        <Link href="/events" className="text-primary hover:underline">
          Return to calendar
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Event Header Banner */}
      <PatternSection className="bg-primary py-16 border-b border-border" patternOpacity={0.05}>
        <div className="mx-auto max-w-4xl px-4">
          <Link href="/events" className="inline-flex items-center gap-2 text-sm text-white/80 hover:underline mb-6 font-semibold">
            <ArrowLeft className="h-4 w-4" /> Back to Calendar
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-3">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/15 text-white border border-white/20">
                Ecosystem Calendar: {event.status}
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {event.title}
              </h1>
            </div>
            {event.status === "upcoming" && !registered && (
              <PatternButton variant="primary" size="md" onClick={() => setRegistered(true)}>
                Register Online
              </PatternButton>
            )}
          </div>
        </div>
      </PatternSection>

      {/* Event Details */}
      <section className="py-16 bg-background flex-1">
        <div className="mx-auto max-w-3xl px-4">
          <div className="rounded-3xl border border-border bg-surface p-8 md:p-12 space-y-8 relative overflow-hidden">
            <HexCircuitPattern color="var(--color-primary)" opacity={0.015} scale={1.2} />
            
            {/* Success state */}
            {registered && (
              <div className="p-6 rounded-2xl bg-primary-pale/50 dark:bg-primary/10 border border-primary-pale/80 text-center space-y-2 relative z-10 animate-fadeIn">
                <CheckCircle2 className="h-8 w-8 text-primary mx-auto" />
                <h3 className="font-bold text-primary">Registration Successful!</h3>
                <p className="text-xs text-muted leading-relaxed">
                  We have registered your details for this event. Check your official email address for event updates and entry passes.
                </p>
              </div>
            )}

            <div className="space-y-4 relative z-10">
              <h2 className="text-xl font-bold text-ink border-b border-border pb-2">Description</h2>
              <p className="text-sm md:text-base text-ink-2 leading-relaxed">{event.description}</p>
            </div>

            <div className="pt-6 border-t border-border space-y-3 relative z-10">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Logistics</h3>
              <div className="grid gap-4 sm:grid-cols-2 text-sm text-muted">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-bold text-ink text-xs">Date &amp; Time</p>
                    <p>{new Date(event.startDate).toLocaleString("en-NG", { dateStyle: "long", timeStyle: "short" })}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-bold text-ink text-xs">Location</p>
                    <p>{event.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
