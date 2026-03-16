import { useState, useCallback, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, Loader2, Stethoscope } from "lucide-react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import type { InsertAssessment } from "@shared/schema";

const SECTIONS = [
  { title: "Contact Details", subtitle: "" },
  { title: "Main Reason for Enquiring", subtitle: "Tell us what matters most to you" },
  { title: "Basic Medical Context", subtitle: "Help us understand your health background" },
  { title: "Lifestyle Snapshot", subtitle: "A quick look at your daily habits" },
  { title: "Readiness", subtitle: "Understanding where you are right now" },
];

const TOTAL_STEPS = SECTIONS.length;

const INTRO_TEXT = "Your answers will be reviewed by a doctor, not support staff. This assessment takes 2–3 minutes and helps us understand your priorities and recommend the most appropriate next step.";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  ageRange: string;
  helpWith: string[];
  successOutcome: string;
  diagnosedConditions: string[];
  prescriptionMedication: string;
  medicationsList: string;
  lifestyleStatement: string;
  sleepQuality: string;
  weeklyActivity: string;
  supportType: string;
  readiness: string;
  doctorNotes: string;
};

const initialFormData: FormData = {
  fullName: "",
  email: "",
  phone: "",
  ageRange: "",
  helpWith: [],
  successOutcome: "",
  diagnosedConditions: [],
  prescriptionMedication: "",
  medicationsList: "",
  lifestyleStatement: "",
  sleepQuality: "",
  weeklyActivity: "",
  supportType: "",
  readiness: "",
  doctorNotes: "",
};

const HELP_WITH_OPTIONS = [
  "Energy",
  "Weight/body composition",
  "Blood sugar/metabolic health",
  "Sleep",
  "Stress/mood",
  "Fitness/performance",
  "Healthy ageing/longevity",
  "Reducing medication reliance",
  "General optimisation",
];

const DIAGNOSED_CONDITIONS_OPTIONS = [
  "Prediabetes or type 2 diabetes",
  "High blood pressure",
  "High cholesterol",
  "Heart disease",
  "Fatty liver",
  "Thyroid issues",
  "Anxiety/depression",
  "None of these",
  "Other",
];

const AGE_RANGE_OPTIONS = [
  { label: "25–34", value: "25-34" },
  { label: "35–44", value: "35-44" },
  { label: "45–54", value: "45-54" },
  { label: "55–64", value: "55-64" },
  { label: "65+", value: "65+" },
];

const LIFESTYLE_OPTIONS = [
  "I'm fairly sedentary and my diet could be better",
  "I'm moderately active and eat reasonably well",
  "I'm active and health-conscious but want to optimise further",
  "I already follow a structured health or fitness routine",
];

const SLEEP_OPTIONS = [
  { label: "Poor", value: "Poor" },
  { label: "Average", value: "Average" },
  { label: "Good", value: "Good" },
];

const ACTIVITY_OPTIONS = [
  "Mostly sedentary (little or no exercise)",
  "Light activity (1–2 times per week)",
  "Moderately active (3–4 times per week)",
  "Very active (5+ times per week)",
];

const SUPPORT_TYPE_OPTIONS = [
  "Medical guidance and diagnostics",
  "Lifestyle and nutrition coaching",
  "A structured programme with accountability",
  "I'm not sure yet — I'd like advice",
];

const READINESS_OPTIONS = [
  "I'm ready to start now",
  "I'm exploring options and want to learn more",
  "I need convincing — I'm cautious but curious",
  "I'm enquiring for someone else",
];

