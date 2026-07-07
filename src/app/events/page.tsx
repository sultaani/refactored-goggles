import React from "react";
import Link from "next/link";
import { getEvents } from "@/lib/cms";
import { ChevronRight, MapPin, Clock, CalendarDays } from "lucide-react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past events from the Kogi State Ministry of Innovation, Science and Technology.",
};
export const revalidate = 300;

export default async function EventsPage() {
  const all = await getEvents();
  const upcoming = all.filter((e) => e.status === "upcoming");
  const past = all.filter((e) => e.status === "past").slice(0, 6);

  return (
    <div>
      <PageHeader title="Events" subtitle="Conferences, workshops, stakeholder forums, and ministry programmes." />

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6">
          {/* Upcoming */}
          <div className="mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">UPCOMING</p>
            <h2 className="text-xl font-bold text-ink mb-6">Upcoming Events</h2>
            {upcoming.length === 0 ? (
              <div className="bg-white border border-divider rounded-sm p-8 text-center text-muted-dark text-sm">
                No upcoming events at this time. Check back soon.
              </div>
            ) : (
              <div className="space-y-4">
                {upcoming.map((event) => (
                  <Link key={event.id} href={`/events/${event.slug}`}
                    className="group flex gap-6 bg-white border border-divider rounded-sm p-5 hover:border-primary transition-colors"
                  >
                    {/* Date block */}
                    <div className="flex flex-col items-center justify-center bg-primary text-white rounded-sm px-4 py-3 shrink-0 min-w-[64px] text-center">
                      <span className="text-2xl font-bold leading-none">{new Date(event.startDate).getDate()}</span>
                      <span className="text-[11px] font-semibold uppercase mt-0.5 opacity-80">
                        {new Date(event.startDate).toLocaleDateString("en-NG", { month: "short" })}
                      </span>
                      <span className="text-[10px] opacity-60">{new Date(event.startDate).getFullYear()}</span>
                    </div>
                    <div className="flex flex-col justify-center gap-1.5 min-w-0">
                      <h3 className="text-sm font-semibold text-ink group-hover:text-primary transition-colors">{event.title}</h3>
                      <div className="flex flex-wrap gap-4 text-[11px] text-muted-dark">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3"/>{event.location}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3"/>
                          {new Date(event.startDate).toLocaleTimeString("en-NG", { hour: "2-digit", minute: "2-digit" })}
                        </span>
                        {event.category && (
                          <span className="bg-primary-pale text-primary px-2 py-0.5 rounded-sm font-semibold uppercase tracking-wide">{event.category}</span>
                        )}
                      </div>
                      {event.description && <p className="text-xs text-muted-dark line-clamp-1 leading-relaxed mt-0.5">{event.description}</p>}
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-dark group-hover:text-primary transition-colors self-center ml-auto shrink-0"/>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Past */}
          {past.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-dark mb-2">ARCHIVE</p>
              <h2 className="text-xl font-bold text-ink mb-6">Past Events</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {past.map((event) => (
                  <div key={event.id} className="bg-white border border-divider rounded-sm p-5 opacity-80">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="flex flex-col items-center justify-center bg-muted-dark/10 text-muted-dark rounded-sm px-3 py-2 shrink-0 text-center min-w-[48px]">
                        <span className="text-lg font-bold leading-none">{new Date(event.startDate).getDate()}</span>
                        <span className="text-[10px] font-semibold uppercase opacity-80">{new Date(event.startDate).toLocaleDateString("en-NG", { month: "short" })}</span>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-ink leading-snug">{event.title}</h3>
                        <p className="text-[11px] text-muted-dark mt-0.5 flex items-center gap-1"><MapPin className="h-3 w-3"/>{event.location}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-muted-dark uppercase tracking-wide bg-divider px-2 py-0.5 rounded-sm">Past</span>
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
