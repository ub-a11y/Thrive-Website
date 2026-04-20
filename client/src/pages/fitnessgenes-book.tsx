import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { PageHead } from "@/components/page-head";
import { CalendlyEmbed } from "@/components/calendly-embed";
import { SafeImage } from "@/components/safe-image";
import logoImg from "@assets/naked_logo_optimized.webp";

const fgLogo = "/images/fitnessgenes-logo.jpg";
const CALENDLY_FG_URL = "https://calendly.com/thrivedoctor/fitnessgenes";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

function CalendarSkeleton() {
  return (
    <div className="absolute inset-0 flex flex-col p-6 md:p-8 bg-[#F9F8F6]" aria-hidden="true">
      <div className="flex items-center justify-between mb-6">
        <div className="h-5 w-32 bg-gray-200/60 rounded animate-pulse" />
        <div className="flex gap-2">
          <div className="h-8 w-8 bg-gray-200/60 rounded animate-pulse" />
          <div className="h-8 w-8 bg-gray-200/60 rounded animate-pulse" />
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-3">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <div key={i} className="h-8 flex items-center justify-center">
            <span className="text-xs text-gray-300 font-medium">{d}</span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 35 }).map((_, i) => (
          <div key={i} className="flex items-center justify-center">
            <div
              className={`h-9 w-9 rounded-full animate-pulse ${
                i % 7 === 0 || i === 4 || i === 12 || i === 18 || i === 25
                  ? "bg-[#1D5536]/10"
                  : "bg-gray-200/40"
              }`}
              style={{ animationDelay: `${i * 30}ms` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 text-gray-400">
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="text-sm font-light">Loading available times…</span>
      </div>
    </div>
  );
}

function scrollToBooking(e: React.MouseEvent) {
  e.preventDefault();
  const el = document.getElementById("booking");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function FitnessGenesBook() {
  const [calendlyReady, setCalendlyReady] = useState(false);
  const handleReady = useCallback(() => setCalendlyReady(true), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#1A1A1A] selection:bg-[#1D5536] selection:text-[#F9F8F6]">
      <PageHead
        title="FitnessGenes × Thrive Doctor | 30-Minute Genetic Review"
        description="You've done the test. Now turn your results into a clear, doctor-led plan. Book a £75 30-Minute Genetic Review Consultation with a longevity doctor."
      />

      {/* CO-BRANDED HEADER */}
      <header
        className="fixed top-0 left-0 right-0 z-50 bg-[#F9F8F6]/95 backdrop-blur-md py-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
        role="banner"
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2.5 md:gap-4" data-testid="header-cobrand">
            <SafeImage
              src={fgLogo}
              alt="FitnessGenes"
              className="h-7 md:h-9 w-auto object-contain"
            />
            <span className="text-gray-300 font-light text-base select-none">×</span>
            <div className="flex items-center gap-1.5">
              <SafeImage
                src={logoImg}
                alt=""
                className="h-7 md:h-9 w-auto object-contain"
                aria-hidden="true"
              />
              <span className="font-serif text-sm md:text-base tracking-widest uppercase text-[#1D5536] hidden sm:inline">
                Thrive Doctor
              </span>
            </div>
          </div>
          <a
            href="#booking"
            onClick={scrollToBooking}
            className="px-5 py-2.5 bg-[#1D5536] text-[#F9F8F6] font-heading text-[9px] md:text-[10px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
            data-testid="button-header-book"
          >
            Book Consultation
          </a>
        </div>
      </header>

      <main className="flex-grow">
        {/* HERO + OFFER */}
        <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6" data-testid="section-hero">
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.h1
                variants={fadeIn}
                className="font-serif text-4xl md:text-5xl lg:text-[56px] leading-tight tracking-[-0.01em] text-[#1D5536] mb-6"
                data-testid="text-hero-title"
              >
                You've done the test. Now turn your results into a clear, doctor-led plan.
              </motion.h1>

              <motion.p
                variants={fadeIn}
                className="text-lg text-gray-600 font-light leading-relaxed max-w-2xl mx-auto mb-12"
                data-testid="text-hero-subtitle"
              >
                Your FitnessGenes report gives valuable insight. Now turn it into action.
              </motion.p>

              {/* OFFER CARD */}
              <motion.div
                variants={fadeIn}
                className="bg-white border border-gray-100 shadow-sm p-8 md:p-10 max-w-lg mx-auto text-left mb-10"
                data-testid="offer-card"
              >
                <h2
                  className="font-serif text-2xl text-[#1A1A1A] mb-2"
                  data-testid="text-offer-title"
                >
                  30-Minute Genetic Review with a Doctor — £75
                </h2>
                <p
                  className="text-gray-500 text-sm font-light"
                  data-testid="text-offer-subtitle"
                >
                  Fully credited towards any further assessment or programme.
                </p>
                <div className="w-10 h-px bg-[#C9A96E] my-6" />
                <p className="text-gray-500 text-xs font-heading uppercase tracking-[0.2em] mb-4">
                  Your doctor will:
                </p>
                <ul className="space-y-3 mb-2" data-testid="list-offer-bullets">
                  {[
                    "Review your report ahead of consultation",
                    "Explain findings most relevant to you",
                    "Identify highest-priority next steps",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-gray-700 text-[15px] font-light leading-relaxed"
                      data-testid={`item-offer-bullet-${i}`}
                    >
                      <Check
                        size={18}
                        className="text-[#1D5536] flex-shrink-0 mt-0.5"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div variants={fadeIn}>
                <a
                  href="#booking"
                  onClick={scrollToBooking}
                  className="group inline-flex items-center gap-3 px-10 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
                  data-testid="button-hero-cta"
                >
                  Book Your Consultation
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>

              <motion.p
                variants={fadeIn}
                className="mt-6 text-sm text-gray-400 font-light"
                data-testid="text-hero-footnote"
              >
                Doctor-led interpretation. Clear priorities. Actionable next steps.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* BOOKING / CALENDLY */}
        <section
          id="booking"
          className="py-16 md:py-24 px-6 bg-white"
          data-testid="section-booking"
        >
          <div className="container mx-auto max-w-3xl">
            <motion.div
              className="text-center mb-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
            >
              <motion.h2
                variants={fadeIn}
                className="font-serif text-3xl md:text-4xl text-[#1D5536] mb-4"
                data-testid="text-booking-title"
              >
                Book your consultation
              </motion.h2>
              <motion.p
                variants={fadeIn}
                className="text-lg text-gray-600 font-light leading-relaxed max-w-xl mx-auto"
                data-testid="text-booking-subtitle"
              >
                Choose a time that suits you. Your doctor will review your FitnessGenes report ahead of the call.
              </motion.p>
            </motion.div>

            <div className="relative" data-testid="calendly-embed-wrapper">
              {!calendlyReady && <CalendarSkeleton />}
              <div
                className="calendly-clip-wrapper transition-opacity duration-500"
                style={{ opacity: calendlyReady ? 1 : 0 }}
              >
                <CalendlyEmbed url={CALENDLY_FG_URL} onReady={handleReady} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="py-10 bg-[#163f28] px-6 text-[#F9F8F6]" role="contentinfo">
        <div className="container mx-auto max-w-3xl flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2" data-testid="footer-brand">
            <SafeImage
              src={logoImg}
              alt=""
              className="h-8 w-8 object-contain"
              aria-hidden="true"
            />
            <span className="font-serif text-base uppercase tracking-widest text-[#F9F8F6]">
              Thrive Doctor
            </span>
          </div>
          <p className="text-xs text-[#F9F8F6]/60 font-heading" data-testid="text-footer-copyright">
            &copy; 2026 Thrive Doctor. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
