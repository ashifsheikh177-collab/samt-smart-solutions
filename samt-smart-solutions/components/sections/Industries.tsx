"use client";

import {
  Building2,
  HeartPulse,
  GraduationCap,
  Landmark,
  Hotel,
  ShoppingBag,
  HardHat,
  Compass,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const industries = [
  { icon: Building2, label: "Corporate" },
  { icon: HeartPulse, label: "Healthcare" },
  { icon: GraduationCap, label: "Education" },
  { icon: Landmark, label: "Government" },
  { icon: Hotel, label: "Hospitality" },
  { icon: ShoppingBag, label: "Retail" },
  { icon: HardHat, label: "Builders" },
  { icon: Compass, label: "Architects" },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-blue mb-4">
            Industries We Serve
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-semibold max-w-2xl">
            Built for every sector.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-5">
          {industries.map((ind, i) => (
            <Reveal key={ind.label} delay={i * 0.04}>
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-black/5 bg-white py-10 hover:border-brand-blue/30 hover:shadow-lg hover:shadow-brand-navy/5 transition-all">
                <ind.icon size={28} className="text-brand-blue" />
                <span className="text-sm font-medium text-text-primary">{ind.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
