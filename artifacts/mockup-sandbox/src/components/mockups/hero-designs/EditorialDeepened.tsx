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
  Check,
  Star
} from "lucide-react";

export default function EditorialDeepened() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const testimonials = [
    { name: "Aseem, 68", role: "Retired Professional", quote: "I stopped one medication I thought I'd be on for life... and I'm sharper than I've been in years." },
    { name: "Sandeep, 42", role: "Product Lead, Tech", quote: "It was interesting being able to see my data in real time… it was very cool learning how to hack my metabolism." },
    { name: "Natasha, 23", role: "Resident Doctor", quote: "I was burning out… but now I'm stronger, feel calmer, and just feel like myself again." },
    { name: "James, 35", role: "Gym Owner", quote: "I train daily so was shocked to find out I was pre-diabetic. I learnt exactly how to reverse it." },
    { name: "Vinay, 34", role: "Finance Professional", quote: "With my busy life I thought my declining health was inevitable. I'm now empowered with a trusted routine." },
    { name: "Matthew, 58", role: "Entrepreneur", quote: "I stopped 6 out of 9 of my tablets and reversed my diabetes in 3 months. I feel 20 years younger." }
  ];

  const faqs = [
    { q: "Who is this programme designed for?", a: "It is designed for high-performing individuals, executives, and anyone proactive about their health who wants to optimize their healthspan, performance, and long-term vitality." },
    { q: "What does a longevity doctor do?", a: "A longevity doctor focuses on proactive, preventative medicine rather than reactive sick-care. We use advanced diagnostics to identify potential health risks years before they manifest as disease, and create actionable, personalized protocols." },
    { q: "What does a programme include?", a: "Our programmes typically include comprehensive blood work, metabolic testing, continuous glucose monitoring, VO2 max assessment, genetic screening, and personalized nutrition, sleep, and exercise protocols, all overseen by your dedicated doctor." },
    { q: "What results can I expect?", a: "Clients typically see improvements in energy levels, cognitive focus, sleep quality, metabolic markers, and body composition within the first 3 months, alongside a reduction in biological age markers." },
    { q: "Is this safe if I have existing health conditions?", a: "Absolutely. We conduct a thorough medical history review and work alongside your existing specialists to ensure all protocols are safe and complementary to your current treatments." },
    { q: "Can you work with my GP or other doctors?", a: "Yes, we encourage collaboration. With your permission, we can share relevant findings and protocols with your GP to ensure holistic, integrated care." },
    { q: "What is the time commitment?", a: "The initial assessment phase requires about 3-4 hours over a few weeks for testing and consultations. Once your plan is established, it integrates seamlessly into your life with minimal added friction." },
    { q: "Why is the programme three months?", a: "Three months is the minimum time required to safely implement significant lifestyle changes and observe measurable physiological adaptations in key biomarkers." },
    { q: "What happens after the three-month programme?", a: "Many clients transition to our annual maintenance and optimization programme, which involves quarterly check-ins, continuous monitoring, and protocol adjustments as your body adapts." },
    { q: "How is this different from wellness coaching?", a: "This is doctor-led, evidence-based clinical medicine. While wellness coaching relies on general principles, we use clinical-grade diagnostics, prescription therapeutics (when appropriate), and precise medical oversight." }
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

  const pressMentions = [
    "The Lancet", "Tatler", "Evening Standard", "City A.M.", "Health & Fitness"
  ];

  return (
    <div className="min-h-screen bg-[#1D5536] text-[#F9F8F6] font-['Inter'] overflow-x-hidden selection:bg-[#C9A96E] selection:text-[#1D5536]">
      {/* NAVIGATION */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-700 border-b border-[#F9F8F6]/10 ${
          isScrolled ? "bg-[#1D5536]/95 backdrop-blur-md py-4 shadow-xl" : "bg-transparent py-8"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-[#C9A96E] text-xl">✦</span>
            <span className="font-['Cormorant_Garamond'] text-2xl tracking-widest uppercase text-[#F9F8F6]">
              Thrive Doctor
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12 font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] font-medium">
            <a href="#approach" className="text-[#F9F8F6]/80 hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Approach</a>
            <a href="#pillars" className="text-[#F9F8F6]/80 hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">The Pillars</a>
            <a href="#doctor" className="text-[#F9F8F6]/80 hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Dr. Gupta</a>
            <a href="#journal" className="text-[#F9F8F6]/80 hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Journal</a>
            <button className="px-6 py-3 border border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#1D5536] transition-all duration-500 tracking-widest">
              Consultation
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-[#F9F8F6]"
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
            className="fixed inset-0 bg-[#1D5536] z-40 pt-32 px-6 flex flex-col gap-8 font-['Cormorant_Garamond'] text-4xl"
          >
            <a href="#approach" className="text-[#F9F8F6]" onClick={() => setMobileMenuOpen(false)}>Approach</a>
            <a href="#pillars" className="text-[#F9F8F6]" onClick={() => setMobileMenuOpen(false)}>The Pillars</a>
            <a href="#doctor" className="text-[#F9F8F6]" onClick={() => setMobileMenuOpen(false)}>Dr. Gupta</a>
            <a href="#journal" className="text-[#F9F8F6]" onClick={() => setMobileMenuOpen(false)}>Journal</a>
            <button className="mt-8 px-8 py-4 bg-[#C9A96E] text-[#1D5536] font-['Montserrat'] text-xs uppercase tracking-widest w-full">
              Book Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION (Dark Mode) */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 overflow-hidden">
        {/* Abstract dark texture background */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <img src="/__mockup/images/editorial-abstract.png" alt="texture" className="w-full h-full object-cover mix-blend-overlay" />
        </div>

        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Typography Column */}
            <motion.div 
              className="lg:col-span-7 relative z-10"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={fadeIn} className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E]">
                  Harley Street, London
                </span>
              </motion.div>
              
              <motion.h1 
                variants={fadeIn}
                className="font-['Cormorant_Garamond'] text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-[-0.02em] text-[#F9F8F6] mb-8"
              >
                Longevity<br/>
                <span className="italic font-light text-[#C9A96E] ml-12 md:ml-24">Medicine</span>
              </motion.h1>

              <motion.div variants={fadeIn} className="ml-12 md:ml-24 max-w-md">
                <p className="font-['Inter'] text-lg text-[#F9F8F6]/80 font-light leading-relaxed mb-10 border-l border-[#C9A96E] pl-6">
                  Doctor-led clinical protocols designed to master your energy, elevate performance, and secure long-term health.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <button className="group relative px-8 py-4 bg-[#C9A96E] text-[#1D5536] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] overflow-hidden">
                    <span className="relative z-10 flex items-center gap-3 font-semibold">
                      Start Assessment <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-[#b5955a] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>
                  </button>
                  <button className="px-8 py-4 text-[#F9F8F6] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] border-b border-[#F9F8F6]/30 hover:text-[#C9A96E] hover:border-[#C9A96E] transition-colors">
                    Consultation — £50
                  </button>
                </div>

                <div className="mt-12 flex items-center gap-4">
                  <div className="flex text-[#C9A96E]">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <span className="font-['Montserrat'] text-[9px] uppercase tracking-widest text-[#F9F8F6]/60">5.0 from 9 Google reviews</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Image Column */}
            <motion.div 
              className="lg:col-span-5 relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[3/4] md:aspect-[4/5] w-full max-w-md mx-auto overflow-hidden ring-1 ring-[#C9A96E]/30 p-2">
                <img 
                  src="/__mockup/images/editorial-hero.png" 
                  alt="Luxury Medical Consultation Space" 
                  className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
                />
              </div>
              
              {/* Floating Element */}
              <div className="absolute -bottom-10 -left-10 md:left-0 bg-[#F9F8F6] text-[#1D5536] p-8 shadow-2xl max-w-[280px] border-l-4 border-[#C9A96E]">
                <p className="font-['Cormorant_Garamond'] italic text-2xl mb-2">"The gold standard"</p>
                <p className="font-['Montserrat'] text-[9px] uppercase tracking-widest text-gray-500">Evening Standard</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* PRESS MENTIONS (Refined Strip) */}
      <section className="py-12 border-y border-[#F9F8F6]/10 bg-[#1D5536]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-1/4">
              <h3 className="font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-[#C9A96E] leading-relaxed">
                As Featured In
              </h3>
            </div>
            <div className="md:w-3/4 flex flex-wrap justify-between items-center gap-8 md:gap-12 opacity-60">
              {pressMentions.map((company, i) => (
                <span key={i} className="font-['Cormorant_Garamond'] text-2xl tracking-wide text-[#F9F8F6] hover:text-[#C9A96E] transition-colors cursor-default">{company}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH SECTION (Cream Background for contrast) */}
      <section id="approach" className="py-32 md:py-48 px-6 md:px-12 bg-[#F9F8F6] text-[#1A1A1A]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger}
            >
              <motion.h2 variants={fadeIn} className="font-['Cormorant_Garamond'] text-5xl md:text-7xl mb-12 leading-[1.1] text-[#1D5536]">
                Medicine, <br/>
                <span className="italic text-[#C9A96E] font-light">elevated.</span>
              </motion.h2>
              
              <div className="space-y-8 font-['Inter'] text-lg font-light text-gray-600 max-w-lg relative">
                <div className="absolute -left-8 top-0 bottom-0 w-[1px] bg-[#C9A96E]/30 hidden md:block"></div>
                <motion.p variants={fadeIn}>
                  Success has a biological cost. The habits that drive high performance often accelerate ageing by undermining metabolic health and cardiovascular resilience.
                </motion.p>
                <motion.p variants={fadeIn}>
                  We do not guess. We measure, analyze, and optimize. Your plan runs quietly in the background, enhancing your life without adding friction.
                </motion.p>
              </div>

              <motion.div variants={fadeIn} className="mt-16 pt-16 border-t border-[#1D5536]/10 flex gap-16">
                <div>
                  <div className="font-['Cormorant_Garamond'] text-4xl mb-2 text-[#1D5536]">15<span className="text-[#C9A96E]">+</span></div>
                  <div className="font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-gray-400">Years Experience</div>
                </div>
                <div>
                  <div className="font-['Cormorant_Garamond'] text-4xl mb-2 text-[#1D5536]">1:1</div>
                  <div className="font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-gray-400">Personal Care</div>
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
              <div className="aspect-square max-w-md mx-auto relative overflow-hidden ring-1 ring-[#1D5536]/10 p-4">
                <img 
                  src="/__mockup/images/editorial-abstract.png" 
                  alt="Abstract Longevity Concept" 
                  className="w-full h-full object-cover mix-blend-multiply"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS (Cinematic 3-panel) */}
      <section className="py-32 bg-[#1A1A1A] text-[#F9F8F6] px-6 md:px-12 relative border-t border-[#C9A96E]/20">
        <div className="container mx-auto">
          <div className="text-center mb-24">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Process</span>
            <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
            {[
              { step: "01", title: "Book & Assess", desc: "Begin with a comprehensive baseline assessment. We evaluate metabolic markers, VO2 max, and physiological age." },
              { step: "02", title: "Get Your Plan", desc: "Receive your tailored Five Pillars protocol, engineered precisely for your biology and lifestyle demands." },
              { step: "03", title: "See Results", desc: "Execute with continuous monitoring. We adjust in real-time to guarantee measurable improvements in 90 days." }
            ].map((item, i) => (
              <div key={i} className="group relative p-8 md:p-12 border border-[#F9F8F6]/10 hover:border-[#C9A96E] transition-colors duration-500 bg-[#1D5536]/20">
                <div className="text-[80px] font-['Cormorant_Garamond'] text-[#F9F8F6]/5 absolute -top-10 -left-4 -z-10 group-hover:text-[#C9A96E]/10 transition-colors">{item.step}</div>
                <div className="font-['Montserrat'] text-[10px] text-[#C9A96E] mb-4">STEP {item.step}</div>
                <h3 className="font-['Cormorant_Garamond'] text-3xl mb-4 text-[#F9F8F6]">{item.title}</h3>
                <p className="font-['Inter'] font-light text-[#F9F8F6]/60 leading-relaxed text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE PILLARS (Grid Breaking Layout - Dark Green Theme) */}
      <section id="pillars" className="py-32 md:py-48 px-6 md:px-12 bg-[#1D5536] text-[#F9F8F6]">
        <div className="container mx-auto">
          
          <div className="mb-24 text-center">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Framework</span>
            <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#F9F8F6]">Five Pillars of Longevity</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-x-12">
            
            {/* Pillar 1 */}
            <div className="md:col-span-5 md:col-start-2 relative">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-[#F9F8F6]/5 absolute -top-16 -left-12 -z-10 leading-none select-none">I</div>
              <Activity className="text-[#C9A96E] w-6 h-6 mb-6" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#C9A96E] mb-4">Metabolic Health</h3>
              <p className="font-['Inter'] font-light text-[#F9F8F6]/80 leading-relaxed">
                Stable glucose, better body composition, and reduced disease risk through continuous monitoring and personalised nutrition.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="md:col-span-5 md:col-start-8 mt-12 md:mt-32 relative">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-[#F9F8F6]/5 absolute -top-16 -left-12 -z-10 leading-none select-none">II</div>
              <Heart className="text-[#C9A96E] w-6 h-6 mb-6" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#C9A96E] mb-4">Cardiovascular</h3>
              <p className="font-['Inter'] font-light text-[#F9F8F6]/80 leading-relaxed">
                Lower your biological heart age with VO₂ max testing, advanced lipid analysis, and targeted cardiovascular protocols.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="md:col-span-5 md:col-start-3 relative">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-[#F9F8F6]/5 absolute -top-16 -left-12 -z-10 leading-none select-none">III</div>
              <Brain className="text-[#C9A96E] w-6 h-6 mb-6" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#C9A96E] mb-4">Brain & Cognition</h3>
              <p className="font-['Inter'] font-light text-[#F9F8F6]/80 leading-relaxed">
                Optimise focus, stress resilience, and cognitive performance using neuroscience-based approaches.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="md:col-span-5 md:col-start-7 mt-12 md:mt-32 relative">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-[#F9F8F6]/5 absolute -top-16 -left-12 -z-10 leading-none select-none">IV</div>
              <Moon className="text-[#C9A96E] w-6 h-6 mb-6" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#C9A96E] mb-4">Sleep & Recovery</h3>
              <p className="font-['Inter'] font-light text-[#F9F8F6]/80 leading-relaxed">
                Restructure your rest to boost growth hormone release, improve recovery, and sharpen daytime performance.
              </p>
            </div>

            {/* Pillar 5 */}
            <div className="md:col-span-6 md:col-start-4 text-center mt-24 relative pt-24 border-t border-[#F9F8F6]/10">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-[#F9F8F6]/5 absolute top-8 left-1/2 -translate-x-1/2 -z-10 leading-none select-none">V</div>
              <Dumbbell className="text-[#C9A96E] w-6 h-6 mb-6 mx-auto" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#C9A96E] mb-4">Strength & Movement</h3>
              <p className="font-['Inter'] font-light text-[#F9F8F6]/80 leading-relaxed max-w-md mx-auto">
                Muscle is your longevity currency. Custom strength programmes to prevent age-related decline and maintain functional power.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED (Cream Section) */}
      <section className="py-32 bg-[#F9F8F6] text-[#1A1A1A] px-6 md:px-12">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Programme</span>
              <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#1D5536] mb-8">What's Included</h2>
              <p className="font-['Inter'] font-light text-gray-600 mb-8">
                A highly comprehensive, data-driven approach to your health. We leave nothing to chance.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {includedItems.map((item, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full border border-[#C9A96E] flex items-center justify-center group-hover:bg-[#C9A96E] transition-colors">
                    <Check size={10} className="text-[#C9A96E] group-hover:text-white" />
                  </div>
                  <span className="font-['Inter'] text-sm text-gray-700 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DOCTOR PROFILE (Dark Mode) */}
      <section id="doctor" className="py-32 bg-[#1A1A1A] text-[#F9F8F6] px-6 md:px-12 border-t border-[#F9F8F6]/10">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">
            
            <motion.div 
              className="md:w-5/12"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="aspect-[3/4] overflow-hidden ring-1 ring-[#C9A96E]/20 p-2">
                <img 
                  src="/__mockup/images/editorial-doctor.png" 
                  alt="Dr. Gaurav Gupta" 
                  className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </motion.div>

            <div className="md:w-7/12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-[#C9A96E]">
                  The Practitioner
                </span>
              </div>
              
              <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#F9F8F6] mb-8">
                Dr. Gaurav Gupta
              </h2>
              
              <div className="font-['Inter'] text-lg font-light text-[#F9F8F6]/80 space-y-6 max-w-xl">
                <p>
                  With over 15 years of clinical experience spanning A&E, intensive care, and corporate medicine, Dr. Gupta identified a critical flaw in traditional healthcare: it waits for illness to strike.
                </p>
                <p>
                  Thrive Doctor was established as an antidote to reactionary medicine. We provide high-net-worth individuals with the strategic medical oversight required to extend their healthspan alongside their lifespan.
                </p>
                <p className="text-sm text-[#C9A96E] uppercase tracking-widest mt-8 font-['Montserrat'] pt-8 border-t border-[#F9F8F6]/10">
                  MBBS, BMedSci Hons, MRCGP
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORPORATE WELLNESS (Dark Green Full Width) */}
      <section className="py-32 bg-[#1D5536] text-[#F9F8F6] px-6 md:px-12 border-y border-[#C9A96E]/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <img src="/__mockup/images/editorial-abstract.png" alt="texture" className="w-full h-full object-cover" />
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Bespoke Enterprise</span>
            <h2 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#F9F8F6] mb-12">Corporate Wellness</h2>
            
            <div className="bg-[#1A1A1A]/40 p-8 md:p-12 border border-[#C9A96E]/20 relative">
              <Quote className="absolute top-4 left-4 text-[#C9A96E]/20 w-12 h-12" />
              <p className="font-['Cormorant_Garamond'] text-2xl md:text-3xl italic leading-relaxed text-[#F9F8F6] relative z-10 mb-8">
                "We partnered with Thrive Doctor for our executive team. The return on investment in terms of sustained energy, sharper focus, and reduced sick leave has been extraordinary."
              </p>
              <div className="font-['Montserrat'] text-xs uppercase tracking-widest text-[#C9A96E]">
                Tom Forrest <span className="text-[#F9F8F6]/40 mx-2">|</span> CEO, London
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (6 Items - Editorial Spreads) */}
      <section id="journal" className="py-32 bg-[#F9F8F6] px-6 md:px-12">
        <div className="container mx-auto">
          <div className="text-center mb-24">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Journal</span>
            <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#1D5536]">Client Archives</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            {testimonials.map((t, i) => (
              <div key={i} className={`relative flex flex-col ${i % 2 === 0 ? 'md:translate-y-12' : ''}`}>
                <div className="w-12 h-1 bg-[#C9A96E] mb-8"></div>
                <p className="font-['Cormorant_Garamond'] text-3xl md:text-4xl text-[#1D5536] leading-snug italic mb-8">
                  "{t.quote}"
                </p>
                <div className="mt-auto pt-8 border-t border-gray-200">
                  <div className="font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] text-[#1A1A1A] font-medium">{t.name}</div>
                  <div className="font-['Inter'] text-sm text-gray-500 mt-1">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (Expandable Accordion) */}
      <section className="py-32 bg-[#1A1A1A] text-[#F9F8F6] px-6 md:px-12">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-24 text-center">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Inquiries</span>
            <h2 className="font-['Cormorant_Garamond'] text-5xl text-[#F9F8F6]">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-[#F9F8F6]/20">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center py-6 text-left group"
                >
                  <h4 className="font-['Cormorant_Garamond'] text-2xl text-[#F9F8F6] group-hover:text-[#C9A96E] transition-colors">{faq.q}</h4>
                  <ChevronDown className={`w-5 h-5 text-[#C9A96E] transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="font-['Inter'] font-light text-[#F9F8F6]/70 leading-relaxed pb-8 pl-4 border-l border-[#C9A96E]/50">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER SIGNUP */}
      <section className="py-24 bg-[#1D5536] px-6 md:px-12 border-t border-[#C9A96E]/20">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-['Cormorant_Garamond'] text-4xl mb-6 text-[#F9F8F6]">The Longevity Dispatch</h2>
          <p className="font-['Inter'] font-light text-[#F9F8F6]/80 mb-8 max-w-xl mx-auto">
            Join our private mailing list for clinical insights, longevity protocols, and exclusive practice updates.
          </p>
          <div className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-6 py-4 bg-transparent border border-[#F9F8F6]/30 text-[#F9F8F6] focus:outline-none focus:border-[#C9A96E] flex-grow placeholder:text-[#F9F8F6]/40 font-['Inter'] font-light"
            />
            <button className="px-8 py-4 bg-[#C9A96E] text-[#1D5536] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#F9F8F6] transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}
      <section className="py-32 bg-[#F9F8F6] text-[#1A1A1A] px-6 md:px-12 text-center">
        <div className="container mx-auto max-w-2xl">
          <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Take Action</span>
          <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl mb-12 text-[#1D5536]">
            Begin Your Assessment
          </h2>
          <p className="font-['Inter'] font-light text-gray-600 mb-12">
            Schedule your initial 30-minute consultation. Discover exactly where your health stands and how far it can go.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-10 py-5 bg-[#1D5536] text-[#F9F8F6] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] hover:bg-[#C9A96E] transition-colors duration-500">
              Book Consultation — £50
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-[#1A1A1A] px-6 md:px-12 text-[#F9F8F6]">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-[#C9A96E]">✦</span>
            <span className="font-['Cormorant_Garamond'] text-xl uppercase tracking-widest text-[#F9F8F6]">
              Thrive Doctor
            </span>
          </div>
          
          <div className="flex gap-8 font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/50">
            <a href="#" className="hover:text-[#C9A96E] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#C9A96E] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#C9A96E] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
