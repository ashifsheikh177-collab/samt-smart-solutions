"use client";

import { PenTool, Boxes, Cog, SearchCheck, Truck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const steps = [
  { icon: PenTool, title: "Design", desc: "Collaborative design consultation tailored to your space and brand." },
  { icon: Boxes, title: "Material Selection", desc: "Premium-grade materials sourced for durability and finish quality." },
  { icon: Cog, title: "Manufacturing", desc: "Precision manufacturing in our factory using modern machinery." },
  { icon: SearchCheck, title: "Quality Inspection", desc: "Multi-point inspection ensuring every unit meets our standard." },
  { icon: Truck, title: "Installation", desc: "Professional PAN India delivery and on-site installation." },
];

export default function ManufacturingProcess() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-blue mb-4">
            Manufacturing Process
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-semibold max-w-2xl">
            From concept to installation.
          </h2>
        </Reveal>

        <div className="mt-20 relative">
          <div
            className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-blue/20 to-transparent"
            aria-hidden="true"
          />
          <ol className="grid lg:grid-cols-5 gap-10 lg:gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <li className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
                  <div className="relative z-10 h-16 w-16 rounded-2xl bg-brand-blue text-white flex items-center justify-center shadow-lg shadow-brand-blue/30">
                    <step.icon size={26} />
                  </div>
                  <span className="mt-4 text-xs font-semibold text-brand-gold">
                    Step {i + 1}
                  </span>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-brand-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">{step.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
