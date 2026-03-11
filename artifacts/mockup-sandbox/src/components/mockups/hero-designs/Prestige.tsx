import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Menu, 
  X, 
  Star, 
  Shield, 
  Activity, 
  Clock, 
  Heart, 
  Brain, 
  Moon, 
  Dumbbell, 
  ChevronDown,
  Quote,
  Check
} from 'lucide-react';

export default function Prestige() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const pillars = [
    {
      icon: <Activity className="w-8 h-8 text-[#C9A96E]" strokeWidth={1.5} />,
      title: "Metabolic Health",
      desc: "Stable glucose, better body composition, and reduced disease risk through continuous monitoring.",
      align: "left",
      offset: "md:mt-0"
    },
    {
      icon: <Heart className="w-8 h-8 text-[#C9A96E]" strokeWidth={1.5} />,
      title: "Heart Health",
      desc: "Lower your biological heart age with advanced lipid analysis and cardiovascular protocols.",
      align: "right",
      offset: "md:mt-24"
    },
    {
      icon: <Brain className="w-8 h-8 text-[#C9A96E]" strokeWidth={1.5} />,
      title: "Brain & Mood",
      desc: "Optimise focus, stress resilience, and cognitive performance using neuroscience.",
      align: "left",
      offset: "md:-mt-12"
    },
    {
      icon: <Moon className="w-8 h-8 text-[#C9A96E]" strokeWidth={1.5} />,
      title: "Sleep & Recovery",
      desc: "Restructure your rest to boost recovery, and sharpen daytime performance.",
      align: "right",
      offset: "md:mt-12"
    },
    {
      icon: <Dumbbell className="w-8 h-8 text-[#C9A96E]" strokeWidth={1.5} />,
      title: "Strength & Movement",
      desc: "Custom strength programmes to maintain functional power and longevity.",
      align: "center",
      offset: "md:mt-0 lg:-mt-24 max-w-md mx-auto"
    }
  ];

  const faqs = [
    {
      q: "What does the £50 initial consultation include?",
      a: "A 30-minute video call with Dr. Gupta to discuss your health history, current challenges, and goals. We'll outline a high-level roadmap and determine if the full programme is right for you."
    },
    {
      q: "Do I need to do any tests before the first call?",
      a: "No prior testing is required. If we decide to proceed, we will arrange a comprehensive diagnostic kit including blood panels and continuous glucose monitoring."
    },
    {
      q: "How does this differ from my GP?",
      a: "Traditional medicine is reactive—treating disease once it occurs. We practice proactive, preventative medicine aimed at optimising your healthspan and performance before issues arise."
    },
    {
      q: "Is this only for athletes or executives?",
      a: "While many of our patients are high-performing professionals, the programme is designed for anyone committed to investing in their long-term health and vitality."
    }
  ];

  const testimonials = [
    {
      name: "James T.",
      role: "Tech Founder",
      quote: "The depth of insight Dr. Gupta provided in our first month completely changed how I approach my energy levels. A profound investment."
    },
    {
      name: "Sarah M.",
      role: "Managing Director",
      quote: "Finally, a medical professional who understands the demands of a high-stress career and designs protocols that actually fit into a busy life."
    },
    {
      name: "David L.",
      role: "CEO",
      quote: "The combination of hard diagnostic data and holistic, warm care is unparalleled. I feel 10 years younger."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6] font-['Inter'] text-[#2C3E35] selection:bg-[#C9A96E]/30 overflow-x-hidden">
      {/* Texture Overlay */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] mix-blend-multiply" 
           style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}>
      </div>

      {/* Navigation */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-[#F9F8F6]/80 backdrop-blur-md border-b border-[#1D5536]/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 text-[#1D5536]">
            <span className="text-xl text-[#C9A96E]">✦</span>
            <span className="font-['Cormorant_Garamond'] text-2xl font-medium tracking-wide">Thrive Doctor</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10 font-['Montserrat'] text-sm tracking-wide">
            <a href="#approach" className="hover:text-[#C9A96E] transition-colors">Our Approach</a>
            <a href="#doctor" className="hover:text-[#C9A96E] transition-colors">The Doctor</a>
            <a href="#reviews" className="hover:text-[#C9A96E] transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-[#C9A96E] transition-colors">FAQ</a>
            <button className="bg-[#1D5536] text-[#F9F8F6] px-6 py-3 rounded-full hover:bg-[#164129] transition-colors flex items-center gap-2">
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-[#1D5536]" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#F9F8F6] border-b border-[#1D5536]/10 overflow-hidden"
            >
              <div className="flex flex-col px-6 py-8 gap-6 font-['Montserrat'] text-lg">
                <a href="#approach" onClick={() => setIsMobileMenuOpen(false)}>Our Approach</a>
                <a href="#doctor" onClick={() => setIsMobileMenuOpen(false)}>The Doctor</a>
                <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
                <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
                <button className="bg-[#1D5536] text-[#F9F8F6] px-6 py-4 rounded-full mt-4 w-full">
                  Book Consultation (£50)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10 pt-24">
        {/* HERO SECTION */}
        <section className="relative min-h-[90vh] flex items-center py-20 overflow-hidden">
          {/* Decorative abstract shapes */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#EAE6DF] rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#E3E8E5] rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/4"></div>

          <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#1D5536]/5 text-[#1D5536] font-['Montserrat'] text-xs font-semibold tracking-widest uppercase mb-8 border border-[#1D5536]/10">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E] animate-pulse"></span>
                Accepting New Patients
              </div>
              
              <h1 className="font-['Cormorant_Garamond'] text-6xl md:text-7xl lg:text-8xl leading-[1.05] text-[#1D5536] mb-6">
                Doctor-led<br />
                <span className="italic text-[#8A9A86]">Longevity</span><br />
                Medicine.
              </h1>
              
              <p className="text-lg md:text-xl text-[#5A6B5D] mb-10 leading-relaxed max-w-lg font-light">
                Clear next steps for energy, performance and long-term health. Experience preventative care tailored to your unique biology.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5 font-['Montserrat'] text-sm font-medium">
                <button className="px-8 py-4 bg-[#1D5536] text-[#F9F8F6] rounded-full hover:bg-[#164129] hover:shadow-lg hover:shadow-[#1D5536]/20 transition-all duration-300 flex items-center justify-center gap-2 group">
                  Start Assessment
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 bg-transparent text-[#1D5536] border border-[#1D5536]/20 rounded-full hover:bg-[#1D5536]/5 transition-all duration-300">
                  Book Consultation — £50
                </button>
              </div>

              <div className="mt-16 flex items-center gap-8 text-[#5A6B5D] text-sm font-['Montserrat']">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#C9A96E]" />
                  <span>Doctor-Led</span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#C9A96E]" />
                  <span>Evidence-Based</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              {/* Image Frame with soft organic styling */}
              <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-[#1D5536]/10 border-8 border-white">
                <img 
                  src="/__mockup/images/organic-hero-wellness.png" 
                  alt="Warm luxury wellness retreat space" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D5536]/40 to-transparent mix-blend-multiply"></div>
              </div>
              
              {/* Floating review card */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl shadow-[#1D5536]/5 max-w-[280px]"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />)}
                </div>
                <p className="text-sm font-medium text-[#2C3E35] mb-2">"A profound investment in my future health."</p>
                <p className="text-xs text-[#8A9A86] font-['Montserrat'] uppercase tracking-wider">5.0 Google Rating</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* TRUST SIGNALS */}
        <section className="py-16 border-y border-[#1D5536]/10 bg-white/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <p className="text-center text-xs font-['Montserrat'] font-semibold tracking-widest uppercase text-[#8A9A86] mb-10">
              Trusted by professionals from
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
              {["Goldman Sachs", "McKinsey", "Google", "NHS", "BBC"].map((company, i) => (
                <span key={i} className="text-xl md:text-2xl font-['Cormorant_Garamond'] font-medium text-[#1D5536]">{company}</span>
              ))}
            </div>
            
            <div className="mt-16 pt-16 border-t border-[#1D5536]/10">
               <p className="text-center text-xs font-['Montserrat'] font-semibold tracking-widest uppercase text-[#8A9A86] mb-8">
                As Featured In
              </p>
              <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6 md:gap-x-16 opacity-50">
                {["The Lancet", "Tatler", "Evening Standard", "City A.M.", "Health & Fitness"].map((press, i) => (
                  <span key={i} className="text-sm md:text-base font-['Montserrat'] uppercase tracking-widest text-[#1D5536]">{press}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PILLARS - ORGANIC LAYOUT */}
        <section id="approach" className="py-32 relative overflow-hidden">
           <div className="absolute top-1/2 left-0 w-full h-[800px] bg-[url('/__mockup/images/abstract-organic-shapes.png')] bg-cover bg-center opacity-5 mix-blend-overlay pointer-events-none"></div>
           
           <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
             <div className="text-center max-w-3xl mx-auto mb-24">
                <h2 className="text-[#C9A96E] font-['Montserrat'] text-xs font-bold tracking-widest uppercase mb-4">Our Methodology</h2>
                <h3 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#1D5536] mb-6">The Five Pillars</h3>
                <p className="text-[#5A6B5D] text-lg font-light leading-relaxed">
                  A structured, evidence-based approach covering every aspect of your long-term health. Flowing together to create total wellness.
                </p>
             </div>

             <div className="relative max-w-5xl mx-auto">
               {/* Organic connecting line behind cards */}
               <svg className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full hidden lg:block text-[#C9A96E]/20" preserveAspectRatio="none" viewBox="0 0 1000 800" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M500 0 C 800 200, 200 400, 500 800" stroke="currentColor" strokeWidth="2" strokeDasharray="10 10"/>
               </svg>

               <div className="flex flex-col gap-12 lg:gap-0">
                 {pillars.map((pillar, idx) => (
                   <motion.div 
                     key={idx}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, margin: "-100px" }}
                     transition={{ duration: 0.7 }}
                     className={`w-full lg:w-[45%] ${pillar.offset} ${
                       pillar.align === 'left' ? 'lg:mr-auto' : 
                       pillar.align === 'right' ? 'lg:ml-auto' : 
                       'lg:mx-auto lg:text-center'
                     }`}
                   >
                     <div className={`bg-white p-10 rounded-[2rem] shadow-xl shadow-[#1D5536]/5 hover:shadow-2xl hover:shadow-[#1D5536]/10 transition-shadow duration-500 border border-white/50 relative overflow-hidden group ${
                       pillar.align === 'center' ? 'flex flex-col items-center text-center' : ''
                     }`}>
                       <div className="absolute top-0 right-0 w-32 h-32 bg-[#F9F8F6] rounded-bl-[100px] -z-10 group-hover:scale-110 transition-transform duration-700"></div>
                       <div className={`w-16 h-16 bg-[#1D5536]/5 rounded-full flex items-center justify-center mb-6 ${pillar.align === 'center' ? 'mx-auto' : ''}`}>
                         {pillar.icon}
                       </div>
                       <h4 className="font-['Cormorant_Garamond'] text-3xl text-[#1D5536] mb-4">{pillar.title}</h4>
                       <p className="text-[#5A6B5D] leading-relaxed font-light">{pillar.desc}</p>
                     </div>
                   </motion.div>
                 ))}
               </div>
             </div>
           </div>
        </section>

        {/* ABOUT THE DOCTOR */}
        <section id="doctor" className="py-32 bg-[#1D5536] text-[#F9F8F6] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#246B44] rounded-full blur-[100px] opacity-50"></div>
          
          <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 lg:order-1"
              >
                <div className="relative w-full max-w-md mx-auto lg:mx-0 aspect-[3/4] rounded-t-[200px] rounded-b-[2rem] overflow-hidden border-4 border-[#C9A96E]/30 shadow-2xl">
                   <img src="/__mockup/images/doctor-portrait-organic.png" alt="Dr. Gaurav Gupta" className="w-full h-full object-cover" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-1 lg:order-2"
              >
                <h2 className="text-[#C9A96E] font-['Montserrat'] text-xs font-bold tracking-widest uppercase mb-4">Meet Your Doctor</h2>
                <h3 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl mb-8">Dr. Gaurav Gupta</h3>
                
                <div className="space-y-6 text-[#E3E8E5] font-light text-lg leading-relaxed">
                  <p className="text-xl text-white font-['Cormorant_Garamond'] italic">
                    "Success has a biological cost. The habits that drive high performance often accelerate ageing."
                  </p>
                  <p>
                    Dr. Gaurav Gupta (MBBS, BMedSci Hons, MRCGP) identified this pattern across years in corporate medicine, A&E, and intensive care.
                  </p>
                  <p>
                    Thrive Doctor was created to solve it. We don't just treat illness — we help you optimise your health to sustain peak performance for decades, not just years.
                  </p>
                </div>

                <div className="mt-12 pt-12 border-t border-white/10 flex gap-8 md:gap-16">
                  <div>
                    <span className="block text-4xl font-['Cormorant_Garamond'] text-[#C9A96E] mb-1">15+</span>
                    <span className="text-xs font-['Montserrat'] uppercase tracking-widest text-[#8A9A86]">Years Exp</span>
                  </div>
                  <div>
                    <span className="block text-4xl font-['Cormorant_Garamond'] text-[#C9A96E] mb-1">UK</span>
                    <span className="text-xs font-['Montserrat'] uppercase tracking-widest text-[#8A9A86]">Trained</span>
                  </div>
                  <div>
                    <span className="block text-4xl font-['Cormorant_Garamond'] text-[#C9A96E] mb-1">1:1</span>
                    <span className="text-xs font-['Montserrat'] uppercase tracking-widest text-[#8A9A86]">Care</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS - LAYERED CARDS */}
        <section id="reviews" className="py-32 bg-[#EAE6DF] relative">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-20">
              <h2 className="text-[#1D5536] font-['Montserrat'] text-xs font-bold tracking-widest uppercase mb-4">Patient Stories</h2>
              <h3 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl text-[#1D5536]">The Thrive Impact</h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {testimonials.map((testimonial, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="bg-[#F9F8F6] p-10 rounded-3xl shadow-lg shadow-[#1D5536]/5 relative group hover:-translate-y-2 transition-transform duration-500"
                >
                  <Quote className="w-10 h-10 text-[#C9A96E]/20 absolute top-8 right-8 rotate-180" />
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-[#C9A96E] text-[#C9A96E]" />)}
                  </div>
                  <p className="font-['Cormorant_Garamond'] text-xl text-[#1D5536] mb-8 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="font-bold text-[#1D5536] font-['Montserrat'] text-sm">{testimonial.name}</p>
                    <p className="text-[#8A9A86] text-sm">{testimonial.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-32 bg-[#F9F8F6]">
          <div className="max-w-3xl mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <h3 className="font-['Cormorant_Garamond'] text-4xl md:text-5xl text-[#1D5536]">Common Questions</h3>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx} 
                  className="bg-white rounded-2xl shadow-sm border border-[#1D5536]/5 overflow-hidden transition-all duration-300"
                >
                  <button 
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-['Cormorant_Garamond'] text-xl text-[#1D5536] font-medium pr-8">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-[#C9A96E] transition-transform duration-300 flex-shrink-0 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-8 pb-6 text-[#5A6B5D] font-light leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA / BOOKING */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#1D5536]"></div>
          <div className="absolute inset-0 bg-[url('/__mockup/images/abstract-organic-shapes.png')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          
          <div className="max-w-4xl mx-auto px-6 relative z-10 text-center text-[#F9F8F6]">
            <h2 className="font-['Cormorant_Garamond'] text-5xl md:text-6xl mb-6">Invest in Your Healthspan</h2>
            <p className="text-lg text-white/80 font-light mb-12 max-w-2xl mx-auto">
              Begin with a £50 introductory consultation to discuss your goals and discover if the Thrive Doctor methodology is right for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center font-['Montserrat'] text-sm font-medium">
              <button className="px-10 py-5 bg-[#C9A96E] text-[#1D5536] rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-xl shadow-[#C9A96E]/20">
                Book Consultation (£50)
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#164129] text-white/60 py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <a href="#" className="flex items-center gap-2 text-white mb-6">
                <span className="text-xl text-[#C9A96E]">✦</span>
                <span className="font-['Cormorant_Garamond'] text-2xl font-medium tracking-wide">Thrive Doctor</span>
              </a>
              <p className="max-w-sm font-light leading-relaxed text-sm">
                Doctor-led longevity medicine for high-performing individuals. Clear next steps for energy, performance and long-term health.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-['Montserrat'] text-sm font-semibold tracking-widest uppercase mb-6">Navigation</h4>
              <ul className="space-y-4 text-sm font-light">
                <li><a href="#approach" className="hover:text-[#C9A96E] transition-colors">Our Approach</a></li>
                <li><a href="#doctor" className="hover:text-[#C9A96E] transition-colors">The Doctor</a></li>
                <li><a href="#reviews" className="hover:text-[#C9A96E] transition-colors">Reviews</a></li>
                <li><a href="#faq" className="hover:text-[#C9A96E] transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-['Montserrat'] text-sm font-semibold tracking-widest uppercase mb-6">Contact</h4>
              <ul className="space-y-4 text-sm font-light">
                <li>Harley Street, London</li>
                <li>hello@thrivedoctor.co.uk</li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs font-light">
            <p>&copy; {new Date().getFullYear()} Thrive Doctor Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
