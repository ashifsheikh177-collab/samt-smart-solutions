export const siteConfig = {
  name: "SAMT Smart Solutions",
  tagline: "Crafting Intelligent Spaces.",
  description:
    "India's premium furniture manufacturer for modern workspaces and luxury interiors. Factory-direct office, residential, institutional and metal furniture — engineered for scale, built for luxury.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://samtsmartsolutions.com",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917752988364",
  logo: "/images/samt-logo.png",
  ogImage: "/images/og-image.jpg",
  stats: [
    { value: 500, suffix: "+", label: "Projects" },
    { value: 100, suffix: "+", label: "Corporate Clients" },
    { value: 15, suffix: "+", label: "Years Experience" },
    { value: 100, suffix: "%", label: "Made in India" },
  ],
  nav: [
    { label: "Solutions", href: "#solutions" },
    { label: "Why SAMT", href: "#why-samt" },
    { label: "Process", href: "#process" },
    { label: "Projects", href: "#projects" },
    { label: "Industries", href: "#industries" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
