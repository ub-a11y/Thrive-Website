import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, Loader2, X, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import { PageHead } from "@/components/page-head";
import type { InsertAssessment } from "@shared/schema";

const SECTIONS = [
  { title: "Personal Details", subtitle: "Let's start with the basics" },
  { title: "Medical History", subtitle: "Help us understand your health background" },
  { title: "Lifestyle & Routine", subtitle: "Tell us about your daily habits" },
  { title: "Mental Fitness", subtitle: "Your emotional wellbeing matters" },
  { title: "Substance Use", subtitle: "Confidential and judgement-free" },
  { title: "Additional Questions", subtitle: "A few more things we'd like to know" },
  { title: "Consent & Preferences", subtitle: "Almost there" },
];

const TOTAL_STEPS = SECTIONS.length + 1;

type FormData = {
  fullName: string;
  phone: string;
  dateOfBirth: string;
  diagnosedConditions: string;
  diagnosedConditionsDetails: string;
  currentMedications: string;
  currentMedicationsDetails: string;
  previousSurgeries: string;
  previousSurgeriesDetails: string;
  familyHistory: string;
  familyHistoryDetails: string;
  allergies: string;
  allergiesDetails: string;
  exerciseRoutine: string;
  dietDescription: string;
  stressManagement: string;
  sleepHours: string;
  stressFrequency: string;
  anxietyFrequency: string;
  mentalHealthSupport: string;
  mentalHealthSupportDetails: string;
  smokingStatus: string;
  smokingDetails: string;
  recreationalDrugs: string;
  recreationalDrugsDetails: string;
  alcoholConsumption: string;
  alcoholUnits: string;
  healthGoals: string;
  pastProgrammes: string;
  healthSatisfaction: string;
  gdprConsent: string;
  accessibilityNeeds: string;
  accessibilityNeedsDetails: string;
  additionalComments: string;
};

const initialFormData: FormData = {
  fullName: "",
  phone: "",
  dateOfBirth: "",
  diagnosedConditions: "",
  diagnosedConditionsDetails: "",
  currentMedications: "",
  currentMedicationsDetails: "",
  previousSurgeries: "",
  previousSurgeriesDetails: "",
  familyHistory: "",
  familyHistoryDetails: "",
  allergies: "",
  allergiesDetails: "",
  exerciseRoutine: "",
  dietDescription: "",
  stressManagement: "",
  sleepHours: "",
  stressFrequency: "",
  anxietyFrequency: "",
  mentalHealthSupport: "",
  mentalHealthSupportDetails: "",
  smokingStatus: "",
  smokingDetails: "",
  recreationalDrugs: "",
  recreationalDrugsDetails: "",
  alcoholConsumption: "",
  alcoholUnits: "",
  healthGoals: "",
  pastProgrammes: "",
  healthSatisfaction: "",
  gdprConsent: "",
  accessibilityNeeds: "",
  accessibilityNeedsDetails: "",
  additionalComments: "",
};

const REQUIRED_BY_STEP: Record<number, (keyof FormData)[]> = {
  0: ["fullName", "phone", "dateOfBirth"],
  1: ["diagnosedConditions", "currentMedications", "previousSurgeries", "familyHistory", "allergies"],
  2: ["exerciseRoutine", "dietDescription", "stressManagement", "sleepHours"],
  3: ["stressFrequency", "anxietyFrequency", "mentalHealthSupport"],
  4: ["smokingStatus", "recreationalDrugs", "alcoholConsumption"],
  5: ["healthGoals", "pastProgrammes", "healthSatisfaction"],
  6: ["gdprConsent", "accessibilityNeeds"],
};

const CONDITIONAL_REQUIRED: Record<string, { parent: keyof FormData; trigger: string; }> = {
  diagnosedConditionsDetails: { parent: "diagnosedConditions", trigger: "Yes" },
  currentMedicationsDetails: { parent: "currentMedications", trigger: "Yes" },
  previousSurgeriesDetails: { parent: "previousSurgeries", trigger: "Yes" },
  familyHistoryDetails: { parent: "familyHistory", trigger: "Yes" },
  allergiesDetails: { parent: "allergies", trigger: "Yes" },
  mentalHealthSupportDetails: { parent: "mentalHealthSupport", trigger: "Yes" },
  smokingDetails: { parent: "smokingStatus", trigger: "Yes" },
  recreationalDrugsDetails: { parent: "recreationalDrugs", trigger: "Yes" },
  alcoholUnits: { parent: "alcoholConsumption", trigger: "Yes" },
  accessibilityNeedsDetails: { parent: "accessibilityNeeds", trigger: "Yes" },
};