function validateStep(step: number, data: FormData): Record<string, string> {
  const errors: Record<string, string> = {};

  switch (step) {
    case 0:
      if (!data.fullName.trim()) errors.fullName = "Full name is required";
      if (!data.email.trim()) errors.email = "Email address is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email address";
      if (!data.phone.trim()) errors.phone = "Phone number is required";
      if (!data.ageRange) errors.ageRange = "Please select your age range";
      break;
    case 1:
      if (data.helpWith.length === 0) errors.helpWith = "Please select at least one option";
      if (!data.successOutcome.trim()) errors.successOutcome = "This field is required";
      break;
    case 2:
      if (data.diagnosedConditions.length === 0) errors.diagnosedConditions = "Please select at least one option";
      if (!data.prescriptionMedication) errors.prescriptionMedication = "This field is required";
      if (data.prescriptionMedication === "Yes" && !data.medicationsList.trim()) errors.medicationsList = "Please list your main medications";
      break;
    case 3:
      if (!data.lifestyleStatement) errors.lifestyleStatement = "Please select an option";
      if (!data.sleepQuality) errors.sleepQuality = "Please select an option";
      if (!data.weeklyActivity) errors.weeklyActivity = "Please select an option";
      break;
    case 4:
      if (!data.supportType) errors.supportType = "Please select an option";
      if (!data.readiness) errors.readiness = "Please select an option";
      break;
  }

  return errors;
}

function RadioCards({ name, value, options, onChange, error }: {
  name: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (name: string, value: string) => void;
  error?: string;
}) {
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(name, opt.value)}
            className={`px-6 py-3 border transition-all duration-300 text-sm font-light ${
              value === opt.value
                ? "border-[#1D5536] bg-[#1D5536] text-[#F9F8F6]"
                : "border-gray-200 bg-white text-[#1A1A1A] hover:border-[#1D5536]/40"
            }`}
            data-testid={`radio-${name}-${opt.value.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-red-500 mt-2" role="alert">{error}</p>}
    </div>
  );
}

function SingleChoiceList({ name, value, options, onChange, error }: {
  name: string;
  value: string;
  options: string[];
  onChange: (name: string, value: string) => void;
  error?: string;
}) {
  return (
    <div>
      <div className="space-y-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(name, opt)}
            className={`w-full flex items-center gap-4 px-5 py-3.5 border transition-all duration-300 text-left ${
              value === opt
                ? "border-[#1D5536] bg-[#1D5536]/5"
                : "border-gray-200 bg-white hover:border-[#1D5536]/40"
            }`}
            data-testid={`choice-${name}-${opt.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}
          >
            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
              value === opt
                ? "border-[#1D5536] bg-[#1D5536]"
                : "border-gray-300"
            }`}>
              {value === opt && <span className="w-2 h-2 rounded-full bg-white" />}
            </span>
            <span className={`text-sm font-light ${value === opt ? "text-[#1D5536] font-normal" : "text-[#1A1A1A]"}`}>
              {opt}
            </span>
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-red-500 mt-2" role="alert">{error}</p>}
    </div>
  );
}

function CheckboxGroup({ name, values, options, onChange, error }: {
  name: string;
  values: string[];
  options: string[];
  onChange: (name: string, values: string[]) => void;
  error?: string;
}) {
  const toggle = (opt: string) => {
    if (opt === "None of these") {
      onChange(name, values.includes(opt) ? [] : [opt]);
      return;
    }
    const filtered = values.filter(v => v !== "None of these");
    if (filtered.includes(opt)) {
      onChange(name, filtered.filter(v => v !== opt));
    } else {
      onChange(name, [...filtered, opt]);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {options.map((opt) => {
          const isSelected = values.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => toggle(opt)}
              className={`px-5 py-3 border transition-all duration-300 text-sm font-light flex items-center gap-2 ${
                isSelected
                  ? "border-[#1D5536] bg-[#1D5536] text-[#F9F8F6]"
                  : "border-gray-200 bg-white text-[#1A1A1A] hover:border-[#1D5536]/40"
              }`}
              data-testid={`checkbox-${name}-${opt.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '')}`}
            >
              <span className={`w-4 h-4 border flex items-center justify-center transition-all ${
                isSelected ? "border-white bg-white/20" : "border-gray-300"
              }`}>
                {isSelected && (
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      {error && <p className="text-xs text-red-500 mt-2" role="alert">{error}</p>}
    </div>
  );
}

function TextInput({ label, name, value, onChange, error, placeholder, type = "text", required = true }: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-xs font-heading font-bold uppercase tracking-[0.15em] text-[#1A1A1A]/60">
        {label} {required && <span className="text-[#C9A96E]">*</span>}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full border-b ${error ? "border-red-400" : "border-gray-200"} py-3 focus:outline-none focus:border-[#1D5536] transition-colors bg-transparent text-[#1A1A1A] placeholder:text-gray-300 text-sm`}
        data-testid={`input-${name}`}
      />
      {error && <p className="text-xs text-red-500 mt-1" role="alert">{error}</p>}
    </div>
  );
}

