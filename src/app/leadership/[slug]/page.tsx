"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PatternSection } from "@/components/ui";
import { HexCircuitPattern } from "@/components/patterns";
import { getLeadershipProfileBySlug, LeadershipProfile } from "@/lib/cms";
import { ArrowLeft, Mail, Globe, Linkedin, Twitter } from "lucide-react";

export default function LeadershipProfileDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const [profile, setProfile] = useState<LeadershipProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (slug) {
        const data = await getLeadershipProfileBySlug(slug);
        setProfile(data || null);
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted animate-pulse">Loading profile detail...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
        <h2 className="text-2xl font-bold text-ink mb-2">Profile Not Found</h2>
        <p className="text-muted mb-6">The requested leadership profile does not exist.</p>
        <Link href="/leadership" className="text-primary hover:underline">
          Return to directory
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Visual Banner */}
      <PatternSection className="bg-primary py-12 border-b border-border" patternOpacity={0.05}>
        <div className="mx-auto max-w-7xl px-4">
          <Link href="/leadership" className="inline-flex items-center gap-2 text-sm text-white/80 hover:underline mb-6 font-semibold">
            <ArrowLeft className="h-4 w-4" /> Back to Directory
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="h-24 w-24 rounded-full bg-white dark:bg-ink-2 border-2 border-primary flex items-center justify-center font-bold text-2xl text-primary shadow-md shrink-0">
              {profile.name
                .split(" ")
                .filter((n) => !n.includes("."))
                .map((n) => n[0])
                .join("")}
            </div>
            <div className="text-center md:text-left space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{profile.name}</h1>
              <p className="text-lg font-semibold text-accent-light uppercase tracking-wider">{profile.position}</p>
            </div>
          </div>
        </div>
      </PatternSection>

      {/* Biography Section */}
      <section className="py-16 bg-background flex-1">
        <div className="mx-auto max-w-3xl px-4">
          <div className="rounded-3xl border border-border bg-surface p-8 md:p-12 space-y-8 relative overflow-hidden">
            <HexCircuitPattern color="var(--color-primary)" opacity={0.02} scale={1.1} />
            <div className="relative z-10 space-y-6">
              <h2 className="text-xl font-bold text-ink border-b border-border pb-3">Biography</h2>
              <p className="text-sm md:text-base text-ink-2 leading-relaxed whitespace-pre-line">{profile.bio}</p>
            </div>

            {/* Contacts & Social links */}
            <div className="relative z-10 pt-8 border-t border-border space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">Official Channels</h3>
              <div className="flex flex-wrap gap-6 text-sm">
                {profile.email && (
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-muted hover:text-primary transition-colors">
                    <Mail className="h-4 w-4" /> {profile.email}
                  </a>
                )}
                {profile.socialLinks?.linkedin && (
                  <a href={profile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted hover:text-primary transition-colors">
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                )}
                {profile.socialLinks?.twitter && (
                  <a href={profile.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted hover:text-primary transition-colors">
                    <Twitter className="h-4 w-4" /> Twitter
                  </a>
                )}
                {!profile.email && !profile.socialLinks && (
                  <span className="text-muted/60">Contact coordinates are managed internally.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
