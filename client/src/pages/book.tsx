import { useEffect, useState, useCallback } from "react";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { CalendlyEmbed } from "@/components/calendly-embed";
import { Link } from "wouter";
import { Clock, Video, Stethoscope, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function CalendarSkeleton() {
  return (
    <div className="absolute inset-0 flex flex-col p-6 md:p-8 bg-white" aria-hidden="true">
      <div className="flex items-center justify-between mb-6">
        <div className="h-5 w-32 bg-gray-100 rounded animate-pulse" />
        <div className="flex gap-2">
          <div className="h-8 w-8 bg-gray-100 rounded animate-pulse" />
          <div className="h-8 w-8 bg-gray-100 rounded animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-3">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <div key={i} className="h-8 flex items-center justify-center">
            <span className="text-xs text-gray-300 font-medium">{d}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 flex-1">
        {Array.from({ length: 35 }).map((_, i) => (
          <div key={i} className="flex items-center justify-center">
            <div
              className={`h-9 w-9 rounded-full animate-pulse ${
                i % 7 === 0 || i === 4 || i === 12 || i === 18 || i === 25
                  ? "bg-[#1D5536]/10"
                  : "bg-gray-50"
              }`}
              style={{ animationDelay: `${i * 30}ms` }}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-gray-300">
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
        <span className="text-sm font-light">Loading available times…</span>
      </div>
    </div>
  );
}

const infoItems = [
  {
    icon: Clock,
    title: "30 Minutes",
    description: "A focused session to discuss your health goals and priorities",
  },
  {
    icon: Video,
    title: "Video Consultation",
    description: "Meet face-to-face from anywhere — no travel required",
  },
  {
    icon: Stethoscope,
    title: "Doctor-Led",
    description: "Speak directly with a longevity physician, not support staff",
  },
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
      <section className="pt-28 md:pt-32 pb-16 md:pb-20 px-6 bg-[#F9F8F6] min-h-screen">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-10 md:mb-14">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4"
              data-testid="text-book-title"
            >
              Book Your Consultation
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-gray-600 font-light leading-relaxed max-w-xl mx-auto"
              data-testid="text-book-subtitle"
            >
              Choose a time that works for you. Your consultation with a longevity doctor starts here.
            </motion.p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="w-full lg:w-[340px] lg:flex-shrink-0 order-2 lg:order-1"
            >
              <div className="bg-white border border-gray-100 shadow-sm p-8 mb-6">
                <h2 className="font-serif text-2xl text-[#1A1A1A] mb-2" data-testid="text-book-consultation-title">
                  Initial Consultation
                </h2>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="font-serif text-3xl text-[#1D5536]" data-testid="text-book-price">£50</span>
                </div>

                <div className="w-10 h-px bg-[#C9A96E] mb-6" />

                <div className="space-y-5">
                  {infoItems.map((item, i) => (
                    <div key={i} className="flex gap-4" data-testid={`info-item-${i}`}>
                      <div className="w-10 h-10 rounded-full bg-[#F9F8F6] flex items-center justify-center flex-shrink-0">
                        <item.icon size={18} className="text-[#1D5536]" />
                      </div>
                      <div>
                        <p className="font-medium text-[#1A1A1A] text-sm">{item.title}</p>
                        <p className="text-gray-500 text-sm font-light leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1D5536] p-6 text-center">
                <p className="text-[#F9F8F6]/80 text-sm font-light mb-4">
                  Not sure where to start? Complete our free assessment first.
                </p>
                <Link
                  href="/assessment"
                  className="inline-flex items-center gap-2 text-[#C9A96E] font-heading text-[11px] uppercase tracking-[0.15em] hover:text-[#F9F8F6] transition-colors duration-300"
                  data-testid="link-book-assessment"
                >
                  Begin Assessment <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full lg:flex-1 order-1 lg:order-2"
            >
              <div
                className="relative bg-white border border-gray-100 shadow-sm overflow-hidden"
                style={{ minHeight: "700px" }}
                data-testid="calendly-embed-container"
              >
                {!calendlyReady && <CalendarSkeleton />}
                <div
                  className="transition-opacity duration-500"
                  style={{ opacity: calendlyReady ? 1 : 0 }}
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