function TextArea({ label, name, value, onChange, error, placeholder, required = true }: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-xs font-heading font-bold uppercase tracking-[0.15em] text-[#1A1A1A]/60">
        {label} {required && <span className="text-[#C9A96E]">*</span>}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        rows={4}
        placeholder={placeholder}
        className={`w-full border ${error ? "border-red-400" : "border-gray-200"} p-4 focus:outline-none focus:border-[#1D5536] transition-colors bg-white text-[#1A1A1A] placeholder:text-gray-300 resize-none text-sm`}
        data-testid={`textarea-${name}`}
      />
      {error && <p className="text-xs text-red-500 mt-1" role="alert">{error}</p>}
    </div>
  );
}

function ConditionalField({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="pt-3 pl-4 border-l-2 border-[#C9A96E]/30">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

async function submitAssessment(data: InsertAssessment) {
  const response = await fetch("/api/assessments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to submit assessment");
  }
  return response.json();
}

export default function AssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [direction, setDirection] = useState(1);

  const mutation = useMutation({
    mutationFn: submitAssessment,
  });

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }, [errors]);

  const handleRadioChange = useCallback((name: string, value: string) => {
    setFormData((prev) => {
      const updates: Partial<FormData> = { [name]: value };
      if (name === "prescriptionMedication" && value !== "Yes") {
        updates.medicationsList = "";
      }
      return { ...prev, ...updates };
    });
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }, [errors]);

  const handleCheckboxChange = useCallback((name: string, values: string[]) => {
    setFormData((prev) => ({ ...prev, [name]: values }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }, [errors]);

  const goNext = () => {
    const stepErrors = validateStep(currentStep, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setDirection(1);
    setCurrentStep((prev) => Math.min(prev + 1, TOTAL_STEPS - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setErrors({});
    setDirection(-1);
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = () => {
    const stepErrors = validateStep(currentStep, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    const submissionData: InsertAssessment = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      ageRange: formData.ageRange,
      helpWith: formData.helpWith.join(", "),
      successOutcome: formData.successOutcome,
      diagnosedConditions: formData.diagnosedConditions.join(", "),
      prescriptionMedication: formData.prescriptionMedication,
      medicationsList: formData.prescriptionMedication === "Yes" ? formData.medicationsList : undefined,
      lifestyleStatement: formData.lifestyleStatement,
      sleepQuality: formData.sleepQuality,
      weeklyActivity: formData.weeklyActivity,
      supportType: formData.supportType,
      readiness: formData.readiness,
      doctorNotes: formData.doctorNotes.trim() || undefined,
    };
    mutation.mutate(submissionData);
  };

  const isLastStep = currentStep === TOTAL_STEPS - 1;
  const progressPercent = ((currentStep + 1) / TOTAL_STEPS) * 100;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (mutation.isSuccess) {
    return (
      <Layout>
        <PageHead
          title="Assessment Submitted"
          description="Thank you for completing the Thrive Doctor health assessment."
        />
        <div className="pt-40 pb-32 px-6 bg-[#F9F8F6] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg w-full text-center py-20"
          >
            <div className="w-20 h-20 mx-auto bg-[#1D5536] rounded-full flex items-center justify-center mb-8">
              <CheckCircle className="text-[#C9A96E]" size={40} />
            </div>
            <h1 className="font-serif text-4xl text-[#1A1A1A] mb-4" data-testid="text-assessment-success">
              Thank You
            </h1>
            <p className="text-gray-600 font-light leading-relaxed mb-10" data-testid="text-success-message">
              Your assessment has been submitted. A doctor from the Thrive team will review your answers and be in touch to discuss your recommended next step.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors duration-300"
              data-testid="link-back-home"
            >
              Return Home <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </Layout>
    );
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <Layout>
      <PageHead
        title="Health Assessment"
        description="Complete a short health assessment reviewed by a Thrive Doctor. Takes 2–3 minutes."
      />
      <div className="pt-28">
        <div className="sticky top-[72px] z-40 bg-[#F9F8F6]/95 backdrop-blur-md">
          <div className="container mx-auto px-6 md:px-12">
            <div className="h-[2px] bg-gray-100">
              <motion.div
                className="h-full bg-[#1D5536]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-8 pb-16 px-6">
        <div className="container mx-auto max-w-2xl">
          {currentStep > 0 && (
            <button
              type="button"
              onClick={goBack}
              className="flex items-center gap-2 text-gray-400 hover:text-[#1A1A1A] transition-colors font-heading text-[11px] uppercase tracking-[0.15em] mb-8"
              data-testid="button-prev-step"
            >
              <ArrowLeft size={14} /> Back
            </button>
          )}

          <div className="mb-8">
            <p className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] mb-2" data-testid="text-step-indicator">
              Step {currentStep + 1} of {TOTAL_STEPS}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl text-[#1A1A1A]" data-testid="text-section-title">
              {SECTIONS[currentStep].title}
            </h1>
            {SECTIONS[currentStep].subtitle && (
              <p className="text-gray-500 font-light mt-2" data-testid="text-section-subtitle">
                {SECTIONS[currentStep].subtitle}
              </p>
            )}
          </div>

          {currentStep === 0 && (
            <div className="mb-10 flex gap-4 items-start" data-testid="intro-message-block">
              <div className="flex-shrink-0 mt-0.5">
                <div className="w-9 h-9 rounded-full bg-[#1D5536]/8 flex items-center justify-center">
                  <Stethoscope size={16} className="text-[#1D5536]" aria-hidden="true" />
                </div>
              </div>
              <div>
                <p className="font-serif text-base text-[#1D5536] mb-1">Reviewed by a Doctor</p>
                <p className="text-sm text-gray-500 font-light leading-relaxed" data-testid="text-intro-message">
                  {INTRO_TEXT}
                </p>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {currentStep === 0 && (
                <StepContactDetails data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
              {currentStep === 1 && (
                <StepMainReason data={formData} errors={errors} onChange={handleInputChange} onCheckboxChange={handleCheckboxChange} />
              )}
              {currentStep === 2 && (
                <StepMedicalContext data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} onCheckboxChange={handleCheckboxChange} />
              )}
              {currentStep === 3 && (
                <StepLifestyle data={formData} errors={errors} onRadioChange={handleRadioChange} />
              )}
              {currentStep === 4 && (
                <StepReadiness data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
            </motion.div>
          </AnimatePresence>

          {mutation.isError && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm" role="alert" data-testid="assessment-error">
              {mutation.error instanceof Error ? mutation.error.message : "Something went wrong. Please try again."}
            </div>
          )}

          <div className="flex justify-end mt-12 pt-8 border-t border-gray-100">
            {isLastStep ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={mutation.isPending}
                className="flex items-center gap-3 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-submit-assessment"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="animate-spin" size={14} /> Submitting...
                  </>
                ) : (
                  <>
                    Submit Assessment <ArrowRight size={14} />
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={goNext}
                className="flex items-center gap-3 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors duration-300"
                data-testid="button-next-step"
              >
                Continue <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

type StepProps = {
  data: FormData;
  errors: Record<string, string>;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onRadioChange?: (name: string, value: string) => void;
  onCheckboxChange?: (name: string, values: string[]) => void;
};

function StepContactDetails({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-8">
      <TextInput label="Full Name" name="fullName" value={data.fullName} onChange={onChange!} error={errors.fullName} placeholder="Jane Smith" />
      <TextInput label="Email Address" name="email" value={data.email} onChange={onChange!} error={errors.email} placeholder="jane@example.com" type="email" />
      <TextInput label="Phone Number" name="phone" value={data.phone} onChange={onChange!} error={errors.phone} placeholder="+44 20 1234 5678" type="tel" />
      <div className="space-y-3">
        <p className="text-xs font-heading font-bold uppercase tracking-[0.15em] text-[#1A1A1A]/60">
          Age Range <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards
          name="ageRange"
          value={data.ageRange}
          options={AGE_RANGE_OPTIONS}
          onChange={onRadioChange!}
          error={errors.ageRange}
        />
      </div>
    </div>
  );
}

function StepMainReason({ data, errors, onChange, onCheckboxChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          What would you most like help with? <span className="text-[#C9A96E]">*</span>
        </p>
        <p className="text-xs text-gray-400 font-light">Select all that apply</p>
        <CheckboxGroup
          name="helpWith"
          values={data.helpWith}
          options={HELP_WITH_OPTIONS}
          onChange={onCheckboxChange!}
          error={errors.helpWith}
        />
      </div>
      <TextArea
        label="What would a successful outcome look like for you over the next 3–6 months?"
        name="successOutcome"
        value={data.successOutcome}
        onChange={onChange!}
        error={errors.successOutcome}
        placeholder="Describe what success would look like for you..."
      />
    </div>
  );
}

function StepMedicalContext({ data, errors, onChange, onRadioChange, onCheckboxChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Have you been diagnosed with any of the following? <span className="text-[#C9A96E]">*</span>
        </p>
        <p className="text-xs text-gray-400 font-light">Select all that apply</p>
        <CheckboxGroup
          name="diagnosedConditions"
          values={data.diagnosedConditions}
          options={DIAGNOSED_CONDITIONS_OPTIONS}
          onChange={onCheckboxChange!}
          error={errors.diagnosedConditions}
        />
      </div>
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Are you currently taking prescription medication? <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards
          name="prescriptionMedication"
          value={data.prescriptionMedication}
          options={[{ label: "Yes", value: "Yes" }, { label: "No", value: "No" }]}
          onChange={onRadioChange!}
          error={errors.prescriptionMedication}
        />
        <ConditionalField show={data.prescriptionMedication === "Yes"}>
          <TextArea
            label="Please list the main medications"
            name="medicationsList"
            value={data.medicationsList}
            onChange={onChange!}
            error={errors.medicationsList}
            placeholder="List your current medications..."
          />
        </ConditionalField>
      </div>
    </div>
  );
}

function StepLifestyle({ data, errors, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Which statement best describes your current lifestyle? <span className="text-[#C9A96E]">*</span>
        </p>
        <SingleChoiceList
          name="lifestyleStatement"
          value={data.lifestyleStatement}
          options={LIFESTYLE_OPTIONS}
          onChange={onRadioChange!}
          error={errors.lifestyleStatement}
        />
      </div>
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          How would you describe your sleep at the moment? <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards
          name="sleepQuality"
          value={data.sleepQuality}
          options={SLEEP_OPTIONS}
          onChange={onRadioChange!}
          error={errors.sleepQuality}
        />
      </div>
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          On average, how active are you each week? <span className="text-[#C9A96E]">*</span>
        </p>
        <SingleChoiceList
          name="weeklyActivity"
          value={data.weeklyActivity}
          options={ACTIVITY_OPTIONS}
          onChange={onRadioChange!}
          error={errors.weeklyActivity}
        />
      </div>
    </div>
  );
}

function StepReadiness({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          What kind of support are you most open to right now? <span className="text-[#C9A96E]">*</span>
        </p>
        <SingleChoiceList
          name="supportType"
          value={data.supportType}
          options={SUPPORT_TYPE_OPTIONS}
          onChange={onRadioChange!}
          error={errors.supportType}
        />
      </div>
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          How ready are you to take action on your health right now? <span className="text-[#C9A96E]">*</span>
        </p>
        <SingleChoiceList
          name="readiness"
          value={data.readiness}
          options={READINESS_OPTIONS}
          onChange={onRadioChange!}
          error={errors.readiness}
        />
      </div>
      <TextArea
        label="Is there anything important you would like your doctor to know before reviewing your answers?"
        name="doctorNotes"
        value={data.doctorNotes}
        onChange={onChange!}
        placeholder="Optional — share anything else you think is relevant..."
        required={false}
      />
    </div>
  );
}
