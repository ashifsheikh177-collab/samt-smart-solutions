"use client";

import { ArrowRight } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { trackConversion } from "@/lib/analytics";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const solutions = [
  {
    title: "Office Furniture",
    story:
      "Ergonomic workstations, executive desks and collaborative seating engineered for the modern Indian workplace.",
    features: ["Ergonomic design", "Modular workstations", "Cable management", "Acoustic solutions"],
    gradient: "from-brand-blue/15 to-brand-blue/5",
  },
  {
    title: "Residential Furniture",
    story:
      "Bespoke luxury furniture for homes that demand precision craftsmanship and timeless design.",
    features: ["Custom dimensions", "Premium finishes", "Space-optimized", "Interior-matched"],
    gradient: "from-brand-gold/20 to-brand-gold/5",
  },
  {
    title: "Institutional Furniture",
    story:
      "Durable, compliant furniture solutions for schools, hospitals, and government institutions at scale.",
    features: ["Bulk manufacturing", "Compliance-ready", "High durability", "Fast deployment"],
    gradient: "from-brand-red/10 to-brand-red/5",
  },
  {
    title: "Metal Furniture",
    story:
      "Industrial-grade metal furniture combining structural strength with refined aesthetics.",
    features: ["Powder-coated finish", "Rust-resistant", "Heavy-load capacity", "Custom fabrication"],
    gradient: "from-brand-navy/15 to-brand-navy/5",
  },
];

export default function FeaturedSolutions() {
  return (
    <section id="solutions" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-blue mb-4">
            Featured Solutions
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-semibold max-w-2xl">
            Four categories. One uncompromising standard.
          </h2>
        </Reveal>

        <div className="mt-20 space-y-24">
          {solutions.map((sol, i) => (
            <Reveal key={sol.title}>
              <div
                className={cn(
                  "grid lg:grid-cols-2 gap-10 lg:gap-16 items-center",
                  i % 2 === 1 && "lg:[&>*:first-child]:order-2"
                )}
              >
                <div
                  className={cn(
                    "aspect-[4/3] rounded-3xl bg-gradient-to-br flex items-center justify-center",
                    sol.gradient
                  )}
                >
                  <span className="font-heading text-2xl text-text-secondary/40">
                    {sol.title}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-3xl sm:text-4xl font-semibold text-brand-navy">
                    {sol.title}
                  </h3>
                  <p className="mt-4 text-lg text-text-secondary max-w-lg">{sol.story}</p>
                  <ul className="mt-6 grid grid-cols-2 gap-3">
                    {sol.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-text-primary/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-gold shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={getWhatsAppLink(
                      `Hello SAMT Smart Solutions,\nI'm interested in ${sol.title}. Please share more details.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversion("whatsapp_click", { placement: `solution_${sol.title}` })}
                    className="mt-8 inline-flex items-center gap-2 text-brand-blue font-semibold hover:gap-3 transition-all"
                  >
                    Enquire about {sol.title}
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
