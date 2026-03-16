import { useEffect, useState, useCallback } from "react";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { CalendlyEmbed } from "@/components/calendly-embed";
import { Stethoscope } from "lucide-react";
import { motion } from "framer-motion";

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

const youWillItems = [
  "Discuss your concerns and any relevant results (blood tests or wearables)",
  "Identify the key drivers limiting progress",
  "Understand reversible risks and optimisation opportunities",
  "Receive a clear, prioritised action plan",
];

export default function Book() {
  const [calendlyReady, setCalendlyReady] = useState(false);

  const handleReady = useCallback(() => {
    setCalendlyReady(true);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <PageHead
        title="Book a Consultation"
        description="Schedule your initial consultation with a Thrive Doctor longevity physician. 30-minute video consultation to discuss your health goals."
      />
      <section className="pt-28 md:pt-32 pb-16 md:pb-20 px-6 bg-[#F9F8F6]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10 md:mb-14">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4"
              data-testid="text-book-title"
            >
              Book Your Longevity Consultation
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-gray-600 font-light leading-relaxed max-w-xl mx-auto"
              data-testid="text-book-subtitle"
            >
              Choose a convenient time for your 30-minute video consultation with a UK-trained longevity doctor.
            </motion.p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-full lg:w-[360px] lg:flex-shrink-0 order-1 lg:order-1"
            >
              <div className="bg-white border border-gray-100 shadow-sm p-8 md:p-10">
                <h2 className="font-serif text-2xl md:text-[28px] text-[#1A1A1A] leading-tight mb-5" data-testid="text-book-consultation-title">
                  Private Consultation 30‑Minute Video
                </h2>

                <div className="w-10 h-px bg-[#C9A96E] mb-6" />

                <p className="text-gray-600 text-sm font-light leading-relaxed mb-6" data-testid="text-book-intro">
                  A focused consultation to understand your priorities and determine the most effective next steps.
                </p>

                <div className="inline-flex items-center border border-[#C9A96E]/30 bg-[#C9A96E]/5 text-[#1A1A1A] text-sm font-medium px-4 py-2 mb-4" data-testid="text-book-price">
                  £50 credited
                </div>

                <p className="text-gray-500 text-sm font-light leading-relaxed mb-6" data-testid="text-book-credit-explanation">
                  Your booking secures the appointment and is fully credited towards any Thrive Doctor assessment or programme if you choose to continue.
                </p>

                <div className="flex gap-4 mb-6 p-4 bg-[#F9F8F6] border border-gray-100" data-testid="text-book-feature-highlight">
                  <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center flex-shrink-0">
                    <Stethoscope size={17} className="text-[#1D5536]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A1A] text-sm mb-0.5">Direct Doctor Access</p>
                    <p className="text-gray-500 text-[13px] font-light leading-relaxed">Speak with a UK‑trained doctor specialising in longevity medicine.</p>
                  </div>
                </div>

                <div className="w-10 h-px bg-[#C9A96E] mb-6" />

                <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]/50 mb-4" data-testid="text-book-you-will-heading">You Will</p>
                <ul className="space-y-3 mb-6">
                  {youWillItems.map((item, i) => (
                    <li key={i} className="flex gap-3 text-gray-600 text-sm font-light leading-relaxed" data-testid={`text-book-you-will-${i}`}>
                      <span className="w-1 h-1 rounded-full bg-[#C9A96E] mt-2 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="w-10 h-px bg-[#C9A96E] mb-6" />

                <p className="font-serif text-sm text-gray-500 leading-relaxed italic" data-testid="text-book-closing">
                  You will leave with clarity, a prioritised plan, and the best next step, with or without Thrive Doctor.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full lg:flex-1 order-2 lg:order-2 lg:sticky lg:top-28"
            >
              <div
                className="relative overflow-hidden rounded-sm"
                data-testid="calendly-embed-container"
              >
                {!calendlyReady && <CalendarSkeleton />}
                <div
                  className="transition-opacity duration-500"
                  style={{
                    opacity: calendlyReady ? 1 : 0,
                    transform: "translateY(-50px)",
                    marginBottom: "-50px",
                  }}
                >
                  <CalendlyEmbed onReady={handleReady} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
