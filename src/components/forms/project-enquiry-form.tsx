"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { services } from "@/content/services";
import { budgetOptions, enquirySchema, type EnquiryFormInput, type EnquiryFormValues } from "@/lib/enquiries/schema";

type FormStatus = { type: "success" | "error"; message: string } | null;

export function ProjectEnquiryForm() {
  const [status, setStatus] = useState<FormStatus>(null);
  const { register, handleSubmit, setError, reset, formState: { errors, isSubmitting } } = useForm<EnquiryFormInput, unknown, EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { website: "", name: "", email: "", phone: "", company: "", service: "", budget: undefined, description: "" },
    mode: "onBlur",
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus(null);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { success?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (!response.ok) {
        if (result.fieldErrors) {
          for (const [field, message] of Object.entries(result.fieldErrors)) {
            if (["name", "email", "phone", "company", "service", "budget", "description"].includes(field)) {
              setError(field as keyof EnquiryFormValues, { type: "server", message });
            }
          }
        }
        setStatus({ type: "error", message: result.error === "rate_limited" ? "We’ve received several requests from this connection. Please wait a little and try again." : "We couldn’t send your enquiry just now. Please try again, or contact us by email." });
        return;
      }
      if (!result.success) throw new Error("Unexpected response");
      reset();
      setStatus({ type: "success", message: "Thank you. Your project enquiry has been sent to our team." });
    } catch {
      setStatus({ type: "error", message: "We couldn’t send your enquiry just now. Please try again, or contact us by email." });
    }
  });

  return (
    <div className="enquiry-panel">
      <div className="enquiry-panel__intro">
        <p className="section-kicker">Project enquiries</p>
        <h2 className="inner-section-title">Tell us what you have in mind.</h2>
        <p>Share a few details and our team will follow up using the contact information you provide.</p>
      </div>

      <form className="enquiry-form" onSubmit={onSubmit} noValidate>
        <div className="enquiry-honeypot" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>

        <div className="enquiry-form__grid">
          <div className="form-field">
            <label htmlFor="name">Name <span aria-hidden="true">*</span></label>
            <input id="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} {...register("name")} />
            {errors.name ? <p className="form-field__error" id="name-error">{errors.name.message}</p> : null}
          </div>
          <div className="form-field">
            <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
            <input id="email" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} {...register("email")} />
            {errors.email ? <p className="form-field__error" id="email-error">{errors.email.message}</p> : null}
          </div>
          <div className="form-field">
            <label htmlFor="phone">Phone <span className="form-field__optional">Optional</span></label>
            <input id="phone" type="tel" autoComplete="tel" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} {...register("phone")} />
            {errors.phone ? <p className="form-field__error" id="phone-error">{errors.phone.message}</p> : null}
          </div>
          <div className="form-field">
            <label htmlFor="company">Company <span className="form-field__optional">Optional</span></label>
            <input id="company" autoComplete="organization" aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "company-error" : undefined} {...register("company")} />
            {errors.company ? <p className="form-field__error" id="company-error">{errors.company.message}</p> : null}
          </div>
          <div className="form-field">
            <label htmlFor="service">Service required <span aria-hidden="true">*</span></label>
            <select id="service" required aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? "service-error" : undefined} {...register("service")}>
              <option value="">Choose a service</option>
              {services.map((service) => <option value={service.slug} key={service.slug}>{service.title}</option>)}
            </select>
            {errors.service ? <p className="form-field__error" id="service-error">{errors.service.message}</p> : null}
          </div>
          <div className="form-field">
            <label htmlFor="budget">Budget <span aria-hidden="true">*</span></label>
            <select id="budget" required aria-invalid={Boolean(errors.budget)} aria-describedby={errors.budget ? "budget-error" : undefined} {...register("budget")}>
              <option value="">Choose a range</option>
              {budgetOptions.map((budget) => <option value={budget} key={budget}>{budget}</option>)}
            </select>
            {errors.budget ? <p className="form-field__error" id="budget-error">{errors.budget.message}</p> : null}
          </div>
          <div className="form-field form-field--wide">
            <label htmlFor="description">Project description <span aria-hidden="true">*</span></label>
            <textarea id="description" rows={6} maxLength={5000} placeholder="What are you looking to create, improve or solve?" required aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? "description-error" : "description-hint"} {...register("description")} />
            {errors.description ? <p className="form-field__error" id="description-error">{errors.description.message}</p> : <p className="form-field__hint" id="description-hint">A few sentences is a good place to start.</p>}
          </div>
        </div>

        {status ? <p className={`enquiry-status enquiry-status--${status.type}`} role={status.type === "error" ? "alert" : "status"}>{status.type === "success" ? <Check aria-hidden="true" size={18} /> : null}{status.message}</p> : null}
        <div className="enquiry-form__submit">
          <button className="button-link button-link--primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <><LoaderCircle className="enquiry-spinner" aria-hidden="true" size={18} /> Sending…</> : <>Send project enquiry <ArrowUpRight aria-hidden="true" size={18} /></>}
          </button>
          <p>Your details are used to respond to this enquiry.</p>
        </div>
      </form>
    </div>
  );
}
