"use client";

import Reveal from "@/components/ui/Reveal";

/**
 * Drop your manufacturing showreel at /public/videos/manufacturing.mp4
 * and it will autoplay here. Until then, a premium gradient placeholder is shown.
 */
export default function ManufacturingVideo() {
  return (
    <section className="relative py-24 sm:py-32 bg-brand-navy overflow-hidden">
      <Reveal>
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 text-center mb-12">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-gold mb-4">
            Inside SAMT
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-semibold text-white max-w-2xl mx-auto">
            Precision manufacturing, in motion.
          </h2>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-video rounded-3xl overflow-hidden bg-gradient-to-br from-brand-blue/40 via-brand-navy to-black">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster="/images/manufacturing-poster.jpg"
            >
              <source src="/videos/manufacturing.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-brand-navy/20" />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
