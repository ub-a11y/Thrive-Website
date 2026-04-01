import { useEffect, useState, useCallback, useRef } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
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

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-gray-600 text-[15px] font-light leading-relaxed" data-testid="list-item-bullet">
      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] mt-2 flex-shrink-0" />
      <span>{children}</span>
    </li>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-5 text-left focus:outline-none focus:ring-2 focus:ring-[#C9A96E] rounded"
        aria-expanded={open}
        data-testid={`button-faq-${q.slice(0, 20).replace(/\s+/g, '-').toLowerCase()}`}
      >
        <span className="font-serif text-lg text-[#1A1A1A] leading-snug">{q}</span>
        <ChevronDown
          size={18}
          className={`mt-1 flex-shrink-0 text-[#C9A96E] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-gray-600 text-[15px] font-light leading-relaxed">{a}</p>
      </motion.div>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      variants={fadeIn}
      className="font-serif text-3xl md:text-4xl text-[#1D5536] mb-6"
    >
      {children}
    </motion.h2>
  );
}

function scrollToBooking(e: React.MouseEvent) {
  e.preventDefault();
  const el = document.getElementById("booking");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function FitnessGenes() {
  const [calendlyReady, setCalendlyReady] = useState(false);
  const [showCoBrand, setShowCoBrand] = useState(false);
  const heroBrandRef = useRef<HTMLDivElement>(null);
  const handleReady = useCallback(() => setCalendlyReady(true), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const el = heroBrandRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowCoBrand(!entry.isIntersecting),
      { threshold: 0, rootMargin: "-64px 0px 0px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#1A1A1A] selection:bg-[#1D5536] selection:text-[#F9F8F6]">
      <PageHead
        title="FitnessGenes × Thrive Doctor | Genetic Review Consultation"
        description="Turn your FitnessGenes report into clear, doctor-led action. Book a 30-minute Genetic Review Consultation with a longevity doctor for £60."
      />

      {/* MINIMAL TOP BAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#F9F8F6]/95 backdrop-blur-md py-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]" role="navigation" aria-label="Page navigation">
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="relative h-10 flex items-center" data-testid="fg-nav-logo">
            <div
              className={`flex items-center gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                showCoBrand ? "opacity-0 scale-95 pointer-events-none absolute" : "opacity-100 scale-100"
              }`}
            >
              <SafeImage src={logoImg} alt="Thrive Doctor" className="h-8 md:h-10 w-auto object-contain" />
              <span className="font-serif text-base md:text-lg tracking-widest uppercase text-[#1D5536] hidden sm:inline">
                Thrive Doctor
              </span>
            </div>
            <div
              className={`flex items-center gap-2.5 md:gap-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                showCoBrand ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none absolute"
              }`}
            >
              <SafeImage src={fgLogo} alt="FitnessGenes" className="h-7 md:h-9 w-auto object-contain" />
              <span className="text-gray-300 font-light text-base select-none">×</span>
              <div className="flex items-center gap-1.5">
                <SafeImage src={logoImg} alt="" className="h-7 md:h-9 w-auto object-contain" aria-hidden="true" />
                <span className="font-serif text-sm md:text-base tracking-widest uppercase text-[#1D5536] hidden sm:inline">
                  Thrive Doctor
                </span>
              </div>
            </div>
          </div>
          <a
            href="#booking"
            onClick={scrollToBooking}
            className="px-5 py-2.5 bg-[#1D5536] text-[#F9F8F6] font-heading text-[9px] md:text-[10px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
            data-testid="button-nav-book"
          >
            Book Now
          </a>
        </div>
      </nav>

      <main className="flex-grow">
        {/* HERO */}
        <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6" data-testid="section-fg-hero">
          <div className="container mx-auto max-w-3xl text-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div ref={heroBrandRef} variants={fadeIn} className="flex items-center justify-center gap-3 md:gap-5 mb-10">
                <SafeImage src={fgLogo} alt="FitnessGenes" className="h-10 md:h-14 w-auto object-contain" />
                <span className="text-gray-300 font-light text-2xl select-none">×</span>
                <div className="flex items-center gap-2">
                  <SafeImage src={logoImg} alt="" className="h-10 md:h-14 w-auto object-contain" aria-hidden="true" />
                  <span className="font-serif text-lg md:text-xl tracking-widest uppercase text-[#1D5536]">
                    Thrive Doctor
                  </span>
                </div>
              </motion.div>

              <motion.h1
                variants={fadeIn}
                className="font-serif text-4xl md:text-5xl lg:text-[56px] leading-tight tracking-[-0.01em] text-[#1D5536] mb-6"
                data-testid="text-fg-hero-title"
              >
                You've done the test. Now turn your results into clear, doctor-led action.
              </motion.h1>

              <motion.p
                variants={fadeIn}
                className="text-lg text-gray-600 font-light leading-relaxed max-w-2xl mx-auto mb-10"
                data-testid="text-fg-hero-subtitle"
              >
                Your FitnessGenes report provides valuable insight into how your body may respond to training, nutrition, recovery, and long-term health strategies. This consultation helps you get more value from those insights by understanding what matters most, what to prioritise, and what to do next.
              </motion.p>

              {/* OFFER BLOCK */}
              <motion.div
                variants={fadeIn}
                className="bg-white border border-gray-100 shadow-sm p-8 md:p-10 max-w-lg mx-auto text-left mb-8"
                data-testid="fg-offer-block"
              >
                <h2 className="font-serif text-2xl text-[#1A1A1A] mb-2" data-testid="text-fg-offer-title">
                  30-Minute Genetic Review Consultation — £60
                </h2>
                <div className="w-10 h-px bg-[#C9A96E] my-5" />
                <p className="text-gray-500 text-sm font-light mb-4">Your longevity doctor will:</p>
                <ul className="space-y-2.5 mb-5">
                  <Bullet>review your FitnessGenes report ahead of your consultation</Bullet>
                  <Bullet>explain the findings most relevant to you</Bullet>
                  <Bullet>help you identify your highest-priority next steps</Bullet>
                  <Bullet>send you a short written summary afterwards</Bullet>
                </ul>
                <p className="text-gray-500 text-sm font-light italic leading-relaxed">
                  £60 credited towards any further Thrive Doctor assessment or programme, should you choose to continue.
                </p>
              </motion.div>

              <motion.div variants={fadeIn}>
                <a
                  href="#booking"
                  onClick={scrollToBooking}
                  className="group inline-flex items-center gap-3 px-10 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
                  data-testid="button-fg-hero-cta"
                >
                  Book Your Consultation
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>

              <motion.p variants={fadeIn} className="mt-6 text-sm text-gray-400 font-light">
                Doctor-led interpretation. Clear priorities. Actionable next steps.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 — A POWERFUL STARTING POINT */}
        <section className="py-16 md:py-24 px-6 bg-white" data-testid="section-fg-starting-point">
          <motion.div
            className="container mx-auto max-w-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <SectionHeading>A powerful starting point</SectionHeading>
            <motion.p variants={fadeIn} className="text-gray-600 text-lg font-light leading-relaxed">
              FitnessGenes gives you a highly personalised view of your genetic tendencies. This consultation helps translate that insight into clear, practical next steps — so you can act on your results with confidence.
            </motion.p>
          </motion.div>
        </section>

        {/* SECTION 3 — THIS IS IDEAL IF */}
        <section className="py-16 md:py-24 px-6" data-testid="section-fg-ideal-if">
          <motion.div
            className="container mx-auto max-w-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <SectionHeading>This is ideal if:</SectionHeading>
            <motion.ul variants={fadeIn} className="space-y-3">
              <Bullet>you've completed a FitnessGenes report and want help interpreting it properly</Bullet>
              <Bullet>you're unsure which findings matter most</Bullet>
              <Bullet>you want to know what to prioritise first</Bullet>
              <Bullet>you'd like a doctor to explain how to act on your results</Bullet>
              <Bullet>you want help translating your results into clear, personalised next steps</Bullet>
            </motion.ul>
          </motion.div>
        </section>

        {/* SECTION 4 — WHAT YOU'LL GET */}
        <section className="py-16 md:py-24 px-6 bg-white" data-testid="section-fg-what-you-get">
          <motion.div
            className="container mx-auto max-w-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <SectionHeading>What you'll get</SectionHeading>
            <motion.p variants={fadeIn} className="text-gray-600 text-lg font-light leading-relaxed mb-6">
              In your consultation, you will:
            </motion.p>
            <motion.ul variants={fadeIn} className="space-y-3">
              <Bullet>understand what your results may mean for your long-term health and performance</Bullet>
              <Bullet>identify your highest-priority areas to focus on now</Bullet>
              <Bullet>learn which training, nutrition, and recovery strategies are most relevant to you</Bullet>
              <Bullet>receive clear, personalised recommendations you can apply in real life</Bullet>
              <Bullet>ask questions about your report, risks, and next steps</Bullet>
              <Bullet>receive a short written summary afterwards</Bullet>
            </motion.ul>
          </motion.div>
        </section>

        {/* SECTION 5 — WHY THIS IS USEFUL */}
        <section className="py-16 md:py-24 px-6" data-testid="section-fg-why-useful">
          <motion.div
            className="container mx-auto max-w-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <SectionHeading>Why this is useful</SectionHeading>
            <motion.div variants={fadeIn} className="space-y-4 text-gray-600 text-lg font-light leading-relaxed">
              <p>Genetics show tendencies — not destiny.</p>
              <p>Your report highlights important tendencies — this consultation helps you understand how to act on them.</p>
              <p>This consultation helps you understand:</p>
            </motion.div>
            <motion.ul variants={fadeIn} className="space-y-3 mt-4 mb-6">
              <Bullet>what is most relevant to you</Bullet>
              <Bullet>what deserves action first</Bullet>
              <Bullet>what is lower priority</Bullet>
              <Bullet>and what to do next in real life</Bullet>
            </motion.ul>
            <motion.p variants={fadeIn} className="font-serif text-xl italic text-[#1D5536]/90">
              The goal is not more information — it's clearer decisions.
            </motion.p>
          </motion.div>
        </section>

        {/* SECTION 6 — IF YOU WANT DEEPER SUPPORT */}
        <section className="py-16 md:py-24 px-6 bg-white" data-testid="section-fg-deeper-support">
          <motion.div
            className="container mx-auto max-w-2xl"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={stagger}
          >
            <SectionHeading>If you want deeper support</SectionHeading>
            <motion.div variants={fadeIn} className="space-y-4 text-gray-600 text-lg font-light leading-relaxed mb-6">
              <p>For some people, this consultation provides enough clarity to move forward confidently.</p>
              <p>If appropriate, your doctor may also outline optional next steps such as:</p>
            </motion.div>
            <motion.ul variants={fadeIn} className="space-y-3 mb-6">
              <Bullet>deeper metabolic assessment</Bullet>
              <Bullet>continuous glucose monitoring</Bullet>
              <Bullet>cardiovascular or VO₂ max testing</Bullet>
              <Bullet>more structured, doctor-led support</Bullet>
            </motion.ul>
            <motion.div variants={fadeIn} className="space-y-2 text-gray-600 text-lg font-light leading-relaxed">
              <p>There is no obligation to continue beyond the consultation.</p>
              <p className="font-serif italic text-[#1D5536]/90">The purpose of the session is clarity.</p>
            </motion.div>
          </motion.div>
        </section>

        {/* FINAL CTA + CALENDLY */}
        <section id="booking" className="py-16 md:py-24 px-6" data-testid="section-fg-booking">
          <div className="container mx-auto max-w-3xl">
            <motion.div
              className="text-center mb-10"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
            >
              <SectionHeading>Book your consultation</SectionHeading>
              <motion.p variants={fadeIn} className="text-lg text-gray-600 font-light leading-relaxed max-w-xl mx-auto mb-6">
                Turn your FitnessGenes report into clear, personalised action.
              </motion.p>
              <motion.div
                variants={fadeIn}
                className="bg-white border border-gray-100 shadow-sm p-8 max-w-lg mx-auto text-left mb-8"
              >
                <h3 className="font-serif text-xl text-[#1A1A1A] mb-2">
                  30-Minute Genetic Review Consultation — £60
                </h3>
                <div className="w-10 h-px bg-[#C9A96E] my-4" />
                <p className="text-gray-600 text-[15px] font-light leading-relaxed mb-3">
                  Your doctor will review your report ahead of time and help you understand what matters most and what to do next.
                </p>
                <p className="text-gray-500 text-sm font-light italic">
                  £60 credited towards any further Thrive Doctor assessment or programme, should you choose to continue.
                </p>
              </motion.div>
              <motion.div variants={fadeIn}>
                <a
                  href="#booking"
                  onClick={scrollToBooking}
                  className="group inline-flex items-center gap-3 px-10 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
                  data-testid="button-fg-final-cta"
                >
                  Book Your Consultation
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </motion.div>

            <div className="relative" data-testid="fg-calendly-embed">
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

        {/* FAQ */}
        <section className="py-16 md:py-24 px-6 bg-white" data-testid="section-fg-faq">
          <div className="container mx-auto max-w-2xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
            >
              <SectionHeading>Frequently asked questions</SectionHeading>
              <motion.div variants={fadeIn}>
                <FAQItem
                  q="Do I need to send my report in advance?"
                  a="No. If you book using the same name and email address you used for FitnessGenes, your doctor will retrieve your report and review it ahead of your consultation."
                />
                <FAQItem
                  q="Is this just someone reading the report back to me?"
                  a="No. The consultation is designed to help you understand what is most relevant, what to prioritise, and what practical next steps make sense for you."
                />
                <FAQItem
                  q="Is this suitable even if I already feel healthy and active?"
                  a="Yes. Many people book because they want help deciding what matters most and how to use their results intelligently."
                />
                <FAQItem
                  q="Will I be pushed into a programme?"
                  a="No. The purpose of the consultation is clarity. If further support would be helpful, your doctor can outline options — but only if they are genuinely relevant to you."
                />
                <FAQItem
                  q="Is the £60 credited if I continue?"
                  a="Yes. If you go on to any further Thrive Doctor assessment or programme, your £60 consultation fee is credited."
                />
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="py-10 bg-[#163f28] px-6 text-[#F9F8F6]" role="contentinfo">
        <div className="container mx-auto max-w-3xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <SafeImage src={logoImg} alt="" className="h-8 w-8 object-contain" aria-hidden="true" />
              <span className="font-serif text-base uppercase tracking-widest text-[#F9F8F6]">
                Thrive Doctor
              </span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 font-heading text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/70">
              <Link href="/privacy" className="hover:text-[#C9A96E] transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-[#C9A96E] transition-colors">Terms</Link>
              <a href="mailto:team@thrivedoctor.health" className="hover:text-[#C9A96E] transition-colors">Contact</a>
            </div>
          </div>
          <div className="mt-6 text-center">
            <p className="text-xs text-[#F9F8F6]/50 font-heading">&copy; 2026 Thrive Doctor. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
