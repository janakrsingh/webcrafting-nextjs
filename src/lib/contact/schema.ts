import { z } from "zod";

export const services = ["Branding", "UI/UX Design", "Web Development", "Mobile App Development", "SEO & Digital Marketing", "Not sure yet"] as const;
export const budgets = ["Under ₹2 lakh", "₹2–5 lakh", "₹5–10 lakh", "₹10 lakh+", "To be discussed"] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120, "Name must be 120 characters or fewer."),
  email: z.email("Enter a valid business email address.").max(254, "Email address is too long."),
  phone: z.string().trim().min(8, "Enter a phone number.").max(24, "Phone number is too long.").regex(/^\+?[0-9][0-9\s().-]{6,22}$/, "Enter a valid phone number."),
  company: z.string().trim().max(160, "Company name is too long.").optional().default(""),
  service: z.enum(services, { error: "Choose a service to continue." }),
  budget: z.enum(budgets, { error: "Choose a budget range or select ‘To be discussed’." }),
  message: z.string().trim().min(20, "Tell us a little more (at least 20 characters).").max(4000, "Project details must be 4,000 characters or fewer."),
  website: z.string().max(500).optional().default(""),
  startedAt: z.number().int().positive(),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;
export type EnquiryFields = Omit<EnquiryValues, "website" | "startedAt">;
