import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.name} logo`}
            width={160}
            height={50}
            className="h-12 w-auto object-contain brightness-0 invert mb-4"
          />
          <p className="text-white/70 max-w-sm">{siteConfig.description}</p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold tracking-wide uppercase text-white/50 mb-4">
            Navigate
          </h3>
          <ul className="space-y-2">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-white/80 hover:text-brand-gold transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold tracking-wide uppercase text-white/50 mb-4">
            Contact
          </h3>
          <ul className="space-y-2 text-white/80">
            <li>+91 77529 88364</li>
            <li>Ranchi, Jharkhand, India</li>
            <li>PAN India Delivery</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
