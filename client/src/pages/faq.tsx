import { useEffect, useState } from "react";
import { Layout } from "@/components/layout";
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

const allFaqs = [
  {
    q: "Do I need to live in London?",
    a: "No. While our clinic is based in London, the majority of our programme is delivered via video consultations. We work with patients across the UK and internationally. Diagnostic kits are posted directly to you, and all consultations, reviews, and ongoing support happen remotely. If you're local, in-person sessions are available but not required.",
  },
  {
    q: "Who is this programme designed for?",
    a: "High-performing individuals, executives, and professionals who are proactive about their health span, want to reverse early signs of metabolic decline, or are looking to optimise their physical and cognitive performance.",
  },
  {
    q: "What does a longevity doctor do?",
    a: "We focus on preventative and highly-personalised medicine. Rather than just treating symptoms, we use advanced diagnostics to identify the root causes of ageing and disease, providing actionable protocols to optimise your baseline.",
  },
  {
    q: "What does a programme include?",
    a: "A typical three-month programme includes weekly or fortnightly video consultations, direct doctor support between sessions, a comprehensive longevity assessment, a personalised plan covering all Five Pillars, a diagnostic kit with live glucose monitors, VO\u2082 max assessments, sleep and recovery analysis, and optional biomarkers and genetic testing.",
  },
  {
    q: "What results can I expect?",
    a: "While individual results vary, clients typically see improved energy levels, better sleep quality, metabolic reversal (such as pre-diabetes), improved cardiovascular markers, and enhanced cognitive focus within the first three months.",
  },
  {
    q: "Is this safe if I have existing health conditions?",
    a: "Yes. As a medically-led practice, all protocols are designed around your specific health history, current medications, and unique physiology. We ensure all interventions are medically sound.",
  },
  {
    q: "Can you work with my GP or other doctors?",
    a: "Absolutely. We view ourselves as a complementary layer to your existing healthcare team, and we can liaise directly with your GP or specialists when required.",
  },
  {
    q: "What is the time commitment?",
    a: "The protocols are designed to integrate seamlessly into busy lives. The initial assessment requires a few hours over a couple of weeks, followed by bi-weekly check-ins and the implementation of daily habits.",
  },
  {
    q: "Why is the programme three months?",
    a: "Three months is the minimum time required to establish new physiological baselines, see measurable changes in biomarkers like HbA1c, and embed lasting behavioral changes.",
  },
  {
    q: "What happens after the three-month programme?",
    a: "Most clients graduate to a maintenance phase, involving quarterly reviews and continued direct access to ensure long-term adherence and to adjust protocols as their health improves.",
  },
  {
    q: "How is this different from wellness coaching?",
    a: "We are a clinical medical practice. Every recommendation is rooted in peer-reviewed science, driven by clinical diagnostics, and overseen by a registered medical doctor.",
  },
];

export default function FAQ() {
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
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
                    {faq.a}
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
