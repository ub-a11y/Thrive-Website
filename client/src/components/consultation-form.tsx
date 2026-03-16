import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { insertConsultationRequestSchema, type InsertConsultationRequest } from "@shared/schema";
import { ArrowRight, Loader2, CheckCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
    case "message":
      return "Please tell us about your health goals or concerns";
    default:
      return zodMessage;
  }
}

export function ConsultationForm({ onSuccess, onReset }: { onSuccess?: () => void; onReset?: () => void } = {}) {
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
      onSuccess?.();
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
      <div className="p-12 text-center" data-testid="consultation-success" role="status" aria-live="polite">
        <div className="w-16 h-16 mx-auto bg-[#C9A96E] rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="text-[#1D5536]" size={32} />
        </div>
        <h3 className="font-serif text-3xl text-[#F9F8F6] mb-4">Request Submitted</h3>
        <p className="text-[#F9F8F6]/70 leading-relaxed mb-8" data-testid="text-success-message">
          Thank you for your interest in Thrive Doctor. A member of our team will respond to you within 24 hours.
        </p>
        <button
          onClick={() => { mutation.reset(); onReset?.(); }}
          className="text-xs font-heading uppercase tracking-widest text-[#C9A96E] hover:text-[#F9F8F6] focus:outline-none focus:ring-2 focus:ring-[#C9A96E] rounded transition-colors border-b border-[#C9A96E] pb-1"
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
          <label htmlFor="firstName" className="text-xs font-heading font-bold uppercase tracking-widest text-[#F9F8F6]/60">
            First Name <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={`w-full border-b ${errors.firstName ? 'border-red-400' : 'border-[#F9F8F6]/20'} py-2 focus:outline-none focus:border-[#C9A96E] focus:ring-0 transition-colors bg-transparent text-[#F9F8F6] placeholder:text-[#F9F8F6]/30`}
            placeholder="Jane"
            aria-required="true"
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "error-firstName" : undefined}
            data-testid="input-first-name"
          />
          {errors.firstName && <p id="error-firstName" className="text-xs text-red-400 mt-1" role="alert" data-testid="error-first-name">{errors.firstName}</p>}
        </div>
        <div className="space-y-2">
          <label htmlFor="lastName" className="text-xs font-heading font-bold uppercase tracking-widest text-[#F9F8F6]/60">
            Last Name <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={`w-full border-b ${errors.lastName ? 'border-red-400' : 'border-[#F9F8F6]/20'} py-2 focus:outline-none focus:border-[#C9A96E] focus:ring-0 transition-colors bg-transparent text-[#F9F8F6] placeholder:text-[#F9F8F6]/30`}
            placeholder="Doe"
            aria-required="true"
            aria-invalid={!!errors.lastName}
            aria-describedby={errors.lastName ? "error-lastName" : undefined}
            data-testid="input-last-name"
          />
          {errors.lastName && <p id="error-lastName" className="text-xs text-red-400 mt-1" role="alert" data-testid="error-last-name">{errors.lastName}</p>}
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="email" className="text-xs font-heading font-bold uppercase tracking-widest text-[#F9F8F6]/60">
          Email Address <span className="text-red-400" aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full border-b ${errors.email ? 'border-red-400' : 'border-[#F9F8F6]/20'} py-2 focus:outline-none focus:border-[#C9A96E] focus:ring-0 transition-colors bg-transparent text-[#F9F8F6] placeholder:text-[#F9F8F6]/30`}
          placeholder="jane@example.com"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "error-email" : undefined}
          data-testid="input-email"
        />
        {errors.email && <p id="error-email" className="text-xs text-red-400 mt-1" role="alert" data-testid="error-email">{errors.email}</p>}
      </div>
      <div className="space-y-2">
        <label htmlFor="phone" className="text-xs font-heading font-bold uppercase tracking-widest text-[#F9F8F6]/60">
          Phone Number (Optional)
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border-b border-[#F9F8F6]/20 py-2 focus:outline-none focus:border-[#C9A96E] focus:ring-0 transition-colors bg-transparent text-[#F9F8F6] placeholder:text-[#F9F8F6]/30"
          placeholder="+44 20 1234 5678"
          aria-describedby="phone-helper"
          data-testid="input-phone"
        />
        <p id="phone-helper" className="text-xs text-[#F9F8F6]/60 mt-1">In case we need to contact you about your appointment</p>
      </div>
      <div className="space-y-2">
        <label htmlFor="interest" className="text-xs font-heading font-bold uppercase tracking-widest text-[#F9F8F6]/60">
          Area of Interest <span className="text-red-400" aria-hidden="true">*</span>
        </label>
        <select
          id="interest"
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className={`w-full border-b ${errors.interest ? 'border-red-400' : 'border-[#F9F8F6]/20'} py-2 focus:outline-none focus:border-[#C9A96E] focus:ring-0 transition-colors bg-transparent text-[#F9F8F6]`}
          aria-required="true"
          aria-invalid={!!errors.interest}
          aria-describedby={errors.interest ? "error-interest" : undefined}
          data-testid="select-interest"
        >
          <option className="text-[#1A1A1A]">Longevity Consultation</option>
          <option className="text-[#1A1A1A]">Health Assessment</option>
          <option className="text-[#1A1A1A]">Longevity Programme</option>
          <option className="text-[#1A1A1A]">Corporate Wellness</option>
          <option className="text-[#1A1A1A]">Other Enquiry</option>
        </select>
        {errors.interest && <p id="error-interest" className="text-xs text-red-400 mt-1" role="alert" data-testid="error-interest">{errors.interest}</p>}
      </div>
      <div className="space-y-2">
        <label htmlFor="message" className="text-xs font-heading font-bold uppercase tracking-widest text-[#F9F8F6]/60">
          Message <span className="text-red-400" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className={`w-full border ${errors.message ? 'border-red-400' : 'border-[#F9F8F6]/20'} p-3 focus:outline-none focus:border-[#C9A96E] focus:ring-0 transition-colors bg-transparent text-[#F9F8F6] placeholder:text-[#F9F8F6]/30 resize-none`}
          placeholder="Tell us about your health goals or any specific concerns..."
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "error-message" : undefined}
          data-testid="textarea-message"
        />
        {errors.message && <p id="error-message" className="text-xs text-red-400 mt-1" role="alert" data-testid="error-message">{errors.message}</p>}
      </div>
      {mutation.isError && (
        <div className="p-4 bg-red-900/30 border border-red-400/30 text-red-300 text-sm" role="alert" data-testid="consultation-error">
          {mutation.error instanceof Error ? mutation.error.message : "Something went wrong. Please try again."}
        </div>
      )}
      <div className="pt-6">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-[#C9A96E] text-[#1D5536] py-4 font-heading text-xs font-bold uppercase tracking-widest hover:bg-[#F9F8F6] focus:outline-none focus:ring-2 focus:ring-[#C9A96E] focus:ring-offset-2 focus:ring-offset-[#163f28] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          data-testid="button-submit-consultation"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" size={16} aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              Send Message <ArrowRight size={16} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      <p className="text-xs text-center text-[#F9F8F6]/60">
        We respect your privacy. Your information is secure.
      </p>
    </form>
  );
}

export function ContactFormModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
    }
  }, [open]);

  useEffect(() => {
    if (submitted) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [submitted, onClose]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
          data-testid="contact-modal-overlay"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#1D5536] rounded-lg shadow-2xl p-8 md:p-10"
            onClick={(e) => e.stopPropagation()}
            data-testid="contact-modal"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-[#F9F8F6]/60 hover:text-[#F9F8F6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A96E] rounded p-1"
              aria-label="Close contact form"
              data-testid="button-close-contact-modal"
            >
              <X size={20} />
            </button>
            {!submitted && (
              <>
                <h3 className="font-serif text-2xl text-[#F9F8F6] mb-2">Send Us a Message</h3>
                <p className="text-sm text-[#F9F8F6]/60 mb-8">We'll get back to you within 24 hours.</p>
              </>
            )}
            <ConsultationForm onSuccess={() => setSubmitted(true)} onReset={() => setSubmitted(false)} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
