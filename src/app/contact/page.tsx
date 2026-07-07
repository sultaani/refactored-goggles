"use client";
import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, CheckCircle, Send } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "", department: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // TODO: wire to /api/contact
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("success");
  };

  const DEPTS = ["Commissioner's Office", "Innovation Hub", "Science & Research", "Digital Services", "Press & Media", "General Enquiry"];
  const CONTACT_INFO = [
    { icon: MapPin, label: "Address", value: "Kogi State Secretariat\nLokoja, Kogi State, Nigeria", color: "text-primary" },
    { icon: Phone, label: "Phone", value: "+234 000 000 0000", href: "tel:+2340000000000", color: "text-primary" },
    { icon: Mail, label: "Email", value: "info@kgmist.kg.gov.ng", href: "mailto:info@kgmist.kg.gov.ng", color: "text-primary" },
    { icon: Clock, label: "Working Hours", value: "Monday – Friday\n8:00 AM – 5:00 PM", color: "text-primary" },
  ];

  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="Reach out to the ministry for enquiries, partnerships, or service requests."
      />

      <div className="bg-bg-light py-14">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-[1fr_2fr] gap-10">
          {/* Info panel */}
          <div className="space-y-5">
            {CONTACT_INFO.map(({ icon: Icon, label, value, href, color }) => (
              <div key={label} className="bg-white border border-divider rounded-sm p-5 flex gap-4">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary-pale ${color}`}>
                  <Icon className="h-5 w-5"/>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-dark mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-medium text-ink hover:text-primary transition-colors whitespace-pre-line">{value}</a>
                  ) : (
                    <p className="text-sm text-ink whitespace-pre-line leading-relaxed">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="bg-primary-pale border border-divider rounded-sm h-48 flex items-center justify-center">
              <div className="text-center text-primary/60">
                <MapPin className="h-8 w-8 mx-auto mb-2 opacity-50"/>
                <p className="text-xs font-medium">Map integration pending</p>
                <p className="text-[11px] text-muted-dark mt-1">Google Maps embed — configure API key</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-divider rounded-sm p-8">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                <CheckCircle className="h-12 w-12 text-primary"/>
                <h2 className="text-xl font-bold text-ink">Message Sent</h2>
                <p className="text-sm text-muted-dark max-w-xs">Thank you for reaching out. A member of our team will respond within 2–3 business days.</p>
                <button onClick={() => { setStatus("idle"); setForm({ name: "", email: "", phone: "", subject: "", message: "", department: "" }); }} className="mt-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-sm hover:bg-primary transition-colors">
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold text-ink mb-6">Send a Message</h2>
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">Full Name <span className="text-red-500">*</span></label>
                      <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Abubakar Ibrahim" className="w-full px-3 py-2.5 text-sm border border-divider rounded-sm bg-white text-ink placeholder-muted-dark focus:outline-none focus:border-primary"/>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">Email Address <span className="text-red-500">*</span></label>
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" className="w-full px-3 py-2.5 text-sm border border-divider rounded-sm bg-white text-ink placeholder-muted-dark focus:outline-none focus:border-primary"/>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">Phone Number</label>
                      <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+234 800 000 0000" className="w-full px-3 py-2.5 text-sm border border-divider rounded-sm bg-white text-ink placeholder-muted-dark focus:outline-none focus:border-primary"/>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink mb-1.5">Department</label>
                      <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="w-full px-3 py-2.5 text-sm border border-divider rounded-sm bg-white text-ink focus:outline-none focus:border-primary appearance-none">
                        <option value="">Select department</option>
                        {DEPTS.map((d) => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">Subject <span className="text-red-500">*</span></label>
                    <input type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Brief subject of your message" className="w-full px-3 py-2.5 text-sm border border-divider rounded-sm bg-white text-ink placeholder-muted-dark focus:outline-none focus:border-primary"/>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink mb-1.5">Message <span className="text-red-500">*</span></label>
                    <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your message here…" className="w-full px-3 py-2.5 text-sm border border-divider rounded-sm bg-white text-ink placeholder-muted-dark focus:outline-none focus:border-primary resize-none"/>
                  </div>
                  <button
                    onClick={handleSubmit}
                    disabled={status === "loading"}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white text-sm font-semibold rounded-sm hover:bg-primary transition-colors disabled:opacity-60"
                  >
                    {status === "loading" ? "Sending…" : <><Send className="h-4 w-4"/> Send Message</>}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
