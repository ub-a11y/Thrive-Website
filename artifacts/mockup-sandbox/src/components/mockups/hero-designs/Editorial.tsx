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
  ChevronDown
} from "lucide-react";

export default function Editorial() {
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
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1A1A1A] font-['Inter'] overflow-x-hidden selection:bg-[#1D5536] selection:text-[#F9F8F6]">
      {/* NAVIGATION */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          isScrolled ? "bg-[#F9F8F6]/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"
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
          <div className="hidden md:flex items-center gap-12 font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] font-medium">
            <a href="#approach" className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Approach</a>
            <a href="#pillars" className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">The Pillars</a>
            <a href="#doctor" className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Dr. Gupta</a>
            <a href="#testimonials" className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300">Journal</a>
            <button className="px-6 py-3 border border-[#1D5536] text-[#1D5536] hover:bg-[#1D5536] hover:text-[#F9F8F6] transition-all duration-500 tracking-widest">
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
            <a href="#doctor" onClick={() => setMobileMenuOpen(false)}>Dr. Gupta</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Journal</a>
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
              className="lg:col-span-6 relative z-10"
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={fadeIn} className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#1D5536]">
                  Harley Street, London
                </span>
              </motion.div>
              
              <motion.h1 
                variants={fadeIn}
                className="font-['Cormorant_Garamond'] text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-[-0.02em] text-[#1D5536] mb-8"
              >
                Longevity<br/>
                <span className="italic font-light text-[#C9A96E] ml-12 md:ml-24">Medicine</span>
              </motion.h1>

              <motion.div variants={fadeIn} className="ml-12 md:ml-24 max-w-md">
                <p className="font-['Inter'] text-lg text-gray-600 font-light leading-relaxed mb-10">
                  Doctor-led clinical protocols designed to master your energy, elevate performance, and secure long-term health.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <button className="group relative px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] overflow-hidden">
                    <span className="relative z-10 flex items-center gap-3">
                      Start Assessment <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-[#163f28] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out"></div>
                  </button>
                  <button className="px-8 py-4 text-[#1D5536] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] border-b border-[#1D5536] hover:text-[#C9A96E] hover:border-[#C9A96E] transition-colors">
                    Consultation — £50
                  </button>
                </div>
              </motion.div>
            </motion.div>

            {/* Image Column */}
            <motion.div 
              className="lg:col-span-6 relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative aspect-[3/4] md:aspect-[4/5] w-full max-w-lg ml-auto overflow-hidden">
                <img 
                  src="/__mockup/images/editorial-hero.png" 
                  alt="Luxury Medical Consultation Space" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/10 mix-blend-multiply"></div>
              </div>
              
              {/* Floating Element */}
              <div className="absolute -bottom-10 -left-10 md:left-10 bg-white p-8 shadow-2xl max-w-xs border border-gray-100">
                <p className="font-['Cormorant_Garamond'] italic text-2xl text-[#1D5536] mb-2">"It's completely different when a doctor takes you through your charts."</p>
                <p className="font-['Montserrat'] text-[9px] uppercase tracking-widest text-gray-400">Jack, London 2012 Olympian</p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* TRUST SIGNALS (Editorial Style) */}
      <section className="py-20 border-y border-gray-200">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="md:w-1/4">
              <h3 className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-gray-400 leading-relaxed">
                Trusted by professionals<br/>from leading institutions
              </h3>
            </div>
            <div className="md:w-3/4 flex flex-wrap justify-between items-center gap-8 md:gap-12 opacity-60 grayscale">
              {["Goldman Sachs", "McKinsey & Co", "Google", "NHS", "BBC"].map((company, i) => (
                <span key={i} className="font-['Cormorant_Garamond'] text-2xl tracking-wide">{company}</span>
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
              <motion.h2 variants={fadeIn} className="font-['Cormorant_Garamond'] text-5xl md:text-7xl mb-12 leading-[1.1]">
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
                  <div className="font-['Cormorant_Garamond'] text-4xl mb-2">15<span className="text-[#C9A96E]">+</span></div>
                  <div className="font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/60">Years Experience</div>
                </div>
                <div>
                  <div className="font-['Cormorant_Garamond'] text-4xl mb-2">1:1</div>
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
              <div className="aspect-square max-w-md mx-auto relative overflow-hidden">
                <img 
                  src="/__mockup/images/editorial-abstract.png" 
                  alt="Abstract Longevity Concept" 
                  className="w-full h-full object-cover grayscale opacity-80 mix-blend-luminosity hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                />
              </div>
            </motion.div>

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

          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-x-12">
            
            {/* Pillar 1 */}
            <div className="md:col-span-5 md:col-start-2 relative">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-gray-50 absolute -top-16 -left-12 -z-10 leading-none select-none">I</div>
              <Activity className="text-[#C9A96E] w-6 h-6 mb-6" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1D5536] mb-4">Metabolic Health</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">
                Stable glucose, better body composition, and reduced disease risk through continuous monitoring and personalised nutrition.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="md:col-span-5 md:col-start-8 mt-12 md:mt-32 relative">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-gray-50 absolute -top-16 -left-12 -z-10 leading-none select-none">II</div>
              <Heart className="text-[#C9A96E] w-6 h-6 mb-6" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1D5536] mb-4">Cardiovascular</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">
                Lower your biological heart age with VO₂ max testing, advanced lipid analysis, and targeted cardiovascular protocols.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="md:col-span-5 md:col-start-3 relative">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-gray-50 absolute -top-16 -left-12 -z-10 leading-none select-none">III</div>
              <Brain className="text-[#C9A96E] w-6 h-6 mb-6" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1D5536] mb-4">Brain & Cognition</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">
                Optimise focus, stress resilience, and cognitive performance using neuroscience-based approaches.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="md:col-span-5 md:col-start-7 mt-12 md:mt-32 relative">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-gray-50 absolute -top-16 -left-12 -z-10 leading-none select-none">IV</div>
              <Moon className="text-[#C9A96E] w-6 h-6 mb-6" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1D5536] mb-4">Sleep & Recovery</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">
                Restructure your rest to boost growth hormone release, improve recovery, and sharpen daytime performance.
              </p>
            </div>

            {/* Pillar 5 */}
            <div className="md:col-span-6 md:col-start-4 text-center mt-24 relative pt-24 border-t border-gray-100">
              <div className="text-[120px] font-['Cormorant_Garamond'] text-gray-50 absolute top-8 left-1/2 -translate-x-1/2 -z-10 leading-none select-none">V</div>
              <Dumbbell className="text-[#C9A96E] w-6 h-6 mb-6 mx-auto" />
              <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#1D5536] mb-4">Strength & Movement</h3>
              <p className="font-['Inter'] font-light text-gray-600 leading-relaxed max-w-md mx-auto">
                Muscle is your longevity currency. Custom strength programmes to prevent age-related decline and maintain functional power.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* DOCTOR PROFILE */}
      <section id="doctor" className="py-32 bg-[#F9F8F6] px-6 md:px-12">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">
            
            <motion.div 
              className="md:w-5/12"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src="/__mockup/images/editorial-doctor.png" 
                  alt="Dr. Gaurav Gupta" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <div className="md:w-7/12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-[#1D5536]">
                  The Practitioner
                </span>
              </div>
              
              <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#1D5536] mb-8">
                Dr. Gaurav Gupta
              </h2>
              
              <div className="font-['Inter'] text-lg font-light text-gray-600 space-y-6 max-w-xl">
                <p>
                  With over 15 years of clinical experience spanning A&E, intensive care, and corporate medicine, Dr. Gupta identified a critical flaw in traditional healthcare: it waits for illness to strike.
                </p>
                <p>
                  Thrive Doctor was established as an antidote to reactionary medicine. We provide high-net-worth individuals with the strategic medical oversight required to extend their healthspan alongside their lifespan.
                </p>
                <p className="text-sm text-gray-400 uppercase tracking-widest mt-8 font-['Montserrat'] pt-8 border-t border-gray-200">
                  MBBS, BMedSci Hons, MRCGP
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIAL PULL QUOTE */}
      <section id="testimonials" className="py-32 md:py-48 bg-white px-6 md:px-12 text-center relative overflow-hidden">
        <Quote className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] text-gray-50 -z-10" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <p className="font-['Cormorant_Garamond'] text-4xl md:text-5xl lg:text-6xl text-[#1D5536] leading-tight italic mb-12">
            "The level of detail and personalization is unmatched. I feel a decade younger and infinitely more capable in my professional life."
          </p>
          <div className="font-['Montserrat'] text-xs uppercase tracking-[0.3em] text-[#C9A96E]">
            — CEO, London
          </div>
          
          <div className="mt-16 pt-8 flex justify-center items-center gap-4">
             <div className="flex text-[#C9A96E]">
                {[...Array(5)].map((_, i) => <span key={i}>★</span>)}
             </div>
             <span className="font-['Montserrat'] text-[10px] uppercase tracking-widest text-gray-400">5.0 Google Rating from 9 reviews</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 bg-[#F9F8F6] px-6 md:px-12 border-t border-gray-200">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-24 text-center">
            <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Inquiries</span>
            <h2 className="font-['Cormorant_Garamond'] text-5xl text-[#1D5536]">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-8">
            {[
              { q: "What is included in the initial £50 consultation?", a: "A 30-minute video consultation with Dr. Gupta to discuss your health history, goals, and determine if the longevity programme is right for you." },
              { q: "Do you offer corporate wellness programmes?", a: "Yes, we work with forward-thinking organisations to optimize the health and performance of their executive teams. Corporate packages are entirely bespoke." },
              { q: "How is this different from a regular check-up?", a: "Traditional medicine is reactive, stepping in once you are sick. Our longevity approach is proactive and highly personalized, utilizing continuous data and advanced diagnostics to optimize your baseline." }
            ].map((faq, i) => (
              <div key={i} className="border-b border-gray-200 pb-8">
                <h4 className="font-['Cormorant_Garamond'] text-2xl text-[#1D5536] mb-4">{faq.q}</h4>
                <p className="font-['Inter'] font-light text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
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
      <footer className="py-12 bg-[#F9F8F6] px-6 md:px-12 border-t border-gray-200">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-[#1D5536]">✦</span>
            <span className="font-['Cormorant_Garamond'] text-xl uppercase tracking-widest text-[#1A1A1A]">
              Thrive Doctor
            </span>
          </div>
          
          <div className="flex gap-8 font-['Montserrat'] text-[9px] uppercase tracking-[0.2em] text-gray-500">
            <a href="#" className="hover:text-[#1D5536] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#1D5536] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#1D5536] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
