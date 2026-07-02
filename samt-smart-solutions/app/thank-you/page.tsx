import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import ThankYouTracker from "@/components/sections/ThankYouTracker";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <ThankYouTracker />
      <div className="text-center max-w-md">
        <CheckCircle2 size={56} className="mx-auto text-brand-blue" />
        <h1 className="mt-6 font-heading text-3xl font-semibold text-brand-navy">
          Thank you for reaching out.
        </h1>
        <p className="mt-3 text-text-secondary">
          Our team will get back to you within 24 hours. In the meantime, feel free to explore more.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
