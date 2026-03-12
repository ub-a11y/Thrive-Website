import { Layout } from "@/components/layout";
import { ConsultationForm } from "@/components/consultation-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { CalendlyEmbed, CalendlyButton } from "@/components/calendly-embed";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Star,
  Activity,
  Heart,
  Brain,
  Moon,
  Dumbbell,
  Check,
  Quote,
  Mail,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { useState, useEffect, useCallback } from "react";
import heroImg from "@assets/editorial-hero.webp";
import doctorImg from "@assets/editorial-doctor.webp";
import abstractImg from "@assets/editorial-abstract.webp";

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const testimonials = [
  {
    name: "Aseem, 68",
    role: "Retired Professional",
    quote: "I stopped one medication I thought I'd be on for life... and I'm sharper than I've been in years.",
  },
  {
    name: "Sandeep, 42",
    role: "Product Lead, Tech",
    quote: "It was interesting being able to see my data in real time\u2026 it was very cool learning how to hack my metabolism.",
  },
  {
    name: "Natasha, 23",
    role: "Resident Doctor",
    quote: "I was burning out\u2026 but now I'm stronger, feel calmer, and just feel like myself again.",
  },
  {
    name: "James, 35",
    role: "Gym Owner",
    quote: "I train daily so was shocked to find out I was pre-diabetic. I learnt exactly how to reverse it.",
  },
  {
    name: "Vinay, 34",
    role: "Finance Professional",
    quote: "With my busy life I thought my declining health was inevitable. I'm now empowered with a trusted routine.",
  },
  {
    name: "Matthew, 58",
    role: "Entrepreneur",
    quote: "I stopped 6 out of 9 of my tablets and reversed my diabetes in 3 months. I feel 20 years younger.",
  },
];

const faqs = [
  { q: "Who is this programme designed for?", a: "High-performing individuals, executives, and professionals who are proactive about their health span, want to reverse early signs of metabolic decline, or are looking to optimise their physical and cognitive performance." },
  { q: "What does a longevity doctor do?", a: "We focus on preventative and highly-personalised medicine. Rather than just treating symptoms, we use advanced diagnostics to identify the root causes of ageing and disease, providing actionable protocols to optimise your baseline." },
  { q: "What does a programme include?", a: "A typical three-month programme includes weekly or fortnightly video consultations, direct doctor support between sessions, a comprehensive longevity assessment, a personalised plan covering all Five Pillars, a diagnostic kit with live glucose monitors, VO\u2082 max assessments, sleep and recovery analysis, and optional biomarkers and genetic testing." },
  { q: "What results can I expect?", a: "While individual results vary, clients typically see improved energy levels, better sleep quality, metabolic reversal (such as pre-diabetes), improved cardiovascular markers, and enhanced cognitive focus within the first three months." },
  { q: "Is this safe if I have existing health conditions?", a: "Yes. As a medically-led practice, all protocols are designed around your specific health history, current medications, and unique physiology. We ensure all interventions are medically sound." },
  { q: "Can you work with my GP or other doctors?", a: "Absolutely. We view ourselves as a complementary layer to your existing healthcare team, and we can liaise directly with your GP or specialists when required." },
  { q: "What is the time commitment?", a: "The protocols are designed to integrate seamlessly into busy lives. The initial assessment requires a few hours over a couple of weeks, followed by bi-weekly check-ins and the implementation of daily habits." },
  { q: "Why is the programme three months?", a: "Three months is the minimum time required to establish new physiological baselines, see measurable changes in biomarkers like HbA1c, and embed lasting behavioral changes." },
  { q: "What happens after the three-month programme?", a: "Most clients graduate to a maintenance phase, involving quarterly reviews and continued direct access to ensure long-term adherence and to adjust protocols as their health improves." },
  { q: "How is this different from wellness coaching?", a: "We are a clinical medical practice. Every recommendation is rooted in peer-reviewed science, driven by clinical diagnostics, and overseen by a registered medical doctor." },
];

const includedItems = [
  "Weekly or fortnightly video consultations",
  "Direct doctor support between sessions",
  "Comprehensive longevity assessment",
  "Personalised Five Pillars plan",
  "Diagnostic kit with glucose monitors",
  "VO\u2082 max assessments",
  "Sleep and recovery analysis",
  "Optional biomarkers and genetic testing",
];

