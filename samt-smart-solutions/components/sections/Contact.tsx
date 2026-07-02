"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import LeadForm from "@/components/sections/LeadForm";

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-blue mb-4">
            Get In Touch
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl font-semibold max-w-2xl">
            Let&rsquo;s talk about your space.
          </h2>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-2 gap-10 items-start">
          <Reveal>
            <div className="space-y-6">
              <div className="rounded-3xl overflow-hidden border border-black/5 h-72">
                <iframe
                  title="SAMT Smart Solutions location"
                  src="https://www.google.com/maps?q=Ranchi,Jharkhand,India&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="rounded-3xl bg-white border border-black/5 p-8 space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="text-brand-blue mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-text-primary">Manufacturing Facility</p>
                    <p className="text-text-secondary text-sm">Ranchi, Jharkhand, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={20} className="text-brand-blue mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-text-primary">+91 77529 88364</p>
                    <p className="text-text-secondary text-sm">WhatsApp Business</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock size={20} className="text-brand-blue mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-text-primary">Mon – Sat, 10 AM – 7 PM</p>
                    <p className="text-text-secondary text-sm">PAN India delivery, always on</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <LeadForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
