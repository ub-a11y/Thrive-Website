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

export function ConsultationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    interest: "Membership Application",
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
        interest: "Membership Application",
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
            fieldErrors[err.path[0].toString()] = err.message;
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
      <div className="p-12 bg-white text-center" data-testid="consultation-success">
        <div className="w-16 h-16 mx-auto bg-[#1D5536] rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="text-secondary" size={32} />
        </div>
        <h3 className="font-serif text-3xl text-primary mb-4">Request Submitted</h3>
        <p className="text-muted-foreground leading-relaxed mb-8" data-testid="text-success-message">
          Thank you for your interest in Thrive Doctor. One of our longevity specialists will contact you within 24 hours to schedule your complimentary consultation.
        </p>
        <button
          onClick={() => mutation.reset()}
          className="text-xs font-mono uppercase tracking-widest text-primary hover:text-secondary transition-colors border-b border-primary pb-1"
          data-testid="button-submit-another"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" data-testid="consultation-form">
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold uppercase tracking-widest text-primary/60">
            First Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={`w-full border-b ${errors.firstName ? 'border-red-500' : 'border-primary/20'} py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary`}
            placeholder="Jane"
            data-testid="input-first-name"
          />
          {errors.firstName && <p className="text-xs text-red-500 mt-1" data-testid="error-first-name">{errors.firstName}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-xs font-mono font-bold uppercase tracking-widest text-primary/60">
            Last Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={`w-full border-b ${errors.lastName ? 'border-red-500' : 'border-primary/20'} py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary`}
            placeholder="Doe"
            data-testid="input-last-name"
          />
          {errors.lastName && <p className="text-xs text-red-500 mt-1" data-testid="error-last-name">{errors.lastName}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-mono font-bold uppercase tracking-widest text-primary/60">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full border-b ${errors.email ? 'border-red-500' : 'border-primary/20'} py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary`}
          placeholder="jane@example.com"
          data-testid="input-email"
        />
        {errors.email && <p className="text-xs text-red-500 mt-1" data-testid="error-email">{errors.email}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-mono font-bold uppercase tracking-widest text-primary/60">
          Phone Number (Optional)
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full border-b border-primary/20 py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary"
          placeholder="+44 20 1234 5678"
          data-testid="input-phone"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-mono font-bold uppercase tracking-widest text-primary/60">
          Area of Interest <span className="text-red-500">*</span>
        </label>
        <select
          name="interest"
          value={formData.interest}
          onChange={handleChange}
          className={`w-full border-b ${errors.interest ? 'border-red-500' : 'border-primary/20'} py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary`}
          data-testid="select-interest"
        >
          <option>Membership Application</option>
          <option>Executive Physical</option>
          <option>Longevity Blueprint</option>
          <option>Corporate Wellness Programme</option>
          <option>Other Inquiry</option>
        </select>
        {errors.interest && <p className="text-xs text-red-500 mt-1" data-testid="error-interest">{errors.interest}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-mono font-bold uppercase tracking-widest text-primary/60">
          Message (Optional)
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full border border-primary/20 p-3 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary resize-none"
          placeholder="Tell us about your health goals or any specific concerns..."
          data-testid="textarea-message"
        />
      </div>

      {mutation.isError && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm" data-testid="consultation-error">
          {mutation.error instanceof Error ? mutation.error.message : "An error occurred. Please try again."}
        </div>
      )}

      <div className="pt-6">
        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-primary text-white py-4 font-mono text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          data-testid="button-submit-consultation"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              Submitting...
            </>
          ) : (
            <>
              Request Consultation <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>

      <p className="text-[10px] text-center text-muted-foreground font-mono uppercase tracking-widest opacity-60">
        We respect your privacy. Your information is secure.
      </p>
    </form>
  );
}
