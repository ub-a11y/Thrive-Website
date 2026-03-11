import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { insertConsultationRequestSchema, type InsertConsultationRequest } from "@shared/schema";
import { ArrowRight, Loader2, CheckCircle } from "lucide-react";

async function submitConsultationRequest(data: InsertConsultationRequest) {
  const response = await fetch("/api/consultation-requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to submit request");
  }

  return response.json();
}

function getAdaptiveError(field: string, zodMessage: string): string {
  switch (field) {
    case "firstName":
      return "Please enter your first name";
    case "lastName":
      return "Please enter your last name";
    case "email":
      if (zodMessage.includes("invalid") || zodMessage.includes("Invalid")) {
        return "Please enter a valid email address (e.g. name@example.com)";
      }
      return "Email address is required";
    case "phone":
      if (zodMessage.includes("invalid") || zodMessage.includes("Invalid")) {
        return "Please check your phone number — it may be missing a digit";
      }
      return zodMessage;
    case "interest":
      return "Please select what you're interested in";
    default:
      return zodMessage;
  }
}

export function ConsultationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    interest: "Longevity Consultation",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: submitConsultationRequest,
    onSuccess: () => {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        interest: "Longevity Consultation",
        message: "",
      });
      setErrors({});
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      const validatedData = insertConsultationRequestSchema.parse(formData);
      mutation.mutate(validatedData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            const field = err.path[0].toString();
            fieldErrors[field] = getAdaptiveError(field, err.message);
          }
        });
        setErrors(fieldErrors);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  if (mutation.isSuccess) {
    return (
      <div className="p-12 bg-white text-center" data-testid="consultation-success" role="status" aria-live="polite">
        <div className="w-16 h-16 mx-auto bg-[#1D5536] rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="text-secondary" size={32} />
        </div>
        <h3 className="font-serif text-3xl text-primary mb-4">Request Submitted</h3>
        <p className="text-muted-foreground leading-relaxed mb-8" data-testid="text-success-message">
          Thank you for your interest in Thrive Doctor. One of our doctors will contact you within 24 hours to arrange your consultation.
        </p>
        <button
          onClick={() => mutation.reset()}
          className="text-xs font-heading uppercase tracking-widest text-primary hover:text-secondary focus:text-secondary focus:outline-none focus:ring-2 focus:ring-secondary rounded transition-colors border-b border-primary pb-1"
          data-testid="button-submit-another"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-testid="consultation-form" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="firstName" className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">
            First Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={`w-full border-b ${errors.firstName ? 'border-red-500' : 'border-primary/20'} py-2 focus:outline-none focus:border-secondary focus:ring-0 transition-colors bg-transparent font-sans text-primary`}
            placeholder="Jane"
            aria-required="true"
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "error-firstName" : undefined}
            data-testid="input-first-name"
          />
          {errors.firstName && <p id="error-firstName" className="text-xs text-red-500 mt-1" role="alert" data-testid="error-first-name">{errors.firstName}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="lastName" className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">
            Last Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={`w-full border-b ${errors.lastName ? 'border-red-500' : 'border-primary/20'} py-2 focus:outline-none focus:border-secondary focus:ring-0 transition-colors bg-transparent font-sans text-primary`}
            placeholder="Doe"
            aria-required="true"
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "error-lastName" : undefined}
            data-testid="input-last-name"
          />
          {errors.lastName && <p id="error-lastName" className="text-xs text-red-500 mt-1" role="alert" data-testid="error-last-name">{errors.lastName}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">
          Email Address <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full border-b ${errors.email ? 'border-red-500' : 'border-primary/20'} py-2 focus:outline-none focus:border-secondary focus:ring-0 transition-colors bg-transparent font-sans text-primary`}
          placeholder="jane@example.com"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "error-email" : undefined}
          data-testid="input-email"
        />
        {errors.email && <p id="error-email" className="text-xs text-red-500 mt-1" role="alert" data-testid="error-email">{errors.email}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="phone" className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">
          Phone Number (Optional)
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border-b border-primary/20 py-2 focus:outline-none focus:border-secondary focus:ring-0 transition-colors bg-transparent font-sans text-primary"
          placeholder="+44 20 1234 5678"
          aria-describedby="phone-helper"
          data-testid="input-phone"
        />
        <p id="phone-helper" className="text-xs text-muted-foreground mt-1">In case we need to contact you about your appointment</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="interest" className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">
          Area of Interest <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <select
          id="interest"
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className={`w-full border-b ${errors.interest ? 'border-red-500' : 'border-primary/20'} py-2 focus:outline-none focus:border-secondary focus:ring-0 transition-colors bg-transparent font-sans text-primary`}
          aria-required="true"
          aria-invalid={!!errors.interest}
          aria-describedby={errors.interest ? "error-interest" : undefined}
          data-testid="select-interest"
        >
          <option>Longevity Consultation</option>
          <option>Health Assessment</option>
          <option>Longevity Programme</option>
          <option>Corporate Wellness</option>
          <option>Other Enquiry</option>
        </select>
        {errors.interest && <p id="error-interest" className="text-xs text-red-500 mt-1" role="alert" data-testid="error-interest">{errors.interest}</p>}
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">
          Message (Optional)
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full border border-primary/20 p-3 focus:outline-none focus:border-secondary focus:ring-0 transition-colors bg-transparent font-sans text-primary resize-none rounded"
          placeholder="Tell us about your health goals or any specific concerns..."
          data-testid="textarea-message"
        />
      </div>

      {mutation.isError && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded" role="alert" data-testid="consultation-error">
          {mutation.error instanceof Error ? mutation.error.message : "Something went wrong. Please try again."}
        </div>
      )}

      <div className="pt-6">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-primary text-white py-4 font-heading text-xs font-bold uppercase tracking-widest hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 rounded transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          data-testid="button-submit-consultation"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" size={16} aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              Request Consultation <ArrowRight size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <p className="text-xs text-center text-muted-foreground">
        We respect your privacy. Your information is secure.
      </p>
    </form>
  );
}
