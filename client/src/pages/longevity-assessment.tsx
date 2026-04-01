import { useState, useCallback, useEffect, useMemo } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, Loader2, Stethoscope } from "lucide-react";
import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import type { InsertLongevityAssessment } from "@shared/schema";

const SECTIONS = [
  { title: "Contact Information", subtitle: "" },
  { title: "Medical History", subtitle: "Help us understand your health background" },
  { title: "Lifestyle and Routine", subtitle: "Please provide as much detail as possible so we can build a complete picture of your current lifestyle" },
  { title: "Mental Fitness", subtitle: "Understanding your mental wellbeing" },
  { title: "Substance Use", subtitle: "" },
  { title: "Additional Questions", subtitle: "Goals, experience, and preferences" },
  { title: "Closing", subtitle: "Any final thoughts" },
];

const TOTAL_STEPS = SECTIONS.length;

const INTRO_TEXT = "Your responses will be reviewed by a doctor, not support staff. Please set aside at least 10\u201320 minutes to complete this assessment thoughtfully. The more detail you provide, the better we can support your health goals.";

type FormData = {
  fullName: string;
  phone: string;
  dateOfBirth: string;
  chronicIllnesses: string;
  chronicIllnessesDetails: string;
  surgeriesHospitalStays: string;
  surgeriesDetails: string;
  currentMedications: string;
  medicationsDetails: string;
  knownAllergies: string;
  allergiesDetails: string;
  familyIllnesses: string;
  familyIllnessesDetails: string;
  dailyDiet: string;
  weeklyActivity: string;
  dailyRoutine: string;
  sleepHours: string;
  feelingDepressed: string;
  feelingLowInterest: string;
  anxietyStress: string;
  anxietyDetails: string;
  smokesTobacco: string;
  alcoholConsumption: string;
  recreationalDrugs: string;
  recreationalDrugsDetails: string;
  mainGoals: string;
  pastProgrammes: string;
  healthSatisfaction: string;
  consentGiven: string;
  accessibilityNeeds: string;
  accessibilityDetails: string;
  anythingElse: string;
};

const initialFormData: FormData = {
  fullName: "",
  phone: "",
  dateOfBirth: "",
  chronicIllnesses: "",
  chronicIllnessesDetails: "",
  surgeriesHospitalStays: "",
  surgeriesDetails: "",
  currentMedications: "",
  medicationsDetails: "",
  knownAllergies: "",
  allergiesDetails: "",
  familyIllnesses: "",
  familyIllnessesDetails: "",
  dailyDiet: "",
  weeklyActivity: "",
  dailyRoutine: "",
  sleepHours: "",
  feelingDepressed: "",
  feelingLowInterest: "",
  anxietyStress: "",
  anxietyDetails: "",
  smokesTobacco: "",
  alcoholConsumption: "",
  recreationalDrugs: "",
  recreationalDrugsDetails: "",
  mainGoals: "",
  pastProgrammes: "",
  healthSatisfaction: "",
  consentGiven: "",
  accessibilityNeeds: "",
  accessibilityDetails: "",
  anythingElse: "",
};

const SLEEP_OPTIONS = [
  { label: "<6 hours", value: "<6 hours" },
  { label: "6-7 hours", value: "6-7 hours" },
  { label: "7-9 hours", value: "7-9 hours" },
  { label: ">9 hours", value: ">9 hours" },
];

const MOOD_OPTIONS = ["Never", "Occasionally", "Sometimes", "Often", "Always"];

const ALCOHOL_OPTIONS = ["0 units", "1-7 units", "7-14 units", "14-21 units", ">21 units"];

const SATISFACTION_OPTIONS = [
  "1 — Not at all satisfied",
  "2",
  "3",
  "4",
  "5 — Very satisfied",
];

const SATISFACTION_VALUE_MAP: Record<string, string> = {
  "1 — Not at all satisfied": "1",
  "2": "2",
  "3": "3",
  "4": "4",
  "5 — Very satisfied": "5",
};

