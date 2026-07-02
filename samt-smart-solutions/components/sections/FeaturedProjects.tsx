"use client";

import Reveal from "@/components/ui/Reveal";

const projects = [
  { title: "Corporate HQ Fitout", tag: "Office Furniture · Mumbai", gradient: "from-brand-blue/20 to-brand-blue/5" },
  { title: "Luxury Residence Interiors", tag: "Residential · Ranchi", gradient: "from-brand-gold/25 to-brand-gold/5" },
  { title: "Campus Furnishing Program", tag: "Institutional · Delhi NCR", gradient: "from-brand-red/15 to-brand-red/5" },
  { title: "Hospitality Metal Fixtures", tag: "Metal Furniture · Jaipur", gradient: "from-brand-navy/20 to-brand-navy/5" },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-brand-bg">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-blue mb-4">
            Featured Projects
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-semibold max-w-2xl">
            Spaces we&rsquo;ve helped build.
          </h2>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl cursor-pointer">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${p.gradient} transition-transform duration-700 group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-xs uppercase tracking-widest text-white/70">{p.tag}</p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-white">{p.title}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
