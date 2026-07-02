"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { trackConversion } from "@/lib/analytics";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-4, 4]);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      id="hero"
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-[#EEF3FB] via-[#FAFBFD] to-[#FAFBFD]"
    >
      {/* Ambient background shapes standing in for animated furniture silhouettes */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-[3rem] bg-gradient-to-br from-brand-blue/10 to-brand-gold/10 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-brand-red/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-content px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-blue mb-6"
        >
          India&rsquo;s Premium Furniture Manufacturer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-heading text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight max-w-4xl"
        >
          Crafting <span className="text-gradient">Intelligent Spaces</span> for Modern India
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-xl text-lg text-text-secondary"
        >
          Factory-direct office, residential, institutional and metal furniture —
          engineered with precision, delivered PAN India, built to outlast the ordinary.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={getWhatsAppLink("consultation")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("hero_cta", { placement: "hero_primary" })}
            className="magnetic-btn group inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-4 text-base font-semibold text-white hover:bg-brand-navy transition-colors"
          >
            Get Free Consultation
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={getWhatsAppLink("catalogue")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("catalogue_request", { placement: "hero_secondary" })}
            className="magnetic-btn inline-flex items-center gap-2 rounded-full glass px-7 py-4 text-base font-semibold text-brand-navy hover:bg-white transition-colors"
          >
            Get Catalogue
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#trust"
        aria-label="Scroll to next section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown size={20} />
      </motion.a>
    </section>
  );
}