function validateStep(step: number, data: FormData): Record<string, string> {
  const errors: Record<string, string> = {};

  switch (step) {
    case 0:
      if (!data.fullName.trim()) errors.fullName = "Full name is required";
      if (!data.phone.trim()) errors.phone = "Phone number is required";
      if (!data.dateOfBirth) errors.dateOfBirth = "Date of birth is required";
      break;
    case 1:
      if (!data.chronicIllnesses) errors.chronicIllnesses = "This field is required";
      if (data.chronicIllnesses === "Yes" && !data.chronicIllnessesDetails.trim()) errors.chronicIllnessesDetails = "Please list your conditions";
      if (!data.currentMedications) errors.currentMedications = "This field is required";
      if (data.currentMedications === "Yes" && !data.medicationsDetails.trim()) errors.medicationsDetails = "Please list your medications and supplements";
      break;
    case 2:
      if (!data.dailyDiet.trim()) errors.dailyDiet = "This field is required";
      break;
    case 3:
      break;
    case 4:
      break;
    case 5:
      if (!data.mainGoals.trim()) errors.mainGoals = "This field is required";
      if (!data.consentGiven) errors.consentGiven = "Consent is required";
      if (data.consentGiven === "No") errors.consentGiven = "You must consent to proceed";
      break;
    case 6:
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

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function getDaysInMonth(month: number, year: number): number {
  if (!month) return 31;
  if (!year) {
    if (month === 2) return 29;
    return new Date(2000, month, 0).getDate();
  }
  return new Date(year, month, 0).getDate();
}

function DateOfBirthInput({ value, onChange, error, required = true }: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
}) {
  const parsed = useMemo(() => {
    if (!value) return { day: "", month: "", year: "" };
    const parts = value.split("-");
    if (parts.length === 3) {
      return { year: parts[0], month: String(parseInt(parts[1], 10)), day: String(parseInt(parts[2], 10)) };
    }
    return { day: "", month: "", year: "" };
  }, [value]);

  const [day, setDay] = useState(parsed.day);
  const [month, setMonth] = useState(parsed.month);
  const [year, setYear] = useState(parsed.year);

  useEffect(() => {
    setDay(parsed.day);
    setMonth(parsed.month);
    setYear(parsed.year);
  }, [parsed.day, parsed.month, parsed.year]);

  const maxDays = useMemo(() => getDaysInMonth(Number(month), Number(year)), [month, year]);

  useEffect(() => {
    if (day && Number(day) > maxDays) {
      setDay(String(maxDays));
    }
  }, [maxDays, day]);

  const emitChange = useCallback((d: string, m: string, y: string) => {
    let dateStr = "";
    if (d && m && y) {
      dateStr = `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
    }
    const syntheticEvent = {
      target: { name: "dateOfBirth", value: dateStr },
    } as React.ChangeEvent<HTMLInputElement>;
    onChange(syntheticEvent);
  }, [onChange]);

  const handleDayChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const newDay = e.target.value;
    setDay(newDay);
    emitChange(newDay, month, year);
  }, [month, year, emitChange]);

  const handleMonthChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMonth = e.target.value;
    setMonth(newMonth);
    const newMaxDays = getDaysInMonth(Number(newMonth), Number(year));
    const adjustedDay = day && Number(day) > newMaxDays ? String(newMaxDays) : day;
    if (adjustedDay !== day) setDay(adjustedDay);
    emitChange(adjustedDay, newMonth, year);
  }, [day, year, emitChange]);

  const handleYearChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const newYear = e.target.value;
    setYear(newYear);
    const newMaxDays = getDaysInMonth(Number(month), Number(newYear));
    const adjustedDay = day && Number(day) > newMaxDays ? String(newMaxDays) : day;
    if (adjustedDay !== day) setDay(adjustedDay);
    emitChange(adjustedDay, month, newYear);
  }, [day, month, emitChange]);

  const selectBaseClass = `w-full border-b py-3 focus:outline-none transition-colors duration-300 bg-transparent text-sm appearance-none cursor-pointer`;
  const selectErrorClass = error ? "border-red-400" : "border-gray-200";
  const selectFocusClass = "focus:border-[#1D5536]";

  const years = useMemo(() => {
    const arr = [];
    for (let y = 2010; y >= 1920; y--) arr.push(y);
    return arr;
  }, []);

  const days = useMemo(() => {
    const arr = [];
    for (let d = 1; d <= maxDays; d++) arr.push(d);
    return arr;
  }, [maxDays]);

  const errorId = error ? "dob-error" : undefined;

  return (
    <div className="space-y-2">
      <label id="dob-label" className="block text-xs font-heading font-bold uppercase tracking-[0.15em] text-[#1A1A1A]/60">
        Date of birth {required && <span className="text-[#C9A96E]">*</span>}
      </label>
      <div className="grid grid-cols-3 gap-3 sm:gap-4" role="group" aria-labelledby="dob-label">
        <div className="relative">
          <select
            aria-label="Day"
            aria-describedby={errorId}
            value={day}
            onChange={handleDayChange}
            className={`${selectBaseClass} ${selectErrorClass} ${selectFocusClass} ${!day ? "text-gray-300" : "text-[#1A1A1A]"}`}
            data-testid="select-dob-day"
          >
            <option value="" disabled>Day</option>
            {days.map((d) => (
              <option key={d} value={String(d)}>{d}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#1A1A1A]/30">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
        <div className="relative">
          <select
            aria-label="Month"
            aria-describedby={errorId}
            value={month}
            onChange={handleMonthChange}
            className={`${selectBaseClass} ${selectErrorClass} ${selectFocusClass} ${!month ? "text-gray-300" : "text-[#1A1A1A]"}`}
            data-testid="select-dob-month"
          >
            <option value="" disabled>Month</option>
            {MONTHS.map((m, i) => (
              <option key={m} value={String(i + 1)}>{m}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#1A1A1A]/30">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
        <div className="relative">
          <select
            aria-label="Year"
            aria-describedby={errorId}
            value={year}
            onChange={handleYearChange}
            className={`${selectBaseClass} ${selectErrorClass} ${selectFocusClass} ${!year ? "text-gray-300" : "text-[#1A1A1A]"}`}
            data-testid="select-dob-year"
          >
            <option value="" disabled>Year</option>
            {years.map((y) => (
              <option key={y} value={String(y)}>{y}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#1A1A1A]/30">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </div>
      {error && <p id="dob-error" className="text-xs text-red-500 mt-1" role="alert" data-testid="error-dob">{error}</p>}
    </div>
  );
}

function TextArea({ label, name, value, onChange, error, placeholder, required = true, rows = 4 }: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
  rows?: number;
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
        rows={rows}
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

async function submitLongevityAssessment(data: InsertLongevityAssessment) {
  const response = await fetch("/api/longevity-assessments", {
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

export default function LongevityAssessmentPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [direction, setDirection] = useState(1);

  const mutation = useMutation({
    mutationFn: submitLongevityAssessment,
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
      if (name === "chronicIllnesses" && value !== "Yes") updates.chronicIllnessesDetails = "";
      if (name === "surgeriesHospitalStays" && value !== "Yes") updates.surgeriesDetails = "";
      if (name === "currentMedications" && value !== "Yes") updates.medicationsDetails = "";
      if (name === "knownAllergies" && value !== "Yes") updates.allergiesDetails = "";
      if (name === "familyIllnesses" && value !== "Yes") updates.familyIllnessesDetails = "";
      if (name === "anxietyStress" && value !== "Yes") updates.anxietyDetails = "";
      if (name === "recreationalDrugs" && value !== "Yes") updates.recreationalDrugsDetails = "";
      if (name === "accessibilityNeeds" && value !== "Yes") updates.accessibilityDetails = "";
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

    const submissionData: InsertLongevityAssessment = {
      fullName: formData.fullName,
      phone: formData.phone,
      dateOfBirth: formData.dateOfBirth,
      chronicIllnesses: formData.chronicIllnesses,
      chronicIllnessesDetails: formData.chronicIllnesses === "Yes" ? formData.chronicIllnessesDetails : undefined,
      surgeriesHospitalStays: formData.surgeriesHospitalStays || undefined,
      surgeriesDetails: formData.surgeriesHospitalStays === "Yes" ? formData.surgeriesDetails : undefined,
      currentMedications: formData.currentMedications,
      medicationsDetails: formData.currentMedications === "Yes" ? formData.medicationsDetails : undefined,
      knownAllergies: formData.knownAllergies || undefined,
      allergiesDetails: formData.knownAllergies === "Yes" ? formData.allergiesDetails : undefined,
      familyIllnesses: formData.familyIllnesses || undefined,
      familyIllnessesDetails: formData.familyIllnesses === "Yes" ? formData.familyIllnessesDetails : undefined,
      dailyDiet: formData.dailyDiet,
      weeklyActivity: formData.weeklyActivity.trim() || undefined,
      dailyRoutine: formData.dailyRoutine.trim() || undefined,
      sleepHours: formData.sleepHours || undefined,
      feelingDepressed: formData.feelingDepressed || undefined,
      feelingLowInterest: formData.feelingLowInterest || undefined,
      anxietyStress: formData.anxietyStress || undefined,
      anxietyDetails: formData.anxietyStress === "Yes" ? formData.anxietyDetails : undefined,
      smokesTobacco: formData.smokesTobacco || undefined,
      alcoholConsumption: formData.alcoholConsumption || undefined,
      recreationalDrugs: formData.recreationalDrugs || undefined,
      recreationalDrugsDetails: formData.recreationalDrugs === "Yes" ? formData.recreationalDrugsDetails : undefined,
      mainGoals: formData.mainGoals,
      pastProgrammes: formData.pastProgrammes.trim() || undefined,
      healthSatisfaction: (SATISFACTION_VALUE_MAP[formData.healthSatisfaction] || formData.healthSatisfaction) || undefined,
      consentGiven: formData.consentGiven,
      accessibilityNeeds: formData.accessibilityNeeds || undefined,
      accessibilityDetails: formData.accessibilityNeeds === "Yes" ? formData.accessibilityDetails : undefined,
      anythingElse: formData.anythingElse.trim() || undefined,
    };
    mutation.mutate(submissionData);
  };

  const isLastStep = currentStep === TOTAL_STEPS - 1;
  const progressPercent = ((currentStep + 1) / TOTAL_STEPS) * 100;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (mutation.isSuccess) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [mutation.isSuccess]);

  if (mutation.isSuccess) {
    return (
      <Layout>
        <PageHead
          title="Longevity Assessment Submitted"
          description="Thank you for completing the Longevity Assessment."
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
            <h1 className="font-serif text-4xl text-[#1A1A1A] mb-4" data-testid="text-longevity-success">
              Thank You
            </h1>
            <p className="text-gray-600 font-light leading-relaxed mb-10" data-testid="text-longevity-success-message">
              Your longevity assessment has been submitted. A member of our medical team will review your responses and be in touch.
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
        title="Longevity Assessment"
        description="Complete the 21-question Longevity Assessment reviewed by a Thrive Doctor."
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
                <StepContact data={formData} errors={errors} onChange={handleInputChange} />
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
                <StepAdditionalConsent data={formData} errors={errors} onChange={handleInputChange} onRadioChange={handleRadioChange} />
              )}
              {currentStep === 6 && (
                <StepClosing data={formData} errors={errors} onChange={handleInputChange} />
              )}
            </motion.div>
          </AnimatePresence>

          {mutation.isError && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 text-sm" role="alert" data-testid="longevity-error">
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
                data-testid="button-submit-longevity"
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
};

const YES_NO = [{ label: "Yes", value: "Yes" }, { label: "No", value: "No" }];

function StepContact({ data, errors, onChange }: StepProps) {
  return (
    <div className="space-y-8">
      <TextInput label="Full name" name="fullName" value={data.fullName} onChange={onChange!} error={errors.fullName} placeholder="Jane Smith" />
      <TextInput label="Phone number" name="phone" value={data.phone} onChange={onChange!} error={errors.phone} placeholder="+44 20 1234 5678" type="tel" />
      <DateOfBirthInput value={data.dateOfBirth} onChange={onChange!} error={errors.dateOfBirth} />
    </div>
  );
}

function StepMedicalHistory({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Do you have any chronic illnesses or medical conditions? <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards name="chronicIllnesses" value={data.chronicIllnesses} options={YES_NO} onChange={onRadioChange!} error={errors.chronicIllnesses} />
        <ConditionalField show={data.chronicIllnesses === "Yes"}>
          <TextArea label="If yes, please list them" name="chronicIllnessesDetails" value={data.chronicIllnessesDetails} onChange={onChange!} error={errors.chronicIllnessesDetails} placeholder="Please list your chronic illnesses or conditions..." />
        </ConditionalField>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Have you had any surgeries or hospital stays in the past 5 years?
        </p>
        <RadioCards name="surgeriesHospitalStays" value={data.surgeriesHospitalStays} options={YES_NO} onChange={onRadioChange!} error={errors.surgeriesHospitalStays} />
        <ConditionalField show={data.surgeriesHospitalStays === "Yes"}>
          <TextArea label="If yes, please detail" name="surgeriesDetails" value={data.surgeriesDetails} onChange={onChange!} error={errors.surgeriesDetails} placeholder="Please describe your surgeries or hospital stays..." required={false} />
        </ConditionalField>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Are you currently taking any medications or supplements? <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards name="currentMedications" value={data.currentMedications} options={YES_NO} onChange={onRadioChange!} error={errors.currentMedications} />
        <ConditionalField show={data.currentMedications === "Yes"}>
          <TextArea label="If yes, please list all, including over-the-counter drugs and supplements" name="medicationsDetails" value={data.medicationsDetails} onChange={onChange!} error={errors.medicationsDetails} placeholder="Please list all medications and supplements..." />
        </ConditionalField>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Do you have any known allergies (medications, food, or other)?
        </p>
        <RadioCards name="knownAllergies" value={data.knownAllergies} options={YES_NO} onChange={onRadioChange!} error={errors.knownAllergies} />
        <ConditionalField show={data.knownAllergies === "Yes"}>
          <TextArea label="If yes, please list" name="allergiesDetails" value={data.allergiesDetails} onChange={onChange!} error={errors.allergiesDetails} placeholder="Please list your allergies..." required={false} />
        </ConditionalField>
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Are there any chronic illnesses or conditions in your family that we should be aware of?
        </p>
        <RadioCards name="familyIllnesses" value={data.familyIllnesses} options={YES_NO} onChange={onRadioChange!} error={errors.familyIllnesses} />
        <ConditionalField show={data.familyIllnesses === "Yes"}>
          <TextArea label="If yes, please detail relations and diagnoses" name="familyIllnessesDetails" value={data.familyIllnessesDetails} onChange={onChange!} error={errors.familyIllnessesDetails} placeholder="Please detail family conditions, relations and diagnoses..." required={false} />
        </ConditionalField>
      </div>
    </div>
  );
}

function StepLifestyle({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <TextArea
        label="Please describe your typical daily diet in as much detail as you can: breakfast/snack/lunch/snack/dinner/snack."
        name="dailyDiet"
        value={data.dailyDiet}
        onChange={onChange!}
        error={errors.dailyDiet}
        placeholder="Describe your typical daily diet in detail..."
        rows={6}
      />

      <TextArea
        label="Please describe your typical weekly physical activity of all kinds in as much detail as you can. Please also list all the types of activities you enjoy and any injuries that may get in your way."
        name="weeklyActivity"
        value={data.weeklyActivity}
        onChange={onChange!}
        error={errors.weeklyActivity}
        placeholder="Describe your weekly physical activity, activities you enjoy, and any injuries..."
        required={false}
        rows={6}
      />

      <TextArea
        label="Please describe your typical daily routine in as much detail as possible. You may include differences between workdays and days off, your usual wake-up time, key daily responsibilities, and any recurring activities (e.g. commuting, screen time, social interactions, relaxation, or self-care routines)."
        name="dailyRoutine"
        value={data.dailyRoutine}
        onChange={onChange!}
        error={errors.dailyRoutine}
        placeholder="Describe your typical daily routine..."
        required={false}
        rows={6}
      />

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          On average, how many hours of sleep do you usually get per night?
        </p>
        <RadioCards name="sleepHours" value={data.sleepHours} options={SLEEP_OPTIONS} onChange={onRadioChange!} error={errors.sleepHours} />
      </div>
    </div>
  );
}

function StepMentalFitness({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Over the past 2 weeks, how often have you felt down, depressed, or hopeless?
        </p>
        <SingleChoiceList name="feelingDepressed" value={data.feelingDepressed} options={MOOD_OPTIONS} onChange={onRadioChange!} error={errors.feelingDepressed} />
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Over the past 2 weeks, how often have you felt little interest or pleasure in doing things?
        </p>
        <SingleChoiceList name="feelingLowInterest" value={data.feelingLowInterest} options={MOOD_OPTIONS} onChange={onRadioChange!} error={errors.feelingLowInterest} />
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Are you currently experiencing anxiety, stress, or significant worry?
        </p>
        <RadioCards name="anxietyStress" value={data.anxietyStress} options={YES_NO} onChange={onRadioChange!} error={errors.anxietyStress} />
        <ConditionalField show={data.anxietyStress === "Yes"}>
          <TextArea label="If yes, please list any specific concerns" name="anxietyDetails" value={data.anxietyDetails} onChange={onChange!} error={errors.anxietyDetails} placeholder="Please describe your concerns..." required={false} />
        </ConditionalField>
      </div>
    </div>
  );
}

function StepSubstanceUse({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Do you smoke tobacco or use any nicotine products?
        </p>
        <RadioCards name="smokesTobacco" value={data.smokesTobacco} options={YES_NO} onChange={onRadioChange!} error={errors.smokesTobacco} />
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          How much alcohol do you typically consume per week?
        </p>
        <SingleChoiceList name="alcoholConsumption" value={data.alcoholConsumption} options={ALCOHOL_OPTIONS} onChange={onRadioChange!} error={errors.alcoholConsumption} />
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Do you use recreational drugs?
        </p>
        <RadioCards name="recreationalDrugs" value={data.recreationalDrugs} options={YES_NO} onChange={onRadioChange!} error={errors.recreationalDrugs} />
        <ConditionalField show={data.recreationalDrugs === "Yes"}>
          <TextArea label="If yes, please specify which substances and the frequency of use" name="recreationalDrugsDetails" value={data.recreationalDrugsDetails} onChange={onChange!} error={errors.recreationalDrugsDetails} placeholder="Please specify substances and frequency..." required={false} />
        </ConditionalField>
      </div>
    </div>
  );
}

function StepAdditionalConsent({ data, errors, onChange, onRadioChange }: StepProps) {
  return (
    <div className="space-y-10">
      <TextArea
        label="What are your main goals you would like to achieve in this programme?"
        name="mainGoals"
        value={data.mainGoals}
        onChange={onChange!}
        error={errors.mainGoals}
        placeholder="Describe your main health and wellness goals..."
        rows={5}
      />

      <TextArea
        label="Have you participated in any other health or wellness programmes in the past? If yes, please describe your experiences and outcomes."
        name="pastProgrammes"
        value={data.pastProgrammes}
        onChange={onChange!}
        error={errors.pastProgrammes}
        placeholder="Describe any past programmes, experiences, and outcomes..."
        required={false}
        rows={4}
      />

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          How would you rate your current level of satisfaction with your health and wellness on a scale of 1 to 5?
        </p>
        <SingleChoiceList name="healthSatisfaction" value={data.healthSatisfaction} options={SATISFACTION_OPTIONS} onChange={onRadioChange!} error={errors.healthSatisfaction} />
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Do you consent to storing your information securely and electronic communication for the purposes of health monitoring and consultation in line with GDPR and CQC regulations? (You may withdraw consent at any time) <span className="text-[#C9A96E]">*</span>
        </p>
        <RadioCards name="consentGiven" value={data.consentGiven} options={YES_NO} onChange={onRadioChange!} error={errors.consentGiven} />
      </div>

      <div className="space-y-3">
        <p className="text-sm text-[#1A1A1A] font-light">
          Do you have any accessibility needs or preferences for communication that we should be aware of to better assist you during the program?
        </p>
        <RadioCards name="accessibilityNeeds" value={data.accessibilityNeeds} options={YES_NO} onChange={onRadioChange!} error={errors.accessibilityNeeds} />
        <ConditionalField show={data.accessibilityNeeds === "Yes"}>
          <TextArea label="If yes, please specify" name="accessibilityDetails" value={data.accessibilityDetails} onChange={onChange!} error={errors.accessibilityDetails} placeholder="Please describe your accessibility needs..." required={false} />
        </ConditionalField>
      </div>
    </div>
  );
}

function StepClosing({ data, errors, onChange }: StepProps) {
  return (
    <div className="space-y-10">
      <TextArea
        label="Is there anything else you feel is important for us to know in order to best support your health goals?"
        name="anythingElse"
        value={data.anythingElse}
        onChange={onChange!}
        error={errors.anythingElse}
        placeholder="Share anything else you think is relevant..."
        required={false}
        rows={6}
      />
    </div>
  );
}