const pillars = [
  { icon: Activity, title: "Metabolic Health", desc: "Stable glucose, better body composition, and reduced disease risk through continuous monitoring and personalised nutrition." },
  { icon: Heart, title: "Heart Health", desc: "Lower your biological heart age with VO\u2082 max testing, advanced lipid analysis, and targeted cardiovascular protocols." },
  { icon: Brain, title: "Brain & Mood", desc: "Optimise focus, stress resilience, and cognitive performance using neuroscience-based approaches." },
  { icon: Moon, title: "Sleep & Recovery", desc: "Restructure your rest to boost growth hormone release, improve recovery, and sharpen daytime performance." },
  { icon: Dumbbell, title: "Strength & Movement", desc: "Muscle is your longevity currency. Custom strength programmes to prevent age-related decline and maintain functional power." },
];

const videoTestimonials = [
  {
    title: "Tremendous Progress in 30 Days",
    description: "Real results from a patient's first month",
    embedId: "PH46jaLvsps",
  },
  {
    title: "London 2012 Olympian",
    description: "Elite performance meets longevity medicine",
    embedId: "8HMBMsGqv7U",
  },
  {
    title: "A Patient's Longevity Journey",
    description: "A personal story of transformation",
    embedId: "ellTN5oEjjU",
  },
];

function VideoTestimonialsCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  const onSelect = useCallback(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    setCount(api.scrollSnapList().length);
  }, [api]);

  useEffect(() => {
    if (!api) return;
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, onSelect]);

  return (
    <section
      className="py-32 bg-[#0F2E1E] px-6 md:px-12"
      aria-label="Video testimonials from patients"
      data-testid="section-video-testimonials"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">
            Patient Stories
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F9F8F6]">
            See the Results for Yourself
          </h2>
          <p className="mt-6 text-[#F9F8F6]/60 font-light max-w-xl mx-auto">
            Hear directly from our patients about their experience with Thrive Doctor.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Carousel
            setApi={setApi}
            opts={{ loop: true, align: "center" }}
            className="w-full"
            aria-label="Patient testimonial videos"
          >
            <CarouselContent className="-ml-6">
              {videoTestimonials.map((video, i) => {
                const isActive = i === current;
                return (
                  <CarouselItem
                    key={i}
                    className="pl-6 basis-[85%] md:basis-1/2 lg:basis-1/3"
                    data-testid={`video-testimonial-${i}`}
                  >
                    <div
                      className={`p-3 md:p-4 rounded-sm shadow-2xl transition-all duration-500 ${
                        isActive
                          ? "bg-black/40 scale-100 ring-1 ring-[#C9A96E]/30"
                          : "bg-black/20 scale-[0.92] opacity-70"
                      }`}
                    >
                      <div className="aspect-video overflow-hidden bg-black">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.embedId}?rel=0&showinfo=0`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          loading="lazy"
                          className="w-full h-full"
                        />
                      </div>
                      <div className="pt-5 pb-2 px-1">
                        <p className="font-serif text-xl md:text-2xl text-[#F9F8F6]">
                          {video.title}
                        </p>
                        <p className="mt-1 text-sm text-[#C9A96E] font-light tracking-wide">
                          {video.description}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>

            <CarouselPrevious
              className="hidden md:inline-flex -left-4 lg:-left-14 top-[40%] h-12 w-12 rounded-full border-[#C9A96E]/40 bg-transparent text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0F2E1E] hover:border-[#C9A96E] transition-all duration-300"
              data-testid="button-video-prev"
            />
            <CarouselNext
              className="hidden md:inline-flex -right-4 lg:-right-14 top-[40%] h-12 w-12 rounded-full border-[#C9A96E]/40 bg-transparent text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0F2E1E] hover:border-[#C9A96E] transition-all duration-300"
              data-testid="button-video-next"
            />
          </Carousel>

          <div className="flex justify-center gap-3 mt-10" data-testid="video-dot-indicators">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                onClick={() => api?.scrollTo(i)}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${
                  i === current
                    ? "w-8 bg-[#C9A96E]"
                    : "w-2 bg-[#F9F8F6]/25 hover:bg-[#F9F8F6]/50"
                }`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
                data-testid={`video-dot-${i}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12" data-testid="section-hero" aria-label="Welcome to Thrive Doctor">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <motion.div
              className="lg:col-span-7 relative z-10"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={fadeIn} className="flex items-center gap-4 mb-10">
                <div className="w-12 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#1D5536]">
                  Harley Street, London
                </span>
              </motion.div>

              <motion.h1
                variants={fadeIn}
                className="font-serif text-6xl md:text-8xl lg:text-[110px] leading-[0.85] tracking-[-0.02em] text-[#1D5536] mb-10"
                data-testid="text-hero-title"
              >
                Longevity<br />
                <span className="italic font-light text-[#C9A96E] ml-12 md:ml-24">Medicine</span>
              </motion.h1>

              <motion.div variants={fadeIn} className="ml-12 md:ml-24 max-w-lg">
                <p className="text-lg text-gray-600 font-light leading-relaxed mb-12" data-testid="text-hero-subtitle">
                  Doctor-led clinical protocols designed to master your energy, elevate performance, and secure long-term health.
                </p>

                <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
                  <a
                    href="#booking"
                    className="group w-full sm:w-auto relative px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] overflow-hidden inline-flex items-center justify-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
                    data-testid="button-hero-assessment"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Start Assessment <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                    <div className="absolute inset-0 bg-[#163f28] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>
                  </a>
                  <CalendlyButton
                    className="px-8 py-4 text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] border border-[#1D5536] hover:bg-[#1D5536] hover:text-[#F9F8F6] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C9A96E] inline-flex items-center justify-center gap-3"
                    data-testid="button-hero-consultation"
                  >
                    Consultation — £50
                  </CalendlyButton>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="lg:col-span-5 relative mt-12 lg:mt-0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto overflow-hidden shadow-2xl">
                <img
                  src={heroImg}
                  alt="Luxury Medical Consultation Space"
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
                  width={1408}
                  height={768}
                  fetchPriority="high"
                  data-testid="img-hero"
                />
                <div className="absolute inset-0 bg-[#1D5536]/10 mix-blend-multiply"></div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-6 -left-4 md:-left-12 bg-white p-6 md:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.08)] max-w-[280px] border border-gray-100"
              >
                <div className="flex gap-1 mb-3 text-[#C9A96E]">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="font-serif italic text-xl text-[#1A1A1A] mb-4 leading-snug" data-testid="text-hero-quote">
                  "The level of detail is unmatched."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-[1px] bg-[#1D5536]"></div>
                  <p className="font-heading text-[9px] uppercase tracking-widest text-gray-500">CEO, London</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="py-10 bg-white" aria-label="Trusted by professionals from leading organisations" data-testid="section-trusted-by">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <p className="font-heading text-[9px] uppercase tracking-[0.3em] text-gray-500 whitespace-nowrap">
              Trusted by professionals from
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              {["Goldman Sachs", "McKinsey & Co", "Google", "NHS", "BBC"].map((company, i) => (
                <span key={i} className="font-serif text-xl md:text-2xl tracking-wide text-gray-500 hover:text-[#1D5536] transition-colors cursor-default" data-testid={`text-trusted-company-${i}`}>
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LONGEVITY MEDICINE, DONE PROPERLY + £50 PRICING */}
      <section id="about" className="py-24 md:py-32 bg-[#F9F8F6] px-6 md:px-12" aria-label="About our approach" data-testid="section-about">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeIn} className="font-serif text-4xl md:text-5xl text-[#1D5536] mb-8 leading-tight">
              Longevity Medicine, <span className="italic text-[#C9A96E]">done properly.</span>
            </motion.h2>
            <motion.p variants={fadeIn} className="text-lg text-gray-600 font-light leading-relaxed mb-6 max-w-2xl mx-auto">
              Most people know they should be healthier — but don't know where to start. We provide clear, doctor-led guidance to help you take control of your energy, performance, and long-term health.
            </motion.p>
            <motion.p variants={fadeIn} className="text-lg text-gray-600 font-light leading-relaxed mb-12 max-w-2xl mx-auto">
              Every plan is built around your unique biology, lifestyle and goals. No guesswork, no generic advice — just a clear path forward backed by evidence.
            </motion.p>

            <motion.div variants={fadeIn} className="bg-white p-8 md:p-12 max-w-xl mx-auto shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-gray-100">
              <p className="font-heading text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-3">Initial Consultation</p>
              <p className="font-serif text-5xl text-[#1D5536] mb-2" data-testid="text-price">£50</p>
              <p className="text-gray-500 text-sm font-light mb-8">30-minute video consultation with a longevity doctor</p>
              <CalendlyButton
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] focus:outline-none focus:ring-2 focus:ring-[#C9A96E] transition-all duration-300"
                data-testid="button-consultation-cta"
              >
                Book a Consultation <ArrowRight size={14} aria-hidden="true" />
              </CalendlyButton>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* AS FEATURED IN */}
      <section className="py-10 bg-white" aria-label="Press mentions" data-testid="section-featured-in">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <p className="font-heading text-[9px] uppercase tracking-[0.3em] text-gray-500 whitespace-nowrap">
              As Featured In
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
              {["The Lancet", "Tatler", "Evening Standard", "City A.M.", "Health & Fitness"].map((pub, i) => (
                <span
                  key={i}
                  className="font-serif text-lg md:text-xl tracking-wide text-gray-500 hover:text-[#1D5536] transition-colors cursor-default"
                  data-testid={`text-press-${pub.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {pub}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section id="approach" className="py-32 md:py-40 px-6 md:px-12 bg-[#1D5536] text-[#F9F8F6]" aria-label="Our medical approach" data-testid="section-approach">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <motion.h2 variants={fadeIn} className="font-serif text-5xl md:text-7xl mb-12 leading-[1.05]">
                Medicine, <br />
                <span className="italic text-[#C9A96E] font-light">elevated.</span>
              </motion.h2>

              <div className="space-y-8 text-lg font-light text-[#F9F8F6]/85 max-w-lg">
                <motion.p variants={fadeIn}>
                  Success has a biological cost. The habits that drive high performance often accelerate ageing by undermining metabolic health and cardiovascular resilience.
                </motion.p>
                <motion.p variants={fadeIn}>
                  We do not guess. We measure, analyze, and optimize. Your plan runs quietly in the background, enhancing your life without adding friction.
                </motion.p>
              </div>

              <motion.div variants={fadeIn} className="mt-16 pt-16 border-t border-[#F9F8F6]/20 flex gap-16">
                <div>
                  <div className="font-serif text-4xl mb-2 text-[#F9F8F6]">15<span className="text-[#C9A96E]">+</span></div>
                  <div className="font-heading text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/70">Years Experience</div>
                </div>
                <div>
                  <div className="font-serif text-4xl mb-2 text-[#F9F8F6]">1:1</div>
                  <div className="font-heading text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/70">Personal Care</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="aspect-[3/4] max-w-md mx-auto relative overflow-hidden">
                <img
                  src={abstractImg}
                  alt="Abstract Longevity Concept"
                  className="w-full h-full object-cover grayscale opacity-90 mix-blend-luminosity hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                  width={1280}
                  height={896}
                  loading="lazy"
                  data-testid="img-approach"
                />
                <div className="absolute inset-0 border border-[#F9F8F6]/10 m-6"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FIVE PILLARS */}
      <section id="pillars" className="py-24 md:py-32 px-6 md:px-12 bg-white overflow-hidden" aria-label="Our approach — Five Pillars of Longevity" data-testid="section-pillars">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Framework</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536] mb-4">Five Pillars of Longevity</h2>
            <p className="text-gray-500 font-light max-w-lg mx-auto">
              A structured, evidence-based approach covering every aspect of your long-term health.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-0 max-w-6xl mx-auto">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex-1 flex flex-col items-center text-center"
                data-testid={`card-pillar-${i}`}
              >
                <div className="relative w-full flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#1D5536] flex items-center justify-center relative z-10 group-hover:bg-[#C9A96E] transition-colors duration-500">
                    <pillar.icon className="w-7 h-7 text-[#F9F8F6]" strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <div className="w-[2px] h-20 bg-gradient-to-b from-[#1D5536] to-[#C9A96E]/40 group-hover:to-[#C9A96E] transition-colors duration-500"></div>

                  <div className="w-full px-4 lg:px-6 pb-8">
                    <div className="font-heading text-[9px] uppercase tracking-[0.3em] text-[#C9A96E] mb-3">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-serif text-xl lg:text-2xl text-[#1A1A1A] mb-4">{pillar.title}</h3>
                    <p className="font-light text-gray-600 leading-relaxed text-sm">{pillar.desc}</p>
                  </div>
                </div>

                {i < pillars.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-px w-[1px] h-[calc(100%-2rem)] bg-[#1D5536]/10"></div>
                )}
                {i < pillars.length - 1 && (
                  <div className="lg:hidden w-24 h-[1px] bg-[#1D5536]/10 mx-auto mb-8"></div>
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <CalendlyButton
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] focus:outline-none focus:ring-2 focus:ring-[#C9A96E] transition-all duration-300"
              data-testid="button-pillars-book"
            >
              Book a Consultation <ArrowRight size={14} aria-hidden="true" />
            </CalendlyButton>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-[#F9F8F6] px-6 md:px-12" aria-label="How it works" data-testid="section-how-it-works">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Process</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536]">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-[1px] bg-[#1D5536]/20"></div>

            {[
              { num: "01", title: "Book & Assess", desc: "Initial consultation and comprehensive diagnostic assessment including continuous glucose monitoring and blood panels." },
              { num: "02", title: "Get Your Plan", desc: "A highly personalised Five Pillars longevity protocol tailored to your unique biochemistry and lifestyle." },
              { num: "03", title: "See Results", desc: "Ongoing doctor-led support, regular biomarker tracking, and protocol adjustments to ensure continuous optimisation." },
            ].map((step, i) => (
              <div key={i} className="relative text-center group" data-testid={`card-step-${i + 1}`}>
                <div className="w-16 h-16 bg-[#F9F8F6] border border-[#1D5536] text-[#1D5536] rounded-full flex items-center justify-center mx-auto mb-8 font-serif text-2xl relative z-10 group-hover:bg-[#1D5536] group-hover:text-[#F9F8F6] transition-colors duration-500">
                  {step.num}
                </div>
                <h3 className="font-serif text-2xl text-[#1A1A1A] mb-4">{step.title}</h3>
                <p className="font-light text-gray-600 leading-relaxed text-sm px-4">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section id="programme" className="py-24 md:py-32 bg-white px-6 md:px-12" aria-label="What is included in the programme" data-testid="section-programme">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Programme Details</span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536] mb-8">What's Included</h2>
              <p className="font-light text-gray-600 leading-relaxed mb-8">
                A highly structured 3-month medical protocol designed to overhaul your health trajectory.
              </p>
              <CalendlyButton
                className="inline-flex items-center gap-3 px-6 py-3 text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] border border-[#1D5536] hover:bg-[#1D5536] hover:text-[#F9F8F6] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
                data-testid="button-view-pricing"
              >
                View Pricing <ArrowRight size={14} aria-hidden="true" />
              </CalendlyButton>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
                {includedItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-[#F9F8F6] border border-gray-100" data-testid={`card-included-${i}`}>
                    <Check className="text-[#C9A96E] w-5 h-5 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                    <span className="font-light text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOCTOR PROFILE */}
      <section id="doctor" className="py-32 bg-[#F9F8F6] px-6 md:px-12" aria-label="About the doctor" data-testid="section-doctor">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <motion.div
              className="lg:w-5/12 w-full max-w-md"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="aspect-[3/4] overflow-hidden shadow-xl">
                <img
                  src={doctorImg}
                  alt="Dr. Gaurav Gupta"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  width={896}
                  height={1280}
                  loading="lazy"
                  data-testid="img-doctor"
                />
              </div>
            </motion.div>

            <div className="lg:w-7/12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#1D5536]">
                  The Practitioner
                </span>
              </div>

              <h2 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] mb-8" data-testid="text-doctor-name">
                Dr. Gaurav Gupta
              </h2>

              <div className="text-lg font-light text-gray-600 space-y-6 max-w-xl">
                <p>
                  With over 15 years of clinical experience spanning A&E, intensive care, and corporate medicine, Dr. Gupta identified a critical flaw in traditional healthcare: it waits for illness to strike.
                </p>
                <p>
                  Thrive Doctor was established as an antidote to reactionary medicine. We provide high-net-worth individuals with the strategic medical oversight required to extend their healthspan alongside their lifespan.
                </p>
                <div className="pt-10 border-t border-gray-200 mt-10">
                  <p className="font-serif italic text-2xl text-[#1D5536] mb-4">
                    "Health is not merely the absence of disease — it is the presence of vitality."
                  </p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-heading">
                    MBBS, BMedSci Hons, MRCGP
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO TESTIMONIALS */}
      <VideoTestimonialsCarousel />

      {/* CORPORATE WELLNESS */}
      <section id="corporate" className="py-24 bg-[#1D5536] px-6 md:px-12 text-[#F9F8F6]" aria-label="Corporate wellness programme" data-testid="section-corporate">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-4">Enterprise</span>
              <h2 className="font-serif text-4xl md:text-5xl mb-6">Corporate Wellness</h2>
              <p className="font-light text-[#F9F8F6]/85 mb-8 leading-relaxed">
                Elevate your executive team's performance with our bespoke corporate health strategies. We design programmes that reduce burnout and optimise cognitive function at the highest levels of leadership.
              </p>
              <a
                href="#booking"
                className="px-8 py-4 bg-transparent border border-[#F9F8F6] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#F9F8F6] hover:text-[#1D5536] transition-colors duration-500 inline-block focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
                data-testid="button-corporate-enquire"
              >
                Enquire Now
              </a>
            </div>

            <div className="bg-[#163f28] p-10 md:p-14 relative">
              <Quote className="absolute top-8 left-8 w-12 h-12 text-[#1D5536] opacity-50" aria-hidden="true" />
              <div className="relative z-10">
                <p className="font-serif text-2xl md:text-3xl italic leading-relaxed mb-8 text-[#F9F8F6]" data-testid="text-corporate-testimonial">
                  "Dr. Gupta's approach transformed our leadership team's energy and resilience during a critical merger."
                </p>
                <div className="font-heading text-xs tracking-widest uppercase text-[#C9A96E]">
                  Tom Forrest, CEO
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TEXT TESTIMONIALS */}
      <section id="testimonials" className="py-32 bg-[#F9F8F6] px-6 md:px-12" aria-label="Patient testimonials" data-testid="section-testimonials">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-4">Patient Outcomes</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A]">What Our Patients Say</h2>
            <p className="mt-4 text-gray-500 font-light max-w-xl mx-auto">Real stories from people who took control of their health.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white p-8 border border-[#1D5536]/10 shadow-sm flex flex-col"
                data-testid={`card-testimonial-${i}`}
              >
                <div className="flex text-[#C9A96E] mb-6 gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                </div>
                <p className="font-light text-gray-600 mb-8 flex-grow leading-relaxed">
                  "{t.quote}"
                </p>
                <div className="pt-6 border-t border-gray-100">
                  <div className="font-heading text-xs font-medium uppercase tracking-widest text-[#1A1A1A] mb-1">{t.name}</div>
                  <div className="font-heading text-[10px] uppercase tracking-widest text-gray-500">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 flex justify-center items-center gap-4" data-testid="text-google-reviews">
            <div className="flex text-[#C9A96E] gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <span className="text-sm text-gray-500 font-light">
              <strong className="text-[#1A1A1A]">5.0</strong> from 9 Google reviews
            </span>
          </div>
        </div>
      </section>

      {/* START YOUR LONGEVITY JOURNEY (Dual Path) */}
      <section className="py-24 bg-white px-6 md:px-12" aria-label="Start your longevity journey" data-testid="section-dual-path">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Get Started</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536]">Start Your Longevity Journey</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#F9F8F6] p-8 md:p-10 border border-gray-100 text-center flex flex-col">
              <h3 className="font-serif text-2xl text-[#1A1A1A] mb-4">Free Assessment</h3>
              <p className="font-light text-gray-600 mb-8 flex-grow">
                Take our quick health questionnaire to understand where your health stands and what you could improve.
              </p>
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#1D5536] text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#1D5536] hover:text-[#F9F8F6] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
                data-testid="button-free-assessment"
              >
                Start Assessment <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="bg-[#1D5536] p-8 md:p-10 text-[#F9F8F6] text-center flex flex-col">
              <h3 className="font-serif text-2xl mb-4">Book a Consultation</h3>
              <p className="font-light text-[#F9F8F6]/80 mb-4 flex-grow">
                30-minute video consultation with a longevity doctor. We'll discuss your goals and create a clear next step.
              </p>
              <p className="font-serif text-3xl text-[#C9A96E] mb-6">£50</p>
              <CalendlyButton
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C9A96E] text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#F9F8F6] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white"
                data-testid="button-dual-path-book"
              >
                Book Now <ArrowRight size={14} aria-hidden="true" />
              </CalendlyButton>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 bg-[#F9F8F6] px-6 md:px-12" aria-label="Frequently asked questions" data-testid="section-faq">
        <div className="container mx-auto max-w-3xl">
          <div className="mb-20 text-center">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Inquiries</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536]">Frequently Asked Questions</h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-200 py-2" data-testid={`faq-item-${i}`}>
                <AccordionTrigger className="hover:no-underline font-serif text-xl md:text-2xl text-[#1A1A1A] text-left [&[data-state=open]]:text-[#1D5536]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-base font-light text-gray-600 leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-20 bg-[#1D5536] px-6 md:px-12 text-[#F9F8F6]" aria-label="Newsletter signup" data-testid="section-newsletter">
        <div className="container mx-auto max-w-xl text-center">
          <Mail className="w-8 h-8 text-[#C9A96E] mx-auto mb-6" strokeWidth={1.5} aria-hidden="true" />
          <h2 className="font-serif text-4xl mb-4">The Longevity Briefing</h2>
          <p className="font-light text-[#F9F8F6]/80 mb-8">
            Curated medical insights and performance strategies, delivered directly to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* BOOKING / CALENDLY + FORM */}
      <section id="booking" className="py-24 bg-[#F9F8F6] px-6 md:px-12" aria-label="Book a consultation" data-testid="section-booking">
        <div className="container mx-auto">
          <div className="max-w-5xl mx-auto bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col md:flex-row border border-gray-100">
            <div className="md:w-5/12 bg-[#1D5536] text-[#F9F8F6] p-10 md:p-12 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 text-sm text-[#F9F8F6]/90 mb-6 font-heading text-[10px] uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 rounded-full bg-[#C9A96E] animate-pulse" aria-hidden="true" />
                  Now Booking
                </span>

                <h3 className="font-serif text-3xl md:text-4xl mb-6 leading-tight">Book Your Consultation</h3>
                <p className="text-[#F9F8F6]/80 mb-8 text-sm font-light leading-relaxed">
                  30-minute video consultation with a longevity doctor. We'll discuss your goals, assess key risks, and create a clear next step.
                </p>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E] mb-2">Format</h4>
                    <p className="text-[#F9F8F6]/85 text-sm font-light">Video Consultation<br />London-Based Doctors</p>
                  </div>
                  <div>
                    <h4 className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E] mb-2">Price</h4>
                    <p className="text-[#F9F8F6]/85 text-sm font-light">From £50</p>
                  </div>
                  <div>
                    <h4 className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E] mb-2">Response Time</h4>
                    <p className="text-[#F9F8F6]/85 text-sm font-light">Within 24 Hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-7/12 bg-white">
              <div className="p-6 md:p-8">
                <p className="font-heading text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-4">Choose a Time</p>
                <CalendlyEmbed url="https://calendly.com/thrivedoctor/longevitymasterplan" />
              </div>
              <div className="relative px-6 md:px-8 py-4">
                <div className="absolute inset-x-6 md:inset-x-8 top-1/2 h-[1px] bg-gray-200"></div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-4 font-heading text-[10px] uppercase tracking-[0.3em] text-gray-400">Or</span>
                </div>
              </div>
              <div className="p-6 md:p-8 bg-[#163f28]">
                <p className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#F9F8F6]/70 mb-6 text-center">Send us a message</p>
                <ConsultationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
