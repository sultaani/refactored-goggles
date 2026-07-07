"use client";
import React, { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    // TODO: wire to /api/newsletter
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
    setEmail("");
  };

  if (status === "success") {
    return (
      <p className="text-sm font-medium text-primary bg-primary-pale px-5 py-3 rounded-sm inline-block">
        ✓ Subscribed! You will receive ministry updates by email.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email address"
        className="flex-1 px-4 py-3 text-sm border border-divider rounded-sm bg-white text-ink placeholder-muted-dark focus:outline-none focus:border-primary"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="px-5 py-3 bg-primary text-white text-sm font-semibold rounded-sm hover:bg-primary transition-colors whitespace-nowrap disabled:opacity-60"
      >
        {status === "loading" ? "…" : "Subscribe"}
      </button>
    </form>
  );
}
