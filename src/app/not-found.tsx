import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-bg-light px-6 text-center">
      <div className="mb-6">
        <svg viewBox="0 0 120 120" className="h-24 w-24 mx-auto text-primary opacity-15">
          <polygon points="60,15 80,27 80,52 60,65 40,52 40,27" fill="none" stroke="currentColor" strokeWidth="1.5"/>
          <polygon points="60,25 74,33 74,49 60,57 46,49 46,33" fill="none" stroke="currentColor" strokeWidth="1"/>
          <text x="60" y="48" textAnchor="middle" fontSize="16" fill="currentColor" fontWeight="bold" opacity="0.6">404</text>
        </svg>
      </div>
      <h1 className="text-3xl font-bold text-ink mb-3">Page Not Found</h1>
      <p className="text-sm text-muted-dark max-w-xs leading-relaxed mb-8">
        The page you are looking for does not exist or has been moved. Please check the URL or navigate back.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-sm hover:bg-primary transition-colors">
          <Home className="h-4 w-4"/> Return Home
        </Link>
        <Link href="/contact" className="inline-flex items-center gap-2 px-5 py-2.5 border border-divider text-ink text-sm font-semibold rounded-sm hover:border-primary hover:text-primary transition-colors">
          Contact Ministry
        </Link>
      </div>
    </div>
  );
}
