"use client";

import {
  Factory,
  PackageCheck,
  Ruler,
  ShieldCheck,
  Wrench,
  BadgeCheck,
  Truck,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const items = [
  { icon: Factory, title: "Factory Direct", desc: "No middlemen — manufactured and delivered directly from our facility.", big: true },
  { icon: PackageCheck, title: "Bulk Orders", desc: "Scaled production capacity for large corporate and institutional orders." },
  { icon: Ruler, title: "Custom Dimensions", desc: "Every piece tailored precisely to your space and specification." },
  { icon: ShieldCheck, title: "Warranty", desc: "Comprehensive warranty coverage on all manufactured furniture." },
  { icon: Wrench, title: "Installation", desc: "End-to-end professional installation by our own trained teams." },
  { icon: BadgeCheck, title: "Quality Assurance", desc: "Multi-stage inspection before every dispatch." },
  { icon: Truck, title: "PAN India Delivery", desc: "Reliable logistics network reaching every corner of India.", big: true },
];

export default function WhySamt() {
  return (
    <section id="why-samt" className="py-24 sm:py-32 bg-brand-bg">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-blue mb-4">
            Why SAMT
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-semibold max-w-2xl">
            Engineering excellence, at every step.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05} className={cn(item.big && "lg:col-span-2")}>
              <div className="group h-full rounded-3xl glass p-8 hover:bg-white hover:shadow-xl hover:shadow-brand-navy/5 transition-all duration-300">
                <div className="h-12 w-12 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <item.icon size={22} />
                </div>
                <h3 className="mt-6 font-heading text-xl font-semibold text-brand-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
