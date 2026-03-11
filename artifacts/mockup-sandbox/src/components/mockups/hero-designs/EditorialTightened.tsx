import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  Menu, 
  X, 
  Activity, 
  Heart, 
  Brain, 
  Moon, 
  Dumbbell,
  Quote,
  ChevronDown,
  Star,
  Check,
  Mail
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";

export default function EditorialTightened() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const testimonials = [
    {
      name: "Sandeep, 42",
      role: "Product Lead, Tech",
      quote: "It was interesting being able to see my data in real time… it was very cool learning how to hack my metabolism."
    },
    {
      name: "Natasha, 23",
      role: "Resident Doctor",
      quote: "I was burning out… but now I'm stronger, feel calmer, and just feel like myself again."
    },
    {
      name: "James, 35",
      role: "Gym Owner",
      quote: "I train daily so was shocked to find out I was pre-diabetic. I learnt exactly how to reverse it."
    },
    {
      name: "Vinay, 34",
      role: "Finance Professional",
      quote: "With my busy life I thought my declining health was inevitable. I'm now empowered with a trusted routine."
    },
    {
      name: "Matthew, 58",
      role: "Entrepreneur",
      quote: "I stopped 6 out of 9 of my tablets and reversed my diabetes in 3 months. I feel 20 years younger."
    }
  ];

  const faqs = [
    { q: "Who is this programme designed for?", a: "High-performing individuals, executives, and professionals who are proactive about their health span, want to reverse early signs of metabolic decline, or are looking to optimise their physical and cognitive performance." },
    { q: "What does a longevity doctor do?", a: "We focus on preventative and highly-personalised medicine. Rather than just treating symptoms, we use advanced diagnostics to identify the root causes of ageing and disease, providing actionable protocols to optimise your baseline." },
    { q: "What does a programme include?", a: "A comprehensive longevity assessment, advanced diagnostic testing (including glucose monitoring and VO₂ max), a personalised Five Pillars plan, weekly or fortnightly consultations, and direct doctor access." },
    { q: "What results can I expect?", a: "While individual results vary, clients typically see improved energy levels, better sleep quality, metabolic reversal (such as pre-diabetes), improved cardiovascular markers, and enhanced cognitive focus within the first three months." },
    { q: "Is this safe if I have existing health conditions?", a: "Yes. As a medically-led practice, all protocols are designed around your specific health history, current medications, and unique physiology. We ensure all interventions are medically sound." },
    { q: "Can you work with my GP or other doctors?", a: "Absolutely. We view ourselves as a complementary layer to your existing healthcare team, and we can liaise directly with your GP or specialists when required." },
    { q: "What is the time commitment?", a: "The protocols are designed to integrate seamlessly into busy lives. The initial assessment requires a few hours over a couple of weeks, followed by bi-weekly check-ins and the implementation of daily habits." },
    { q: "Why is the programme three months?", a: "Three months is the minimum time required to establish new physiological baselines, see measurable changes in biomarkers like HbA1c, and embed lasting behavioral changes." },
    { q: "What happens after the three-month programme?", a: "Most clients graduate to a maintenance phase, involving quarterly reviews and continued direct access to ensure long-term adherence and to adjust protocols as their health improves." },
    { q: "How is this different from wellness coaching?", a: "We are a clinical medical practice. Every recommendation is rooted in peer-reviewed science, driven by clinical diagnostics, and overseen by a registered medical doctor." }
  ];

  const includedItems = [
    "Weekly/fortnightly video consultations",
    "Direct doctor support",
    "Comprehensive longevity assessment",
    "Personalised Five Pillars plan",
    "Diagnostic kit with glucose monitors",
    "VO₂ max assessments",
    "Sleep and recovery analysis",
    "Optional biomarkers and genetic testing"
  ];

  const featuredIn = [
    "The Lancet", "Tatler", "Evening Standard", "City A.M.", "Health & Fitness"
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] font-['Inter'] overflow-x-hidden selection:bg-[#1D5536] selection:text-[#F9F8F6]">
      {/* NAVIGATION */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          isScrolled ? "bg-[#F9F8F6]/95 backdrop-blur-md py-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]" : "bg-transparent py-8"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-[#1D5536] text-xl">✦</span>
            <span className={`font-['Cormorant_Garamond'] text-2xl tracking-widest uppercase ${isScrolled ? "text-[#1D5536]" : "text-[#1A1A1A]"}`}>
              Thrive Doctor
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] font-medium">
            <a href="#approach" className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Approach</a>
            <a href="#pillars" className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">The Pillars</a>
            <a href="#programme" className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Programme</a>
            <a href="#journal" className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Journal</a>
            <button className="px-6 py-3 bg-[#1D5536] text-[#F9F8F6] hover:bg-[#163f28] transition-colors duration-500 tracking-widest border border-[#1D5536]">
              Consultation
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-[#1A1A1A]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#F9F8F6] z-40 pt-32 px-6 flex flex-col gap-8 font-['Cormorant_Garamond'] text-4xl"
          >
            <a href="#approach" onClick={() => setMobileMenuOpen(false)}>Approach</a>
            <a href="#pillars" onClick={() => setMobileMenuOpen(false)}>The Pillars</a>
            <a href="#programme" onClick={() => setMobileMenuOpen(false)}>Programme</a>
            <a href="#journal" onClick={() => setMobileMenuOpen(false)}>Journal</a>
            <button className="mt-8 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-['Montserrat'] text-xs uppercase tracking-widest w-full">
              Book Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Typography Column */}
            <motion.div 
              className="lg:col-span-7 relative z-10"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={fadeIn} className="flex items-center gap-4 mb-10">
                <div className="w-12 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#1D5536]">
                  Harley Street, London
                </span>
              </motion.div>
              
              <motion.h1 
                variants={fadeIn}
                className="font-['Cormorant_Garamond'] text-6xl md:text-8xl lg:text-[110px] leading-[0.85] tracking-[-0.02em] text-[#1D5536] mb-10"
              >
                Longevity<br/>
                <span className="italic font-light text-[#C9A96E] ml-12 md:ml-24">Medicine</span>
              </motion.h1>

              <motion.div variants={fadeIn} className="ml-12 md:ml-24 max-w-lg">
                <p className="font-['Inter'] text-lg text-gray-600 font-light leading-relaxed mb-12">
                  Doctor-led clinical protocols designed to master your energy, elevate performance, and secure long-term health.
                </p>

                <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
                  <button className="group w-full sm:w-auto relative px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] overflow-hidden">
                    <span className="relative z-10 flex items-center justify-center gap-3">
                      Start Assessment <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-[#163f28] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>
                  </button>
                  <button className="px-2 py-4 text-[#1D5536] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] border-b border-[#1D5536] hover:text-[#C9A96E] hover:border-[#C9A96E] transition-colors">
                    Consultation — £50
                  </button>
                </div>
              </motion.div>
            </motion.div>

            {/* Image Column */}
            <motion.div 
              className="lg:col-span-5 relative mt-12 lg:mt-0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto overflow-hidden shadow-2xl">
                <img 
                  src="/__mockup/images/editorial-hero.png" 
                  alt="Luxury Medical Consultation Space" 
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-[#1D5536]/10 mix-blend-multiply"></div>
              </div>
              
              {/* Floating Element */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-6 -left-4 md:-left-12 bg-white p-6 md:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.08)] max-w-[280px] border border-gray-100"
              >
                <div className="flex gap-1 mb-3 text-[#C9A96E]">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="font-['Cormorant_Garamond'] italic text-xl text-[#1A1A1A] mb-4 leading-snug">"The level of detail is unmatched."</p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-[1px] bg-[#1D5536]"></div>
                  <p className="font-['Montserrat'] text-[9px] uppercase tracking-widest text-gray-500">CEO, London</p>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* FEATURED IN */}
      <section className="py-12 border-y border-[#1D5536]/10 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
            <div className="md:w-1/5 whitespace-nowrap">
              <h3 className="font-['Montserrat'] text-[9px] uppercase tracking-[0.3em] text-gray-400">
                As Featured In
              </h3>
            </div>
            <div className="md:w-4/5 flex flex-wrap justify-between items-center gap-6 md:gap-8 w-full">
              {featuredIn.map((pub, i) => (
                <span key={i} className="font-['Cormorant_Garamond'] text-xl md:text-2xl tracking-wide text-gray-400 hover:text-[#1D5536] transition-colors cursor-default">
                  {pub}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section id="approach" className="py-32 md:py-48 px-6 md:px-12 bg-[#1D5536] text-[#F9F8F6]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <motion.h2 variants={fadeIn} className="font-['Cormorant_Garamond'] text-5xl md:text-7xl mb-12 leading-[1.05]">
                Medicine, <br/>
                <span className="italic text-[#C9A96E] font-light">elevated.</span>
              </motion.h2>
              
              <div className="space-y-8 font-['Inter'] text-lg font-light text-[#F9F8F6]/80 max-w-lg">
                <motion.p variants={fadeIn}>
                  Success has a biological cost. The habits that drive high performance often accelerate ageing by undermining metabolic health and cardiovascular resilience.
                </motion.p>
                <motion.p variants={fadeIn}>
                  We do not guess. We measure, analyze, and optimize. Your plan runs quietly in the background, enhancing your life without adding friction.
                </motion.p>
              </div>

              <motion.div variants={fadeIn} className="mt-16 pt-16 border-t border-[#F9F8F6]/20 flex gap-16">
                <div>
                  <div className="font-['Cormorant_Garamond'] text-4xl mb-2 text-[#F9F8F6]">15<span className="text-[#C9A96E]">+</span></div>
                  <div className="font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/60">Years Experience</div>
                </div>
                <div>
                  <div className="font-['Cormorant_Garamond'] text-4xl mb-2 text-[#F9F8F6]">1:1</div>
                  <div className="font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/60">Personal Care</div>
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
                  src="/__mockup/images/editorial-abstract.png" 
                  alt="Abstract Longevity Concept" 
                  className="w-full h-full object-cover grayscale opacity-90 mix-blend-luminosity hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                />
                <div className="absolute inset-0 border border-[#F9F8F6]/10 m-6"></div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-[#F9F8F6] px-6 md:px-12 border-b border-[#1D5536]/10">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Process</span>
            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#1D5536]">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-[1px] bg-[#1D5536]/20"></div>
            
            {[
              { num: "01", title: "Book & Assess", desc: "Initial consultation and comprehensive diagnostic assessment including continuous glucose monitoring and blood panels." },
              { num: "02", title: "Get Your Plan", desc: "A highly personalized Five Pillars longevity protocol tailored to your unique biochemistry and lifestyle." },
              { num: "03", title: "See Results", desc: "Ongoing doctor-led support, regular biomarker tracking, and protocol adjustments to ensure continuous optimization." }
            ].map((step, i) => (
              <div key={i} className="relative text-center group">
                <div className="w-16 h-16 bg-[#F9F8F6] border border-[#1D5536] text-[#1D5536] rounded-full flex items-center justify-center mx-auto mb-8 font-['Cormorant_Garamond'] text-2xl relative z-10 group-hover:bg-[#1D5536] group-hover:text-[#F9F8F6] transition-colors duration-500">
                  {step.num}
                </div>
                <h3 className="font-['Cormorant_Garamond'] text-2xl text-[#1A1A1A] mb-4">{step.title}</h3>
                <p className="font-['Inter'] font-light text-gray-600 leading-relaxed text-sm px-4">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE PILLARS (Grid Breaking Layout) */}
      <section id="pillars" className="py-32 md:py-48 px-6 md:px-12 bg-white">
        <div className="container mx-auto">
          
          <div className="mb-24 text-center">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Framework</span>
            <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#1D5536]">Five Pillars of Longevity</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-x-12 max-w-6xl mx-auto">
            
            {/* Pillar 1 */}
            <div className="md:col-span-5 md:col-start-2 relative">
              <div className="text-[140px] font-['Cormorant_Garamond'] text-[#F9F8F6] absolute -top-20 -left-12 -z-10 leading-none select-none">I</div>
              <Activity className="text-[#C9A96E] w-6 h-6 mb-8" strokeWidth={1.5} />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1A1A1A] mb-4">Metabolic Health</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">
                Stable glucose, better body composition, and reduced disease risk through continuous monitoring and personalised nutrition.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="md:col-span-5 md:col-start-8 mt-12 md:mt-32 relative">
              <div className="text-[140px] font-['Cormorant_Garamond'] text-[#F9F8F6] absolute -top-20 -left-12 -z-10 leading-none select-none">II</div>
              <Heart className="text-[#C9A96E] w-6 h-6 mb-8" strokeWidth={1.5} />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1A1A1A] mb-4">Cardiovascular</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">
                Lower your biological heart age with VO₂ max testing, advanced lipid analysis, and targeted cardiovascular protocols.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="md:col-span-5 md:col-start-3 relative">
              <div className="text-[140px] font-['Cormorant_Garamond'] text-[#F9F8F6] absolute -top-20 -left-12 -z-10 leading-none select-none">III</div>
              <Brain className="text-[#C9A96E] w-6 h-6 mb-8" strokeWidth={1.5} />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1A1A1A] mb-4">Brain & Cognition</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">
                Optimise focus, stress resilience, and cognitive performance using neuroscience-based approaches.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="md:col-span-5 md:col-start-7 mt-12 md:mt-32 relative">
              <div className="text-[140px] font-['Cormorant_Garamond'] text-[#F9F8F6] absolute -top-20 -left-12 -z-10 leading-none select-none">IV</div>
              <Moon className="text-[#C9A96E] w-6 h-6 mb-8" strokeWidth={1.5} />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1A1A1A] mb-4">Sleep & Recovery</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">
                Restructure your rest to boost growth hormone release, improve recovery, and sharpen daytime performance.
              </p>
            </div>

            {/* Pillar 5 */}
            <div className="md:col-span-6 md:col-start-4 text-center mt-24 relative pt-24">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-[#1D5536]/20"></div>
              <div className="text-[140px] font-['Cormorant_Garamond'] text-[#F9F8F6] absolute top-8 left-1/2 -translate-x-1/2 -z-10 leading-none select-none">V</div>
              <Dumbbell className="text-[#C9A96E] w-6 h-6 mb-8 mx-auto" strokeWidth={1.5} />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1A1A1A] mb-4">Strength & Movement</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed max-w-md mx-auto">
                Muscle is your longevity currency. Custom strength programmes to prevent age-related decline and maintain functional power.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PROGRAMME INCLUSIONS */}
      <section id="programme" className="py-24 md:py-32 bg-[#F9F8F6] px-6 md:px-12">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The details</span>
              <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#1D5536] mb-8">
                What's Included
              </h2>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed mb-8">
                A highly structured 3-month medical protocol designed to overhaul your health trajectory.
              </p>
              <button className="flex items-center gap-3 text-[#1D5536] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] border-b border-[#1D5536] pb-1 hover:text-[#C9A96E] hover:border-[#C9A96E] transition-colors">
                View Pricing <ArrowRight size={14} />
              </button>
            </div>
            
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
                {includedItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white shadow-sm border border-gray-100">
                    <Check className="text-[#C9A96E] w-5 h-5 shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="font-['Inter'] font-light text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOCTOR PROFILE */}
      <section id="doctor" className="py-32 bg-white px-6 md:px-12 border-y border-[#1D5536]/10">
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
                  src="/__mockup/images/editorial-doctor.png" 
                  alt="Dr. Gaurav Gupta" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>

            <div className="lg:w-7/12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-[#1D5536]">
                  The Practitioner
                </span>
              </div>
              
              <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#1A1A1A] mb-8">
                Dr. Gaurav Gupta
              </h2>
              
              <div className="font-['Inter'] text-lg font-light text-gray-600 space-y-6 max-w-xl">
                <p>
                  With over 15 years of clinical experience spanning A&E, intensive care, and corporate medicine, Dr. Gupta identified a critical flaw in traditional healthcare: it waits for illness to strike.
                </p>
                <p>
                  Thrive Doctor was established as an antidote to reactionary medicine. We provide high-net-worth individuals with the strategic medical oversight required to extend their healthspan alongside their lifespan.
                </p>
                <div className="pt-10 border-t border-gray-100 mt-10">
                  <p className="font-['Cormorant_Garamond'] italic text-2xl text-[#1D5536] mb-4">
                    "Health is not merely the absence of disease—it is the presence of vitality."
                  </p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest font-['Montserrat']">
                    MBBS, BMedSci Hons, MRCGP
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORPORATE WELLNESS CALLOUT */}
      <section className="py-24 bg-[#1D5536] px-6 md:px-12 text-[#F9F8F6]">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-4">Enterprise</span>
              <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl mb-6">Corporate Wellness</h2>
              <p className="font-['Inter'] font-light text-[#F9F8F6]/80 mb-8 leading-relaxed">
                Elevate your executive team's performance with our bespoke corporate health strategies. We design programmes that reduce burnout and optimise cognitive function at the highest levels of leadership.
              </p>
              <button className="px-8 py-4 bg-transparent border border-[#F9F8F6] text-[#F9F8F6] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] hover:bg-[#F9F8F6] hover:text-[#1D5536] transition-colors duration-500">
                Enquire Now
              </button>
            </div>
            
            <div className="bg-[#163f28] p-10 md:p-14 relative">
              <Quote className="absolute top-8 left-8 w-12 h-12 text-[#1D5536] opacity-50" />
              <div className="relative z-10">
                <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl italic leading-relaxed mb-8 text-[#F9F8F6]">
                  "Dr. Gupta's approach transformed our leadership team's energy and resilience during a critical merger."
                </p>
                <div className="font-['Montserrat'] text-xs tracking-widest uppercase text-[#C9A96E]">
                  Tom Forrest, CEO
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="journal" className="py-32 bg-[#F9F8F6] px-6 md:px-12">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-4">Patient Outcomes</span>
            <h2 className="font-['Cormorant_Garamond'] text-5xl text-[#1A1A1A]">Clinical Success Stories</h2>
          </div>

          {/* Featured Testimonial */}
          <div className="max-w-4xl mx-auto text-center mb-24">
            <p className="font-['Cormorant_Garamond'] text-3xl md:text-4xl lg:text-5xl text-[#1D5536] leading-tight italic mb-8">
              "I stopped one medication I thought I'd be on for life... and I'm sharper than I've been in years."
            </p>
            <div className="font-['Montserrat'] text-xs uppercase tracking-[0.2em] text-gray-500">
              Aseem, 68 — Retired Professional
            </div>
          </div>

          {/* Testimonial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-8 border border-[#1D5536]/10 shadow-sm flex flex-col">
                <div className="flex text-[#C9A96E] mb-6 gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="font-['Inter'] font-light text-gray-600 mb-8 flex-grow leading-relaxed">
                  "{t.quote}"
                </p>
                <div className="pt-6 border-t border-gray-100">
                  <div className="font-['Montserrat'] text-xs font-medium uppercase tracking-widest text-[#1A1A1A] mb-1">{t.name}</div>
                  <div className="font-['Montserrat'] text-[10px] uppercase tracking-widest text-gray-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex justify-center items-center gap-4">
             <div className="flex text-[#C9A96E] gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
             </div>
             <span className="font-['Inter'] text-sm text-gray-500 font-light">
               <strong className="text-[#1A1A1A]">5.0</strong> from 9 Google reviews
             </span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 bg-white px-6 md:px-12 border-t border-[#1D5536]/10">
        <div className="container mx-auto max-w-3xl">
          <div className="mb-20 text-center">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Inquiries</span>
            <h2 className="font-['Cormorant_Garamond'] text-5xl text-[#1D5536]">Frequently Asked Questions</h2>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-200 py-2">
                <AccordionTrigger className="hover:no-underline font-['Cormorant_Garamond'] text-xl md:text-2xl text-[#1A1A1A] text-left [&[data-state=open]]:text-[#1D5536]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-['Inter'] text-base font-light text-gray-600 leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-24 bg-[#F9F8F6] px-6 md:px-12 border-t border-gray-200">
        <div className="container mx-auto max-w-xl text-center">
          <Mail className="w-8 h-8 text-[#C9A96E] mx-auto mb-6" strokeWidth={1.5} />
          <h2 className="font-['Cormorant_Garamond'] text-4xl text-[#1D5536] mb-4">The Longevity Briefing</h2>
          <p className="font-['Inter'] font-light text-gray-600 mb-8">
            Curated medical insights and performance strategies, delivered directly to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-6 py-4 bg-white border border-gray-200 font-['Inter'] font-light focus:outline-none focus:border-[#1D5536] transition-colors"
            />
            <button type="button" className="px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="py-32 bg-[#1D5536] text-[#F9F8F6] px-6 md:px-12 text-center">
        <div className="container mx-auto max-w-2xl">
          <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Take Action</span>
          <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl mb-12">
            Begin Your Assessment
          </h2>
          <p className="font-['Inter'] font-light text-[#F9F8F6]/80 mb-12">
            Schedule your initial 30-minute consultation. Discover exactly where your health stands and how far it can go.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-10 py-5 bg-[#F9F8F6] text-[#1D5536] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] hover:bg-[#C9A96E] hover:text-white transition-colors duration-500">
              Book Consultation — £50
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 bg-[#163f28] px-6 md:px-12 text-[#F9F8F6]">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[#C9A96E]">✦</span>
              <span className="font-['Cormorant_Garamond'] text-2xl uppercase tracking-widest text-[#F9F8F6]">
                Thrive Doctor
              </span>
            </div>
            <p className="font-['Inter'] font-light text-sm text-[#F9F8F6]/60">Harley Street, London</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/60">
            <a href="#" className="hover:text-[#C9A96E] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#C9A96E] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#C9A96E] transition-colors">Contact</a>
            <a href="#" className="hover:text-[#C9A96E] transition-colors">Login</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
