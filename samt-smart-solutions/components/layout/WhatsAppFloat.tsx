"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { trackConversion } from "@/lib/analytics";

export default function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      <span
        role="status"
        className={`glass-dark text-white text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
          hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
        }`}
      >
        Chat with our Furniture Expert
      </span>

      <a
        href={getWhatsAppLink("general")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SAMT Smart Solutions on WhatsApp"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => trackConversion("whatsapp_click", { placement: "floating_button" })}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:scale-105 transition-transform"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulseRing" aria-hidden="true" />
        <MessageCircle size={26} className="relative z-10" fill="white" strokeWidth={0} />
      </a>
    </div>
  );
}
