"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { trackConversion } from "@/lib/analytics";
import Reveal from "@/components/ui/Reveal";

export default function FinalCta() {
  return (
    <section className="py-28 sm:py-36 bg-brand-bg">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 text-center">
        <Reveal>
          <h2 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-brand-navy">
            Let&rsquo;s Build <span className="text-gradient">Better Spaces.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={getWhatsAppLink("consultation")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("hero_cta", { placement: "final_cta" })}
              className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-4 text-base font-semibold text-white hover:bg-brand-navy transition-colors"
            >
              Get Free Consultation
            </a>
            <a
              href={getWhatsAppLink("catalogue")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("catalogue_request", { placement: "final_cta" })}
              className="magnetic-btn inline-flex items-center gap-2 rounded-full glass px-7 py-4 text-base font-semibold text-brand-navy hover:bg-white transition-colors"
            >
              Get Catalogue
            </a>
            <a
              href={getWhatsAppLink("general")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("whatsapp_click", { placement: "final_cta" })}
              className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-base font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