function validateStep(step: number, data: FormData): Record<string, string> {
  const errors: Record<string, string> = {};
  const required = REQUIRED_BY_STEP[step] || [];

  for (const field of required) {
    if (!data[field] || data[field].trim() === "") {
      errors[field] = "This field is required";
    }
  }

  if (step === 6 && data.gdprConsent === "No") {
    errors.gdprConsent = "You must consent to data processing to submit this assessment";
  }

  for (const [condField, config] of Object.entries(CONDITIONAL_REQUIRED)) {
    const parentStep = Object.entries(REQUIRED_BY_STEP).find(([, fields]) =>
      fields.includes(config.parent)
    );
    if (parentStep && parseInt(parentStep[0]) === step) {
      if (data[config.parent] === config.trigger && (!data[condField as keyof FormData] || data[condField as keyof FormData].trim() === "")) {
        errors[condField] = "Please provide details";
      }
    }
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

function FrequencyScale({ name, value, onChange, error }: {
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  error?: string;
}) {
  const options = ["Never", "Rarely", "Sometimes", "Often", "Very Often"];
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(name, opt)}
            className={`px-4 py-2.5 border text-sm transition-all duration-300 font-light ${
              value === opt
                ? "border-[#1D5536] bg-[#1D5536] text-[#F9F8F6]"
                : "border-gray-200 bg-white text-[#1A1A1A] hover:border-[#1D5536]/40"
            }`}
            data-testid={`scale-${name}-${opt.toLowerCase().replace(/\s+/g, '-')}`}
          >
            {opt}
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-red-500 mt-2" role="alert">{error}</p>}
    </div>
  );
}

