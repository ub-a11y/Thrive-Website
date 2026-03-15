import { useEffect, useState } from "react";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { Link } from "wouter";
import { CalendlyButton } from "@/components/calendly-embed";
import { ContactFormModal } from "@/components/consultation-form";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const allFaqs: { q: string; a: string | React.ReactNode }[] = [
  {
    q: "Do I need to live in London?",
    a: "No. While Thrive Doctor is based in London, the programme is delivered remotely across the UK through video consultations, doctor support, and home-delivered testing where appropriate. Living in London is not necessary.",
  },
  {
    q: "What does a longevity doctor do?",
    a: "A longevity doctor specialises in preventative and performance medicine. We use glucose data, VO\u2082 max testing, biomarkers, sleep analysis, and clinical review to identify your biggest levers, improve long-term health, and support you between consultations.",
  },
  {
    q: "What does a programme include?",
    a: "This is a bespoke service. A typical three-month programme includes weekly or fortnightly video consultations, direct doctor support between sessions, a comprehensive longevity assessment, a personalised plan covering all Five Pillars, continuous glucose monitoring, VO\u2082 max assessments, sleep and recovery analysis, and optional biomarkers or genetic testing.",
  },
  {
    q: "Is this safe if I have existing health conditions?",
    a: "Yes. We routinely support individuals managing diabetes, hypertension, high cholesterol, and mood-related conditions. All recommendations are personalised, clinically monitored, and designed around your health history, current medication, and wider medical context.",
  },
  {
    q: "Can you work with my GP or other doctors?",
    a: "Yes. With your consent, we can work alongside your GP, specialist, or wider healthcare team to create a more unified plan for your long-term health. We do not replace them. We focus on proactive, preventative, and performance medicine.",
  },
  {
    q: "How is this different from wellness coaching?",
    a: "This is medical, not cosmetic. All consultations are with doctors using diagnostics, biomarkers, metabolic data, sleep analysis, and VO\u2082 max assessments. Everything is measurable, evidence-based, and designed to produce meaningful improvements in healthspan.",
  },
  {
    q: "What happens after the three-month programme?",
    a: "Most clients move into an ongoing review phase with fortnightly, monthly, or quarterly follow-up. This helps maintain progress, refine the plan, and strengthen long-term results.",
  },
  {
    q: "Who is this programme designed for?",
    a: "This programme is designed for founders, executives, professionals, and high-performing individuals who want measurable improvement in long-term health, energy, performance, and disease risk. It is best suited to people who value precision, structured medical guidance, and a highly personalised approach.",
  },
  {
    q: "What results can I expect?",
    a: "Results vary depending on your starting point, consistency, and goals, but clients commonly see improvements in energy, sleep, metabolic control, cardiovascular markers, body composition, fitness, and cognitive clarity. For those with early metabolic dysfunction, it is also possible to see meaningful improvement in markers such as blood pressure, HbA1c, and medication reliance under medical guidance.",
  },
  {
    q: "What is the time commitment?",
    a: "The programme is designed to fit around demanding lives. Consultations are usually one hour each week or fortnight, with the wider plan built to run quietly in the background of your work, travel, and family life. Most clients are not asked to overhaul everything at once, but to implement targeted changes that deliver the greatest return.",
  },
  {
    q: "Why is the programme three months?",
    a: "Three months is the minimum period that allows us to collect meaningful data, identify patterns, implement precise interventions, and assess whether the changes are working. It also gives enough time for improvements in areas such as glucose control, sleep, recovery, fitness, and behaviour to become measurable and more sustainable.",
  },
  {
    q: "Do you replace my GP?",
    a: "No. Your GP remains responsible for acute issues, established medical conditions, and general primary care. Thrive Doctor focuses on optimisation, prevention, and long-term performance, and where appropriate we can work alongside your GP or wider healthcare team.",
  },
  {
    q: "Do you offer one-off consultations?",
    a: "calendly-special",
  },
];

export default function FAQ() {
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <PageHead
        title="Frequently Asked Questions"
        description="Answers to common questions about Thrive Doctor's longevity programmes, consultations, pricing, and what to expect from doctor-led preventative medicine."
      />
      <section className="pt-40 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-faq-page">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] hover:text-[#C9A96E] transition-colors mb-8"
              data-testid="link-back-home"
            >
              <ArrowLeft size={14} aria-hidden="true" /> Back to Home
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-20 text-center"
          >
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">
              Enquiries
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-[#1D5536] mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-500 font-light max-w-lg mx-auto">
              Everything you need to know about our longevity programmes, process, and what to expect.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {allFaqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-200 py-2" data-testid={`faq-page-item-${i}`}>
                  <AccordionTrigger className="hover:no-underline font-serif text-xl md:text-2xl text-[#1A1A1A] text-left [&[data-state=open]]:text-[#1D5536]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base font-light text-gray-600 leading-relaxed pb-6">
                    {faq.a === "calendly-special" ? (
                      <span>
                        We do not usually offer traditional one-off appointments as a standalone service. Most people begin with an{" "}
                        <CalendlyButton
                          className="inline text-[#1D5536] underline underline-offset-4 decoration-[#C9A96E] hover:text-[#C9A96E] transition-colors cursor-pointer font-normal"
                          data-testid="button-faq-initial-consultation"
                        >
                          Initial Consultation
                        </CalendlyButton>
                        {" "}or a <strong className="font-semibold text-[#1A1A1A]">2-Week Metabolic Assessment</strong> so we can understand your health priorities and recommend the most appropriate next step. This typically includes two weeks of continuous glucose monitoring, VO₂ max testing, doctor review, and a consultation to clarify the best next step.
                      </span>
                    ) : (
                      faq.a
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 text-center"
          >
            <p className="text-gray-500 font-light mb-8">
              Still have questions?{" "}
              <button
                onClick={() => setContactOpen(true)}
                className="text-[#1D5536] underline underline-offset-4 decoration-[#C9A96E] hover:text-[#C9A96E] transition-colors cursor-pointer"
                data-testid="button-get-in-touch"
              >
                Get in touch with our team.
              </button>
            </p>
            <CalendlyButton
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] focus:outline-none focus:ring-2 focus:ring-[#C9A96E] transition-all duration-300"
              data-testid="button-faq-consultation"
            >
              Book a Consultation <ArrowRight size={14} aria-hidden="true" />
            </CalendlyButton>
          </motion.div>
        </div>
      </section>
      <ContactFormModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </Layout>
  );
}
