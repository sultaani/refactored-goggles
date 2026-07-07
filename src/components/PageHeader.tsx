"use client";

import React from "react";
import Image from "next/image";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/page-header.png"
          alt="Page Header"
          fill
          className="object-cover"
          priority
        />
        {/* subtle dark scrim for text legibility — no color tint */}
        <div className="absolute inset-0 bg-black/45" />
      </div>
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-white text-3xl md:text-5xl font-bold uppercase tracking-wide drop-shadow-md">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-white/90 text-lg md:text-xl font-light drop-shadow-sm max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
