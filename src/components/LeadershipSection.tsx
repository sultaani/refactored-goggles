import React from "react";
import Image from "next/image";
import { BookOpen, Atom, GraduationCap, BarChart, Leaf, FlaskConical, Calculator, Cpu, Globe, Database, Network } from "lucide-react";

// Pre-defined positions to avoid hydration mismatch
const patternIcons = [
  { Icon: BookOpen,     top: "8%",  left: "3%",  size: 44 },
  { Icon: Atom,         top: "22%", left: "18%", size: 60 },
  { Icon: GraduationCap,top: "12%", left: "42%", size: 52 },
  { Icon: BarChart,     top: "6%",  left: "65%", size: 38 },
  { Icon: Leaf,         top: "30%", left: "55%", size: 48 },
  { Icon: FlaskConical, top: "48%", left: "8%",  size: 56 },
  { Icon: Calculator,   top: "62%", left: "28%", size: 44 },
  { Icon: Cpu,          top: "52%", left: "58%", size: 68 },
  { Icon: Globe,        top: "78%", left: "16%", size: 52 },
  { Icon: Database,     top: "72%", left: "48%", size: 44 },
  { Icon: Network,      top: "82%", left: "78%", size: 60 },
];

export default function LeadershipSection() {
  return (
    <section
      className="relative w-full overflow-hidden bg-primary"
    >
      {/* ── Background icon pattern ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {patternIcons.map(({ Icon, top, left, size }, idx) => (
          <div key={idx} className="absolute text-white" style={{ top, left, opacity: 0.05 }}>
            <Icon size={size} strokeWidth={1} />
          </div>
        ))}
      </div>

      {/* ── 80px white accent bar — spans from left edge to the image column ── */}
      <div className="absolute top-0 left-0 w-full lg:w-[80%] h-[60px] bg-white z-20" />

      {/* ── Main content row ── */}
      <div className="relative z-10 flex flex-col lg:flex-row" style={{ minHeight: "520px" }}>

        {/* ── Left column — 70% ── */}
        <div className="w-full lg:w-[80%] flex items-center justify-start px-8 py-14 lg:py-0 lg:px-16 xl:px-20">
          <div className="max-w-[660px] text-left">
            <h2 className="text-white font-bold uppercase leading-tight tracking-wide mb-4"
                style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)" }}>
              We Are Committed to Excellent Service Delivery
            </h2>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-light mb-2">
              Our Commitment
            </p>
            <div className="space-y-4 text-white/80 leading-relaxed font-light text-[0.95rem]">
              <p>
                Welcome to Kogi State Ministry of Innovation, Science and Technology (KGMIST).
                Technology is a potent tool, which can be used to change the World. Our focus is
                on human capital development, helping the youths to develop their potentials in
                full and become self-reliant.
              </p>
              <p>
                The preoccupation of the Ministry is to develop and execute technological plans,
                provide resources and create an enabling environment for knowledge and skills
                acquisition to create a 21st century society. All hands are on deck and we are
                set to reach our target goals.
              </p>
            </div>
          </div>
        </div>

        {/* ── Right column — 30%, two portrait cards stacked flush ── */}
        <div className="w-full lg:w-[20%] flex flex-col">

          {/* Governor card */}
          <div className="flex-1 flex flex-col min-h-[270px]">
            <div className="relative flex-1">
              <Image
                src="/images/ododo.jpg"
                alt="Governor Ahmed Usman Ododo"
                fill
                className="object-cover object-top"
                sizes="(max-width: 300px) 100vw, 30vw"
              />
            </div>
            {/* Caption strip */}
            <div className="bg-white px-4 py-2.5 text-center border-t border-divider">
              <p className="text-ink text-xs font-semibold tracking-wide leading-snug">
                Governor Ahmed Usman Ododo
              </p>
            </div>
          </div>

          {/* Commissioner card — flush against governor card */}
          <div className="flex-1 flex flex-col min-h-[270px] border-t-2 border-white/10">
            <div className="relative flex-1">
              <Image
                src="/images/Helen.png"
                alt="Hon. Helen Adeniyi Aderibigbe (Commissioner)"
                fill
                className="object-cover object-top"
                sizes="(max-width: 300px) 100vw, 30vw"
              />
            </div>
            {/* Caption strip */}
            <div className="bg-white px-4 py-2.5 text-center border-t border-divider">
              <p className="text-ink text-xs font-semibold tracking-wide leading-snug">
                Hon. Helen Adeniyi Aderibigbe (Commissioner)
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
