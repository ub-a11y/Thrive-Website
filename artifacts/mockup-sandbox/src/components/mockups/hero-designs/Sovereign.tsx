import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight, Star, Shield, Activity, Brain, Moon, Dumbbell, Heart, Play, Plus, Minus } from 'lucide-react';

const Sovereign = () => {
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Handle scroll for nav styling
  React.useEffect(() => {
    const handleScroll = () => {
      setIsNavScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const faqs = [
    {
      q: "What is longevity medicine?",
      a: "Longevity medicine is a proactive, data-driven approach to health that focuses on optimising your biological function to extend both your lifespan and your healthspan (the years you live in good health)."
    },
    {
      q: "Do I need to do any tests before the initial consultation?",
      a: "No. The initial consultation is an opportunity to discuss your goals and medical history. If we decide to proceed, we will arrange for the necessary diagnostic kits to be sent to you."
    },
    {
      q: "Is this covered by private medical insurance?",
      a: "As a proactive health service, longevity medicine is typically not covered by standard private medical insurance, which focuses on treating acute illness."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0f0d] text-white/90 font-['Inter'] selection:bg-[#C9A96E]/30 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isNavScrolled ? 'bg-[#0a0f0d]/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-[#C9A96E] text-2xl">✦</span>
            <span className="font-['Cormorant_Garamond'] text-2xl font-semibold tracking-wide text-white">Thrive Doctor</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-['Montserrat'] text-xs font-semibold tracking-widest uppercase text-white/70">
            <a href="#approach" className="hover:text-[#C9A96E] transition-colors">Approach</a>
            <a href="#pillars" className="hover:text-[#C9A96E] transition-colors">Five Pillars</a>
            <a href="#doctor" className="hover:text-[#C9A96E] transition-colors">Dr. Gupta</a>
            <a href="#testimonials" className="hover:text-[#C9A96E] transition-colors">Results</a>
          </div>
          <button className="px-6 py-2.5 bg-[#C9A96E]/10 border border-[#C9A96E]/30 hover:bg-[#C9A96E] hover:text-[#0a0f0d] text-[#C9A96E] font-['Montserrat'] text-xs font-bold uppercase tracking-widest transition-all duration-300">
            Book £50 Consultation
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/__mockup/images/dna-hero.png" 
            alt="Abstract DNA" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f0d]/40 via-[#0a0f0d]/80 to-[#0a0f0d]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(29,85,54,0.15)_0%,transparent_100%)]" />
        </div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-5xl mx-auto flex flex-col items-center"
          >
            <motion.div variants={fadeIn} className="mb-8 flex items-center gap-3">
              <div className="h-[1px] w-12 bg-[#C9A96E]/50" />
              <span className="font-['Montserrat'] text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-[#C9A96E]">The Vanguard of Preventative Health</span>
              <div className="h-[1px] w-12 bg-[#C9A96E]/50" />
            </motion.div>
            
            <motion.h1 
              variants={fadeIn}
              className="text-5xl md:text-7xl lg:text-8xl font-['Cormorant_Garamond'] font-medium leading-[1.05] tracking-tight text-white mb-8"
            >
              Doctor-led <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A96E] to-[#e6cf9f] italic">
                Longevity Medicine.
              </span>
            </motion.h1>

            <motion.p 
              variants={fadeIn}
              className="text-lg md:text-xl font-light text-white/60 max-w-2xl mx-auto mb-12"
            >
              Clear next steps for energy, performance and long-term health. A commanding approach to your biological legacy.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
              <button className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#C9A96E] to-[#b3955d] text-[#0a0f0d] font-['Montserrat'] text-xs font-bold uppercase tracking-widest hover:shadow-[0_0_30px_rgba(201,169,110,0.3)] transition-all duration-300 flex items-center justify-center gap-3">
                Book a Consultation <ArrowRight size={16} />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 text-white font-['Montserrat'] text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-3">
                Start Free Assessment
              </button>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulse">
          <span className="font-['Montserrat'] text-[10px] uppercase tracking-widest text-white/30">Scroll to Discover</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 border-y border-white/5 bg-[#0d1a14]/50">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A96E]/70 text-center lg:text-left whitespace-nowrap">
              Trusted by professionals from
            </div>
            <div className="flex flex-wrap justify-center lg:justify-end gap-x-12 gap-y-6 opacity-40">
              {['Goldman Sachs', 'McKinsey & Co', 'Google', 'NHS', 'BBC'].map((brand, i) => (
                <span key={i} className="font-['Cormorant_Garamond'] text-xl md:text-2xl font-bold tracking-wider">{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Pillars */}
      <section id="pillars" className="py-32 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(29,85,54,0.1)_0%,transparent_70%)]" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-3xl">
              <h2 className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.3em] text-[#C9A96E] mb-6">The Methodology</h2>
              <h3 className="text-4xl md:text-6xl font-['Cormorant_Garamond'] leading-tight">
                The Five Pillars of <br />
                <span className="italic text-white/50">Biological Dominance.</span>
              </h3>
            </div>
            <p className="max-w-md text-white/60 font-light text-sm md:text-base border-l border-[#C9A96E]/30 pl-6">
              A structured, evidence-based approach covering every aspect of your long-term health. No guesswork, just data-driven architecture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Activity, title: "Metabolic Health", desc: "Stable glucose, better body composition, and reduced disease risk through continuous monitoring.", num: "01" },
              { icon: Heart, title: "Heart Health", desc: "Lower your biological heart age with advanced lipid analysis and targeted protocols.", num: "02" },
              { icon: Brain, title: "Brain & Mood", desc: "Optimise focus, stress resilience, and cognitive performance using neuroscience.", num: "03" },
              { icon: Moon, title: "Sleep & Recovery", desc: "Restructure rest to boost growth hormone release and sharpen daytime performance.", num: "04" },
              { icon: Dumbbell, title: "Strength & Movement", desc: "Muscle is longevity currency. Custom programmes to prevent decline.", num: "05" }
            ].map((pillar, i) => (
              <div key={i} className="group relative p-8 bg-gradient-to-br from-white/[0.03] to-transparent border border-white/[0.05] hover:border-[#C9A96E]/30 transition-colors duration-500 overflow-hidden">
                <div className="absolute top-0 right-0 p-6 font-['Cormorant_Garamond'] text-6xl font-light text-white/[0.03] group-hover:text-[#C9A96E]/10 transition-colors duration-500">
                  {pillar.num}
                </div>
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-full border border-[#C9A96E]/20 flex items-center justify-center mb-8 group-hover:bg-[#C9A96E]/10 transition-colors duration-500">
                    <pillar.icon className="text-[#C9A96E]" size={20} strokeWidth={1.5} />
                  </div>
                  <h4 className="font-['Cormorant_Garamond'] text-2xl mb-4 text-white group-hover:text-[#C9A96E] transition-colors duration-300">{pillar.title}</h4>
                  <p className="text-sm text-white/50 leading-relaxed font-light">{pillar.desc}</p>
                </div>
                {/* Hover gradient line */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#C9A96E] to-transparent group-hover:w-full transition-all duration-700 ease-out" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor / Consultation Room */}
      <section id="doctor" className="py-32 bg-[#0d1a14] relative border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-[4/5] overflow-hidden rounded-sm relative">
                <img src="/__mockup/images/consultation-room.png" alt="Luxurious Consultation Room" className="w-full h-full object-cover" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-8 -right-8 bg-[#0a0f0d] border border-white/10 p-8 backdrop-blur-xl hidden md:block">
                <div className="font-['Cormorant_Garamond'] text-5xl text-[#C9A96E] mb-2">15+</div>
                <div className="font-['Montserrat'] text-[10px] uppercase tracking-widest text-white/50">Years of Clinical Excellence</div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.3em] text-[#C9A96E] mb-6">The Architect of Your Health</h2>
              <h3 className="text-4xl md:text-5xl font-['Cormorant_Garamond'] mb-8">Dr. Gaurav Gupta</h3>
              <p className="font-['Montserrat'] text-xs uppercase tracking-widest text-white/40 mb-10">MBBS, BMedSci Hons, MRCGP</p>
              
              <div className="space-y-6 text-white/60 font-light text-lg leading-relaxed mb-12">
                <p className="text-white/90 font-medium border-l-2 border-[#1D5536] pl-6 italic">
                  "Success has a biological cost. The habits that drive high performance often accelerate ageing by undermining metabolic health and cardiovascular resilience."
                </p>
                <p>
                  Identified across years in corporate medicine, A&E, and intensive care, Dr. Gupta created Thrive Doctor to solve this exact paradigm.
                </p>
                <p>
                  We don't just treat illness — we architect your health to sustain peak performance for decades, not just years.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                <div>
                  <div className="font-['Cormorant_Garamond'] text-3xl text-white mb-1">UK Trained</div>
                  <div className="font-['Montserrat'] text-[9px] uppercase tracking-widest text-white/40">Medical Expertise</div>
                </div>
                <div>
                  <div className="font-['Cormorant_Garamond'] text-3xl text-white mb-1">1:1 Care</div>
                  <div className="font-['Montserrat'] text-[9px] uppercase tracking-widest text-white/40">Exclusive Access</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-20">
            <h2 className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.3em] text-[#C9A96E] mb-6">The Legacy</h2>
            <h3 className="text-4xl md:text-5xl font-['Cormorant_Garamond'] mb-6">Proven Results.</h3>
            <div className="flex items-center justify-center gap-2 text-sm text-white/60 font-light">
              <div className="flex gap-1 text-[#C9A96E]">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <span className="ml-2">5.0 Google rating from 9 elite reviews</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              { quote: "An absolute paradigm shift. The data-driven approach allowed me to understand exactly what my body needed to maintain executive function during 80-hour weeks.", author: "Tech Founder" },
              { quote: "Dr. Gupta provides a level of detail and proactive care that you simply cannot find elsewhere. It's an investment in my most valuable asset: time.", author: "Investment Banker" }
            ].map((test, i) => (
              <div key={i} className="bg-gradient-to-b from-white/[0.05] to-transparent p-10 md:p-12 border border-white/5 relative group">
                <div className="absolute top-6 left-6 text-[#C9A96E]/20 font-serif text-8xl leading-none rotate-180">"</div>
                <p className="relative z-10 font-['Cormorant_Garamond'] text-2xl md:text-3xl leading-snug text-white/90 mb-8 italic">
                  {test.quote}
                </p>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-10 h-[1px] bg-[#C9A96E]" />
                  <span className="font-['Montserrat'] text-xs uppercase tracking-widest text-[#C9A96E]">{test.author}</span>
                </div>
                {/* Subtle border glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none border border-[#1D5536]/50 shadow-[0_0_30px_rgba(29,85,54,0.1)_inset]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press */}
      <section className="py-16 border-y border-white/5 bg-[#0a0f0d]">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12">
            <div className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A96E]/70">
              As Featured In
            </div>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-30">
              {['The Lancet', 'Tatler', 'Evening Standard', 'City A.M.', 'Health & Fitness'].map((press, i) => (
                <span key={i} className="font-['Montserrat'] text-sm md:text-base font-bold uppercase tracking-widest">{press}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking / CTA */}
      <section className="py-32 bg-[#0d1a14] relative overflow-hidden">
        {/* Abstract dark green glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1D5536] rounded-full blur-[150px] opacity-20 pointer-events-none" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl mx-auto bg-[#0a0f0d] border border-white/10 p-10 md:p-20 shadow-2xl relative overflow-hidden">
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-[#C9A96E]/50" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-[#C9A96E]/50" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-[#C9A96E]/50" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-[#C9A96E]/50" />

            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-6xl font-['Cormorant_Garamond'] mb-6">Take Command.</h2>
              <p className="text-white/60 font-light text-lg max-w-xl mx-auto">
                Begin your longevity protocol with a comprehensive 30-minute video consultation.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
              <div className="text-center md:text-right md:border-r border-white/10 md:pr-8">
                <div className="font-['Montserrat'] text-[10px] uppercase tracking-[0.2em] text-[#C9A96E] mb-2">Initial Consultation</div>
                <div className="font-['Cormorant_Garamond'] text-6xl text-white">£50</div>
              </div>
              <div className="md:pl-4">
                <button className="w-full sm:w-auto px-10 py-5 bg-[#C9A96E] text-[#0a0f0d] font-['Montserrat'] text-sm font-bold uppercase tracking-widest hover:bg-[#d6b77c] transition-colors duration-300 flex items-center justify-center gap-3">
                  Secure Your Appointment <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#0a0f0d]">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <h3 className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.3em] text-[#C9A96E] mb-12 text-center">Frequently Asked Questions</h3>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-white/10">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-['Cormorant_Garamond'] text-xl md:text-2xl text-white/90">{faq.q}</span>
                  {openFaq === i ? <Minus className="text-[#C9A96E]" size={20} /> : <Plus className="text-white/40" size={20} />}
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-white/50 font-light leading-relaxed pr-12">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0f0d] pt-20 pb-10 border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-[#C9A96E] text-2xl">✦</span>
                <span className="font-['Cormorant_Garamond'] text-2xl font-semibold tracking-wide text-white">Thrive Doctor</span>
              </div>
              <p className="text-white/40 text-sm font-light max-w-sm">
                Doctor-led longevity medicine for those who demand excellence in their health and performance.
              </p>
            </div>
            <div>
              <h4 className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 mb-6">Navigation</h4>
              <ul className="space-y-4 text-sm text-white/40 font-light">
                <li><a href="#approach" className="hover:text-[#C9A96E] transition-colors">Approach</a></li>
                <li><a href="#pillars" className="hover:text-[#C9A96E] transition-colors">Five Pillars</a></li>
                <li><a href="#doctor" className="hover:text-[#C9A96E] transition-colors">Dr. Gupta</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-['Montserrat'] text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 mb-6">Contact</h4>
              <ul className="space-y-4 text-sm text-white/40 font-light">
                <li>London, United Kingdom</li>
                <li>Corporate Wellness Available</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30 font-light">
            <p>© {new Date().getFullYear()} Thrive Doctor. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Sovereign;
