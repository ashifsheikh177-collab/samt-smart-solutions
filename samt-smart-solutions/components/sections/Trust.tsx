"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { useCountUp } from "@/hooks/useCountUp";
import { siteConfig } from "@/lib/site-config";
import Reveal from "@/components/ui/Reveal";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useCountUp(value, inView);

  return (
    <div ref={ref} className="text-center">
      <p className="font-heading text-4xl sm:text-5xl font-semibold text-brand-navy">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-text-secondary">{label}</p>
    </div>
  );
}

const clientLogos = [
  "Corporate Group",
  "Urban Builders",
  "Skyline Developers",
  "Metro Institutions",
  "Prime Hospitality",
  "Apex Realty",
];

export default function Trust() {
  return (
    <section id="trust" className="py-20 sm:py-28 bg-brand-surface border-y border-black/5">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
            {siteConfig.stats.map((s) => (
              <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-16 overflow-hidden">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-text-secondary mb-8">
          Trusted by leading businesses across India
        </p>
        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee gap-16 pr-16 whitespace-nowrap">
            {[...clientLogos, ...clientLogos].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="text-lg font-heading font-medium text-text-secondary/50 shrink-0"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