function SatisfactionScale({ value, onChange, error }: {
  value: string;
  onChange: (name: string, value: string) => void;
  error?: string;
}) {
  const labels = [
    { value: "1", label: "Not at all satisfied" },
    { value: "2", label: "Slightly satisfied" },
    { value: "3", label: "Moderately satisfied" },
    { value: "4", label: "Very satisfied" },
    { value: "5", label: "Extremely satisfied" },
  ];
  return (
    <div>
      <div className="space-y-2">
        {labels.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange("healthSatisfaction", item.value)}
            className={`w-full flex items-center gap-4 px-5 py-3.5 border transition-all duration-300 text-left ${
              value === item.value
                ? "border-[#1D5536] bg-[#1D5536]/5"
                : "border-gray-200 bg-white hover:border-[#1D5536]/40"
            }`}
            data-testid={`satisfaction-${item.value}`}
          >
            <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-serif transition-all ${
              value === item.value
                ? "border-[#1D5536] bg-[#1D5536] text-white"
                : "border-gray-300 text-gray-400"
            }`}>
              {item.value}
            </span>
            <span className={`text-sm font-light ${value === item.value ? "text-[#1D5536] font-normal" : "text-[#1A1A1A]"}`}>
              {item.label}
            </span>
          </button>
        ))}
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
      for (const [childField, config] of Object.entries(CONDITIONAL_REQUIRED)) {
        if (config.parent === name && value !== config.trigger) {
          updates[childField as keyof FormData] = "";
        }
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

  const goNext = () => {
    if (currentStep < SECTIONS.length) {
      const stepErrors = validateStep(currentStep, formData);
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        return;
      }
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
    const cleanedData: Partial<FormData> = {};
    Object.entries(CONDITIONAL_REQUIRED).forEach(([field, config]) => {
      if (formData[config.parent] !== config.trigger) {
        cleanedData[field as keyof FormData] = undefined;
      }
    });
    const submissionData: InsertAssessment = { ...formData, ...cleanedData };
    mutation.mutate(submissionData);
  };

  const isReviewStep = currentStep === SECTIONS.length;

  const progressPercent = ((currentStep + 1) / TOTAL_STEPS) * 100;

  if (mutation.isSuccess) {
    return (
      <div className="min-h-screen bg-[#F9F8F6] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-lg w-full text-center py-20"
        >
          <div className="w-20 h-20 mx-auto bg-[#1D5536] rounded-full flex items-center justify-center mb-8">
            <CheckCircle className="text-[#C9A96E]" size={40} />
          </div>
          <h1 className="font-serif text-4xl text-[#1A1A1A] mb-4" data-testid="text-assessment-success">
            Assessment Submitted
          </h1>
          <p className="text-gray-600 font-light leading-relaxed mb-10" data-testid="text-success-message">
            Thank you for completing the Thrive Doctor Health Assessment. Our medical team will review your responses and be in touch to discuss your personalised longevity plan.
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
    );
  }

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6]">
      <PageHead
        title="Longevity Health Assessment"
        description="Complete your confidential health assessment for Thrive Doctor. Covers medical history, lifestyle, mental fitness, and health goals to build your personalised longevity plan."
      />
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#F9F8F6]/95 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-2" data-testid="link-assessment-home">
              <span className="text-[#C9A96E] text-lg">✦</span>
              <span className="font-serif text-lg tracking-widest uppercase text-[#1D5536]">Thrive Doctor</span>
            </Link>
            <Link
              href="/"
              className="p-2 text-gray-400 hover:text-[#1A1A1A] transition-colors"
              aria-label="Close assessment"
              data-testid="button-close-assessment"
            >
              <X size={20} />
            </Link>
          </div>
          <div className="h-[2px] bg-gray-100 -mx-6 md:-mx-12">
            <motion.div
              className="h-full bg-[#1D5536]"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>

      <div className="pt-24 pb-16 px-6">
        <div className="container mx-auto max-w-2xl">
          <div className="mb-8">
            <p className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] mb-2" data-testid="text-step-indicator">
              {isReviewStep ? "Review" : `Step ${currentStep + 1} of ${SECTIONS.length}`}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl text-[#1A1A1A]" data-testid="text-section-title">
              {isReviewStep ? "Review Your Answers" : SECTIONS[currentStep].title}
            </h1>
            <p className="text-gray-500 font-light mt-2" data-testid="text-section-subtitle">
              {isReviewStep ? "Please check everything looks correct before submitting" : SECTIONS[currentStep].subtitle}
            </p>
          </div>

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
                <StepPersonalDetails data={formData} errors={errors} onChange={handleInputChange} />
              )}
              {currentStep === 1 && (
                <StepMedicalHistory data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
              {currentStep === 2 && (
                <StepLifestyle data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
              {currentStep === 3 && (
                <StepMentalFitness data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
              {currentStep === 4 && (
                <StepSubstanceUse data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
              {currentStep === 5 && (
                <StepAdditionalQuestions data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
              {currentStep === 6 && (
                <StepConsent data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
              {isReviewStep && (
                <ReviewStep data={formData} onEditStep={(step) => { setDirection(-1); setCurrentStep(step); }} />
              )}
            </motion.div>
          </AnimatePresence>

          {mutation.isError && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm" role="alert" data-testid="assessment-error">
              {mutation.error instanceof Error ? mutation.error.message : "Something went wrong. Please try again."}
            </div>
          )}

          <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-100">
            {currentStep > 0 ? (
              <button
                type="button"
                onClick={goBack}
                className="flex items-center gap-2 text-gray-500 hover:text-[#1A1A1A] transition-colors font-heading text-[11px] uppercase tracking-[0.15em]"
                data-testid="button-prev-step"
              >
                <ArrowLeft size={14} /> Back
              </button>
            ) : (
              <div />
            )}

            {isReviewStep ? (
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
    </div>
  );
}

type StepProps = {
  data: FormData;
  errors: Record<string, string>;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onRadioChange?: (name: string, value: string) => void;
};

function StepPersonalDetails({ data, errors, onChange }: StepProps) {
  return (
    <div className="space-y-8">
      <TextInput label="Full Name" name="fullName" value={data.fullName} onChange={onChange} error={errors.fullName} placeholder="Dr. Jane Smith" />
      <TextInput label="Phone Number" name="phone" value={data.phone} onChange={onChange} error={errors.phone} placeholder="+44 20 1234 5678" type="tel" />
      <TextInput label="Date of Birth" name="dateOfBirth" value={data.dateOfBirth} onChange={onChange} error={errors.dateOfBirth} type="date" />
    </div>
  );
}

function YesNoQuestion({ label, name, value, detailsName, detailsValue, detailsPlaceholder, errors, onRadioChange, onChange }: {
  label: string;
  name: string;
  value: string;
  detailsName: string;
  detailsValue: string;
  detailsPlaceholder: string;
  errors: Record<string, string>;
  onRadioChange: (name: string, value: string) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-[#1A1A1A] font-light">
        {label} <span className="text-[#C9A96E]">*</span>
      </p>
      <RadioCards
        name={name}
        value={value}
        options={[{ label: "Yes", value: "Yes" }, { label: "No", value: "No" }]}
        onChange={onRadioChange}
        error={errors[name]}
      />
      <ConditionalField show={value === "Yes"}>
        <TextArea
          label="If yes, please provide details"
          name={detailsName}
          value={detailsValue}
          onChange={onChange}
          error={errors[detailsName]}
          placeholder={detailsPlaceholder}
        />
      </ConditionalField>
    </div>
  );
}

function StepMedicalHistory({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <YesNoQuestion
        label="Have you been diagnosed with any medical conditions?"
        name="diagnosedConditions"
        value={data.diagnosedConditions}
        detailsName="diagnosedConditionsDetails"
        detailsValue={data.diagnosedConditionsDetails}
        detailsPlaceholder="Please list your diagnosed conditions..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
      <YesNoQuestion
        label="Are you currently taking any medications or supplements?"
        name="currentMedications"
        value={data.currentMedications}
        detailsName="currentMedicationsDetails"
        detailsValue={data.currentMedicationsDetails}
        detailsPlaceholder="Please list your current medications and supplements..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
      <YesNoQuestion
        label="Have you had any previous surgeries or hospitalisations?"
        name="previousSurgeries"
        value={data.previousSurgeries}
        detailsName="previousSurgeriesDetails"
        detailsValue={data.previousSurgeriesDetails}
        detailsPlaceholder="Please describe your surgical history..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
      <YesNoQuestion
        label="Is there a history of chronic illness in your family?"
        name="familyHistory"
        value={data.familyHistory}
        detailsName="familyHistoryDetails"
        detailsValue={data.familyHistoryDetails}
        detailsPlaceholder="Please describe any family health history..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
      <YesNoQuestion
        label="Do you have any known allergies?"
        name="allergies"
        value={data.allergies}
        detailsName="allergiesDetails"
        detailsValue={data.allergiesDetails}
        detailsPlaceholder="Please list your known allergies..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
    </div>
  );
}

function StepLifestyle({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <TextArea
        label="Describe your current exercise routine"
        name="exerciseRoutine"
        value={data.exerciseRoutine}
        onChange={onChange}
        error={errors.exerciseRoutine}
        placeholder="e.g. I run 3 times a week, do yoga on weekends..."
      />
      <TextArea
        label="Describe your typical daily diet"
        name="dietDescription"
        value={data.dietDescription}
        onChange={onChange}
        error={errors.dietDescription}
        placeholder="e.g. Mostly plant-based with occasional fish, I avoid dairy..."
      />
      <TextArea
        label="How do you manage stress in your daily life?"
        name="stressManagement"
        value={data.stressManagement}
        onChange={onChange}
        error={errors.stressManagement}
        placeholder="e.g. Meditation, walking, journaling..."
      />
      <div className="space-y-3">
        <p className="text-xs font-heading font-bold uppercase tracking-[0.15em] text-[#1A1A1A]/60">
          On average, how many hours of sleep do you get per night? <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards
          name="sleepHours"
          value={data.sleepHours}
          options={[
            { label: "Less than 5", value: "Less than 5" },
            { label: "5–6", value: "5-6" },
            { label: "6–7", value: "6-7" },
            { label: "7–8", value: "7-8" },
            { label: "8+", value: "8+" },
          ]}
          onChange={onRadioChange!}
          error={errors.sleepHours}
        />
      </div>
    </div>
  );
}

function StepMentalFitness({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          How often do you feel stressed? <span className="text-[#C9A96E]">*</span>
        </p>
        <FrequencyScale name="stressFrequency" value={data.stressFrequency} onChange={onRadioChange!} error={errors.stressFrequency} />
      </div>
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          How often do you experience anxiety or low mood? <span className="text-[#C9A96E]">*</span>
        </p>
        <FrequencyScale name="anxietyFrequency" value={data.anxietyFrequency} onChange={onRadioChange!} error={errors.anxietyFrequency} />
      </div>
      <YesNoQuestion
        label="Have you ever sought professional mental health support?"
        name="mentalHealthSupport"
        value={data.mentalHealthSupport}
        detailsName="mentalHealthSupportDetails"
        detailsValue={data.mentalHealthSupportDetails}
        detailsPlaceholder="Please describe the type of support you received..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
    </div>
  );
}

function StepSubstanceUse({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <YesNoQuestion
        label="Do you currently smoke or use tobacco products?"
        name="smokingStatus"
        value={data.smokingStatus}
        detailsName="smokingDetails"
        detailsValue={data.smokingDetails}
        detailsPlaceholder="Please provide details (type, frequency)..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
      <YesNoQuestion
        label="Do you use any recreational drugs?"
        name="recreationalDrugs"
        value={data.recreationalDrugs}
        detailsName="recreationalDrugsDetails"
        detailsValue={data.recreationalDrugsDetails}
        detailsPlaceholder="Please provide details..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Do you drink alcohol? <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards
          name="alcoholConsumption"
          value={data.alcoholConsumption}
          options={[{ label: "Yes", value: "Yes" }, { label: "No", value: "No" }]}
          onChange={onRadioChange!}
          error={errors.alcoholConsumption}
        />
        <ConditionalField show={data.alcoholConsumption === "Yes"}>
          <TextInput
            label="Approximately how many units per week?"
            name="alcoholUnits"
            value={data.alcoholUnits}
            onChange={onChange}
            error={errors.alcoholUnits}
            placeholder="e.g. 10"
          />
        </ConditionalField>
      </div>
    </div>
  );
}

function StepAdditionalQuestions({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <TextArea
        label="What are your main health and wellness goals?"
        name="healthGoals"
        value={data.healthGoals}
        onChange={onChange}
        error={errors.healthGoals}
        placeholder="e.g. Improve energy levels, optimise sleep, prevent chronic disease..."
      />
      <TextArea
        label="Have you participated in any health or wellness programmes before?"
        name="pastProgrammes"
        value={data.pastProgrammes}
        onChange={onChange}
        error={errors.pastProgrammes}
        placeholder="e.g. Weight management programme, meditation retreat..."
      />
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          On a scale of 1 to 5, how satisfied are you with your current health? <span className="text-[#C9A96E]">*</span>
        </p>
        <SatisfactionScale value={data.healthSatisfaction} onChange={onRadioChange!} error={errors.healthSatisfaction} />
      </div>
    </div>
  );
}

function StepConsent({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          I consent to Thrive Doctor storing and processing my health data in accordance with GDPR regulations for the purpose of providing personalised health recommendations. <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards
          name="gdprConsent"
          value={data.gdprConsent}
          options={[
            { label: "I consent", value: "Yes" },
            { label: "I do not consent", value: "No" },
          ]}
          onChange={onRadioChange!}
          error={errors.gdprConsent}
        />
      </div>
      <YesNoQuestion
        label="Do you have any accessibility needs we should be aware of?"
        name="accessibilityNeeds"
        value={data.accessibilityNeeds}
        detailsName="accessibilityNeedsDetails"
        detailsValue={data.accessibilityNeedsDetails}
        detailsPlaceholder="Please describe your accessibility requirements..."
        errors={errors}
        onRadioChange={onRadioChange!}
        onChange={onChange}
      />
      <TextArea
        label="Is there anything else you'd like us to know?"
        name="additionalComments"
        value={data.additionalComments}
        onChange={onChange}
        placeholder="Any additional information, concerns, or questions..."
        required={false}
      />
    </div>
  );
}

function ReviewStep({ data, onEditStep }: { data: FormData; onEditStep: (step: number) => void }) {
  const satisfactionLabels: Record<string, string> = {
    "1": "Not at all satisfied",
    "2": "Slightly satisfied",
    "3": "Moderately satisfied",
    "4": "Very satisfied",
    "5": "Extremely satisfied",
  };

  const sections = [
    {
      title: "Personal Details",
      step: 0,
      items: [
        { label: "Full Name", value: data.fullName },
        { label: "Phone", value: data.phone },
        { label: "Date of Birth", value: data.dateOfBirth },
      ],
    },
    {
      title: "Medical History",
      step: 1,
      items: [
        { label: "Diagnosed conditions", value: data.diagnosedConditions, details: data.diagnosedConditions === "Yes" ? data.diagnosedConditionsDetails : undefined },
        { label: "Current medications", value: data.currentMedications, details: data.currentMedications === "Yes" ? data.currentMedicationsDetails : undefined },
        { label: "Previous surgeries", value: data.previousSurgeries, details: data.previousSurgeries === "Yes" ? data.previousSurgeriesDetails : undefined },
        { label: "Family history", value: data.familyHistory, details: data.familyHistory === "Yes" ? data.familyHistoryDetails : undefined },
        { label: "Allergies", value: data.allergies, details: data.allergies === "Yes" ? data.allergiesDetails : undefined },
      ],
    },
    {
      title: "Lifestyle & Routine",
      step: 2,
      items: [
        { label: "Exercise routine", value: data.exerciseRoutine },
        { label: "Daily diet", value: data.dietDescription },
        { label: "Stress management", value: data.stressManagement },
        { label: "Sleep hours", value: data.sleepHours },
      ],
    },
    {
      title: "Mental Fitness",
      step: 3,
      items: [
        { label: "Stress frequency", value: data.stressFrequency },
        { label: "Anxiety frequency", value: data.anxietyFrequency },
        { label: "Mental health support", value: data.mentalHealthSupport, details: data.mentalHealthSupport === "Yes" ? data.mentalHealthSupportDetails : undefined },
      ],
    },
    {
      title: "Substance Use",
      step: 4,
      items: [
        { label: "Smoking", value: data.smokingStatus, details: data.smokingStatus === "Yes" ? data.smokingDetails : undefined },
        { label: "Recreational drugs", value: data.recreationalDrugs, details: data.recreationalDrugs === "Yes" ? data.recreationalDrugsDetails : undefined },
        { label: "Alcohol", value: data.alcoholConsumption, details: data.alcoholConsumption === "Yes" ? `${data.alcoholUnits || "—"} units/week` : undefined },
      ],
    },
    {
      title: "Additional Questions",
      step: 5,
      items: [
        { label: "Health goals", value: data.healthGoals },
        { label: "Past programmes", value: data.pastProgrammes },
        { label: "Health satisfaction", value: data.healthSatisfaction ? `${data.healthSatisfaction}/5 — ${satisfactionLabels[data.healthSatisfaction] || ""}` : "" },
      ],
    },
    {
      title: "Consent & Preferences",
      step: 6,
      items: [
        { label: "GDPR consent", value: data.gdprConsent === "Yes" ? "Consented" : "Not consented" },
        { label: "Accessibility needs", value: data.accessibilityNeeds, details: data.accessibilityNeeds === "Yes" ? data.accessibilityNeedsDetails : undefined },
        { label: "Additional comments", value: data.additionalComments || "—" },
      ],
    },
  ];

  return (
    <div className="space-y-8" data-testid="review-step">
      {sections.map((section) => (
        <div key={section.step} className="border border-gray-100 bg-white">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h3 className="font-serif text-lg text-[#1A1A1A]">{section.title}</h3>
            <button
              type="button"
              onClick={() => onEditStep(section.step)}
              className="text-[#C9A96E] hover:text-[#1D5536] font-heading text-[10px] uppercase tracking-[0.15em] transition-colors"
              data-testid={`button-edit-step-${section.step}`}
            >
              Edit
            </button>
          </div>
          <div className="px-6 py-4 space-y-3">
            {section.items.map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:gap-4">
                <span className="text-xs uppercase tracking-wide text-gray-400 font-heading sm:w-40 shrink-0">{item.label}</span>
                <div className="text-sm text-[#1A1A1A] font-light">
                  <span>{item.value}</span>
                  {item.details && (
                    <span className="block text-gray-500 text-xs mt-1">{item.details}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}