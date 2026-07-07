"use client";

import React from "react";
import Image from "next/image";

export default function CommissionerCard() {
  return (
    <div className="flex flex-col items-center bg-white/95 backdrop-blur-sm p-4 shadow-lg border border-white/20 rounded-sm w-[180px]">
      {/* 4:5 Aspect Ratio Passport Container */}
      <div className="relative w-28 aspect-[4/5] rounded-sm overflow-hidden border-2 border-bg-light shadow-inner mb-3 bg-primary-pale">
        <Image
          src="/helen.png"
          alt="Dr. Helen Aderibigbe"
          fill
          className="object-cover"
        />
        {/* Subtle inner shadow for depth */}
        <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-sm pointer-events-none" />
      </div>
      
      <div className="text-center">
        <h3 className="text-[13px] font-bold text-ink leading-tight mb-0.5">
          Dr. Helen Aderibigbe
        </h3>
        <p className="text-[9px] font-semibold text-primary uppercase tracking-wide">
          Honourable Commissioner
        </p>
      </div>
    </div>
  );
}
