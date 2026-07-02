"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { leadFormSchema, type LeadFormValues } from "@/lib/schema";
import { trackConversion } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const requirementOptions = [
  "Office Furniture",
  "Residential Furniture",
  "Institutional Furniture",
  "Metal Furniture",
  "Custom / Other",
];
const projectTypeOptions = ["New Project", "Renovation", "Bulk Order", "Single Purchase"];
const quantityOptions = ["1–10 units", "11–50 units", "51–200 units", "200+ units"];
const budgetOptions = ["Under ₹1L", "₹1L – ₹5L", "₹5L – ₹25L", "₹25L+"];
const timelineOptions = ["Immediate", "Within 1 month", "1–3 months", "3+ months"];

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-text-primary mb-1.5">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-brand-red">{error}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20 transition-colors";

export default function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
  });

  async function onSubmit(values: LeadFormValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        setServerError(data.message || "Something went wrong. Please try again.");
        return;
      }

      trackConversion("lead_form_submit", {
        requirement: values.requirement,
        projectType: values.projectType,
      });
      setSubmitted(true);
      reset();
    } catch {
      setServerError("Network error. Please try again or reach us on WhatsApp.");
    }
  }

  if (submitted) {
    return (
      <div className="rounded-3xl glass p-10 text-center">
        <CheckCircle2 size={48} className="mx-auto text-brand-blue" />
        <h3 className="mt-4 font-heading text-2xl font-semibold text-brand-navy">
          Thank you — we&rsquo;ve got your request.
        </h3>
        <p className="mt-2 text-text-secondary">
          Our team will reach out within 24 hours. For an immediate response, chat with us on WhatsApp.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm font-semibold text-brand-blue hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-3xl glass p-6 sm:p-10 space-y-5" noValidate>
      {/* Honeypot - hidden from real users */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register("website")}
      />

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Full Name *" error={errors.fullName?.message}>
          <input className={inputClass} placeholder="Your full name" {...register("fullName")} />
        </Field>
        <Field label="Company Name" error={errors.companyName?.message}>
          <input className={inputClass} placeholder="Your company (optional)" {...register("companyName")} />
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Email *" error={errors.email?.message}>
          <input type="email" className={inputClass} placeholder="you@company.com" {...register("email")} />
        </Field>
        <Field label="Phone *" error={errors.phone?.message}>
          <input type="tel" className={inputClass} placeholder="+91 XXXXX XXXXX" {...register("phone")} />
        </Field>
      </div>

      <Field label="City" error={errors.city?.message}>
        <input className={inputClass} placeholder="Your city" {...register("city")} />
      </Field>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Requirement *" error={errors.requirement?.message}>
          <select className={inputClass} defaultValue="" {...register("requirement")}>
            <option value="" disabled>
              Select requirement
            </option>
            {requirementOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Project Type *" error={errors.projectType?.message}>
          <select className={inputClass} defaultValue="" {...register("projectType")}>
            <option value="" disabled>
              Select project type
            </option>
            {projectTypeOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <Field label="Estimated Quantity" error={errors.estimatedQuantity?.message}>
          <select className={inputClass} defaultValue="" {...register("estimatedQuantity")}>
            <option value="">Select</option>
            {quantityOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Budget" error={errors.budget?.message}>
          <select className={inputClass} defaultValue="" {...register("budget")}>
            <option value="">Select</option>
            {budgetOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Timeline" error={errors.timeline?.message}>
          <select className={inputClass} defaultValue="" {...register("timeline")}>
            <option value="">Select</option>
            {timelineOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Message" error={errors.message?.message}>
        <textarea
          rows={4}
          className={inputClass}
          placeholder="Tell us more about your requirement..."
          {...register("message")}
        />
      </Field>

      {serverError && <p className="text-sm text-brand-red">{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-7 py-4 text-base font-semibold text-white hover:bg-brand-navy transition-colors disabled:opacity-60"
        )}
      >
        {isSubmitting && <Loader2 size={18} className="animate-spin" />}
        {isSubmitting ? "Submitting..." : "Request Consultation"}
      </button>
    </form>
  );
}
