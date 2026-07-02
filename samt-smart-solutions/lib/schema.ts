import { z } from "zod";

export const leadFormSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  companyName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(15, "Please enter a valid phone number"),
  city: z.string().optional(),
  requirement: z.string().min(1, "Please select a requirement"),
  projectType: z.string().min(1, "Please select a project type"),
  estimatedQuantity: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().optional(),
  // honeypot field for basic bot protection
  website: z.string().max(0).optional(),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;
