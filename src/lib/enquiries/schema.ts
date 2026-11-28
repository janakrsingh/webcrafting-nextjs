import { z } from "zod";
import { services } from "@/content/services";

export const budgetOptions = [
  "Under ₹1 lakh",
  "₹1–3 lakh",
  "₹3–5 lakh",
  "₹5–10 lakh",
  "₹10 lakh+",
  "Not sure yet",
] as const;

const serviceSlugs = services.map((service) => service.slug);

export const enquirySchema = z.object({
  website: z.string().max(200).optional(),
  name: z.string().trim().min(2, "Enter your name.").max(100, "Keep your name under 100 characters.").regex(/^[\p{L}\p{M} .'-]+$/u, "Use letters and standard name punctuation only."),
  email: z.string().trim().min(1, "Enter your email address.").email("Enter a valid email address.").max(254, "Email address is too long."),
  phone: z.string().trim().max(30, "Phone number is too long.").refine((value) => value === "" || /^\+?[0-9][0-9\s().-]{5,24}$/.test(value), "Enter a valid phone number.").default(""),
  company: z.string().trim().max(120, "Company name must be 120 characters or fewer.").default(""),
  service: z.string().refine((value) => serviceSlugs.includes(value), "Choose a service from the list."),
  budget: z.enum(budgetOptions, { error: "Choose a budget range." }),
  description: z.string().trim().min(20, "Add at least 20 characters so we can understand your project.").max(5000, "Project description must be 5,000 characters or fewer."),
});

export type EnquiryFormInput = z.input<typeof enquirySchema>;
export type EnquiryFormValues = z.output<typeof enquirySchema>;
