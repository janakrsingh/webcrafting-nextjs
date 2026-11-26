"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { budgets, enquirySchema, services } from "@/lib/contact/schema";

type FormState = { type: "success" | "error"; message: string } | null;
type ContactFormValues = { name: string; email: string; phone: string; company: string; service: string; budget: string; message: string; website: string };
const initialValues: ContactFormValues = { name: "", email: "", phone: "", company: "", service: "", budget: "", message: "", website: "" };

export function ContactForm({ initialService = "" }: { initialService?: string }) {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [formState, setFormState] = useState<FormState>(null);
  const { register, handleSubmit, setError, clearErrors, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    defaultValues: { ...initialValues, service: services.find((item) => item === initialService) ?? "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setFormState(null);
    clearErrors();
    if (startedAt === null) {
      setFormState({ type: "error", message: "Please wait a moment and submit the form again." });
      return;
    }
    const parsed = enquirySchema.safeParse({ ...values, startedAt });
    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const field = issue.path[0];
        if (typeof field === "string" && field in initialValues) setError(field as keyof ContactFormValues, { message: issue.message });
      });
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json() as { message?: string; errors?: { field: string | number; message: string }[] };
      if (!response.ok) {
        result.errors?.forEach(({ field, message }) => {
          if (typeof field === "string" && field in initialValues) setError(field as keyof ContactFormValues, { message });
        });
        throw new Error(result.message || "We couldn’t send your enquiry. Please try again.");
      }
      setFormState({ type: "success", message: result.message || "Thank you. Your enquiry has been received by our team." });
    } catch (error) {
      setFormState({ type: "error", message: error instanceof Error ? error.message : "Something went wrong. Please try again or email hello@webcrafting.in." });
    }
  };

  return (
    <form className="enquiry-form" onFocusCapture={() => setStartedAt((value) => value ?? Date.now())} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-row">
        <label>Full name<input autoComplete="name" {...register("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{errors.name && <span className="field-error" id="name-error">{errors.name.message}</span>}</label>
        <label>Business email<input autoComplete="email" type="email" {...register("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{errors.email && <span className="field-error" id="email-error">{errors.email.message}</span>}</label>
      </div>
      <div className="form-row">
        <label>Phone number<input autoComplete="tel" type="tel" {...register("phone")} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />{errors.phone && <span className="field-error" id="phone-error">{errors.phone.message}</span>}</label>
        <label>Company name <span className="field-optional">(optional)</span><input autoComplete="organization" {...register("company")} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "company-error" : undefined} />{errors.company && <span className="field-error" id="company-error">{errors.company.message}</span>}</label>
      </div>
      <div className="form-row">
        <label>Service required
          <select {...register("service")} aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "service-error" : undefined}>
            <option value="">Select a service</option>{services.map((service) => <option key={service} value={service}>{service}</option>)}
          </select>
          {errors.service && <span className="field-error" id="service-error">{errors.service.message}</span>}
        </label>
        <label>Estimated budget
          <select {...register("budget")} aria-invalid={Boolean(errors.budget)} aria-describedby={errors.budget ? "budget-error" : undefined}>
            <option value="">Choose a range</option>{budgets.map((budget) => <option key={budget} value={budget}>{budget}</option>)}
          </select>
          {errors.budget && <span className="field-error" id="budget-error">{errors.budget.message}</span>}
        </label>
      </div>
      <label>Project details<textarea rows={6} placeholder="What are you looking to build or improve?" {...register("message")} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />{errors.message && <span className="field-error" id="message-error">{errors.message.message}</span>}</label>
      <div className="form-trap" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" {...register("website")} /></label></div>
      <p className="form-note">Your details are used to respond to this project enquiry. We’ll send a confirmation to your email if delivery is available.</p>
      <button type="submit" className="form-submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? <>Sending enquiry <span className="form-spinner" aria-hidden="true" /></> : <>Send project enquiry <span aria-hidden="true">↗</span></>}
      </button>
      {formState && <p className={`form-status form-status--${formState.type}`} role={formState.type === "error" ? "alert" : "status"} aria-live="polite">{formState.message}{formState.type === "error" && <> <a href="mailto:hello@webcrafting.in">Email us directly</a>.</>}</p>}
    </form>
  );
}
