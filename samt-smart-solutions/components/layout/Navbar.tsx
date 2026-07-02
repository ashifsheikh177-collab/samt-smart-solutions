"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { trackConversion } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto max-w-content px-4 sm:px-6 lg:px-8 flex items-center justify-between rounded-2xl transition-all duration-500",
          scrolled ? "glass shadow-lg shadow-brand-navy/5 py-2" : "py-2"
        )}
      >
        <a href="#hero" className="flex items-center gap-2 shrink-0" aria-label={`${siteConfig.name} home`}>
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.name} logo`}
            width={140}
            height={44}
            priority
            className="h-10 w-auto object-contain"
          />
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-text-primary/80 hover:text-brand-blue transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={getWhatsAppLink("consultation")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion("whatsapp_click", { placement: "navbar" })}
            className="magnetic-btn inline-flex items-center rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy transition-colors"
          >
            Get Free Consultation
          </a>
        </div>

        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-brand-navy"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mx-4 mt-2 glass rounded-2xl p-6 shadow-xl"
          >
            <ul className="flex flex-col gap-4">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block text-base font-medium text-text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={getWhatsAppLink("consultation")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversion("whatsapp_click", { placement: "mobile_menu" })}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white"
            >
              Get Free Consultation
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
