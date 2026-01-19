import { Layout } from "@/components/layout";
import { ConsultationForm } from "@/components/consultation-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { CalendlyEmbed } from "@/components/calendly-embed";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Star, 
  Shield, 
  Activity, 
  Clock, 
  Heart, 
  Brain, 
  Moon, 
  Dumbbell, 
  Check, 
  Plus, 
  Minus 
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroBg from "@assets/generated_images/luxury_medical_consultation_suite.png";
// Alternate options available in assets:
// import heroBgGym from "@assets/generated_images/premium_wellness_club_dark_aesthetic.png";
// import heroBgStrategy from "@assets/generated_images/executive_health_strategy_room.png";
// import heroBgLobby from "@assets/generated_images/holistic_medical_wellness_lobby.png";

import doctorImg from "@assets/generated_images/professional_concierge_doctor_portrait.png";
import textureBg from "@assets/generated_images/abstract_gold_and_navy_texture.png";

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.8
    } 
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function Home() {
  return (
    <Layout>
      {/* GLOBAL NOISE OVERLAY */}
      <div className="bg-noise" />

      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img
              src={heroBg}
              alt="Luxury Clinic"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Layered Overlays for Brand Colors */}
          <div className="absolute inset-0 bg-[#1D5536]/60 mix-blend-multiply" /> {/* Thrive Green */}
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D5536] via-transparent to-black/30 opacity-90" />
          
          {/* Technical Grid Overlay - Subtle */}
          <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white max-w-5xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-10"
          >
            <motion.div variants={fadeIn} className="flex justify-center">
              <div className="flex items-center gap-4 px-6 py-2 border border-white/10 rounded-full backdrop-blur-md bg-[#1D5536]/30 shadow-2xl">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-secondary">
                  System Status: Active // Accepting Applicants
                </span>
              </div>
            </motion.div>
            
            <motion.h1
              variants={fadeIn}
              className="text-6xl md:text-8xl font-serif font-medium leading-[1] text-white drop-shadow-2xl tracking-tight"
            >
              Outsmart <br />
              <span className="text-secondary/90 italic font-light relative">
                Ageing.
                <span className="absolute -top-4 -right-6 text-[10px] font-mono text-white/40 not-italic tracking-widest opacity-60 hidden md:block">
                  [FIG. 1.0]
                </span>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto leading-relaxed font-sans text-balance"
            >
              Precision longevity medicine for high achievers. We reverse disease risk, avoid medication dependence, and engineer your biology for peak performance.
            </motion.p>

            <motion.div variants={fadeIn} className="pt-10 flex flex-col md:flex-row items-center justify-center gap-6">
              <a
                href="#booking"
                className="group relative px-10 py-4 bg-secondary text-primary font-heading text-xs font-bold uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,169,110,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Initiate Protocol <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </a>
            </motion.div>
            
            <motion.div variants={fadeIn} className="flex items-center justify-center gap-8 pt-8 opacity-60">
               <div className="flex flex-col items-center gap-1">
                 <span className="text-[10px] font-mono uppercase tracking-widest text-white/60">London</span>
                 <span className="w-px h-8 bg-gradient-to-b from-secondary to-transparent"></span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <span className="text-[10px] font-mono uppercase tracking-widest text-white/60">Doctor-Led</span>
                 <span className="w-px h-8 bg-gradient-to-b from-secondary to-transparent"></span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <span className="text-[10px] font-mono uppercase tracking-widest text-white/60">Data-Driven</span>
                 <span className="w-px h-8 bg-gradient-to-b from-secondary to-transparent"></span>
               </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUSTED BY / SOCIAL PROOF */}
      <section className="py-12 bg-white border-b border-muted relative">
        <div className="absolute inset-0 bg-grid opacity-[0.4]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <p className="text-xs font-mono font-medium uppercase tracking-widest text-primary/40 whitespace-nowrap">
              // Trusted by Leaders from
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
               {["Goldman Sachs", "McKinsey & Co", "Google", "NHS", "BBC"].map((company, i) => (
                  <span key={i} className="text-lg md:text-xl font-serif font-bold text-primary/60 hover:text-primary transition-colors cursor-default" data-testid={`text-trusted-company-${i}`}>{company}</span>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* AS FEATURED IN - PRESS SECTION */}
      <section className="py-8 bg-muted/20 border-b border-primary/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <p className="text-[10px] font-mono font-medium uppercase tracking-widest text-primary/30 whitespace-nowrap">
              As Featured In
            </p>
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-40 hover:opacity-60 transition-opacity">
               {["The Lancet", "Tatler", "Evening Standard", "City A.M.", "Health & Fitness"].map((press, i) => (
                  <span key={i} className="text-sm font-heading font-medium uppercase tracking-wider text-primary/50" data-testid={`text-press-${i}`}>{press}</span>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY HIGH ACHIEVERS CHOOSE US */}
      <section id="why-us" className="py-24 bg-muted/30 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="flex items-center gap-3 text-xs font-mono font-bold text-secondary uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                The Thrive Advantage
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                Engineered for <span className="italic text-secondary">Performance.</span>
              </h3>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed font-medium">
              We apply the rigour of clinical medicine to the art of longevity. No guesswork. Just data, biology, and results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border border-primary/10 bg-white shadow-sm">
            {[
              { 
                icon: Shield, 
                title: "Medical Authority", 
                subtitle: "Doctor-Led Care",
                desc: "Guided by UK-trained medical doctors specializing in preventative medicine. Every protocol is evidence-based."
              },
              { 
                icon: Activity, 
                title: "Biological Intelligence", 
                subtitle: "Data-Driven Insights",
                desc: "Live glucose monitoring, VO₂ max testing, and metabolic analysis define your baseline. Your plan is based on your unique biology."
              },
              { 
                icon: Star, 
                title: "Executive Integration", 
                subtitle: "Seamless Lifestyle Fit",
                desc: "Designed for demanding schedules. Your Blueprint runs quietly in the background, enhancing performance without adding friction."
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 border-b md:border-b-0 md:border-r border-primary/10 last:border-r-0 hover:bg-[#1D5536]/5 transition-colors duration-300 group relative overflow-hidden`}
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 font-mono text-xs font-bold text-primary">0{i + 1}</div>
                <item.icon className="w-8 h-8 text-secondary mb-6 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-primary/40 mb-2">{item.subtitle}</h4>
                <h3 className="font-serif text-2xl text-primary mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER SECTION */}
      <section id="founder" className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <motion.div
              className="md:w-5/12 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative z-10 p-2 border border-primary/10 bg-white">
                <img src={doctorImg} alt="Dr. Gaurav Gupta" className="w-full grayscale contrast-110 hover:grayscale-0 transition-all duration-700 ease-in-out aspect-[3/4] object-cover" />
                
                {/* Technical Overlay */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end mix-blend-difference text-white pointer-events-none">
                  <div className="flex flex-col">
                     <span className="font-mono text-[10px] uppercase tracking-widest">Founder</span>
                     <span className="font-serif text-xl italic">Dr. Gaurav Gupta</span>
                  </div>
                  <div className="h-8 w-8 border border-white/50 rounded-full flex items-center justify-center">
                    <Plus size={14} />
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/10 -z-10 rounded-full blur-3xl" />
            </motion.div>

            <div className="md:w-7/12">
              <div className="flex items-center gap-4 mb-6">
                 <span className="h-px w-12 bg-secondary"></span>
                 <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest">Clinical Leadership</span>
              </div>
              <h3 className="text-5xl md:text-6xl font-serif text-primary mb-6">The High Achiever’s Trap</h3>
              
              <div className="space-y-6 text-primary/80 text-lg leading-relaxed max-w-2xl">
                <p>
                  "Success has a biological cost. The habits that drive elite performance often accelerate ageing by undermining metabolic health and cardiovascular resilience."
                </p>
                <p className="text-base text-muted-foreground">
                  Dr. Gaurav Gupta (MBBS, BMedSci Hons, MRCGP) identified this pattern across years in corporate medicine, A&E, and ITU.
                </p>
                <p className="text-base text-muted-foreground">
                  Thrive Doctor was engineered to solve it. We don't just treat sickness; we optimize your biology to sustain peak cognitive and physical output for decades, not just years.
                </p>
              </div>

              <div className="mt-10 pt-10 border-t border-primary/10 flex gap-12">
                 <div>
                    <span className="block text-3xl font-serif text-primary">15+</span>
                    <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider">Years Exp</span>
                 </div>
                 <div>
                    <span className="block text-3xl font-serif text-primary">UK</span>
                    <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider">Trained</span>
                 </div>
                 <div>
                    <span className="block text-3xl font-serif text-primary">1:1</span>
                    <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider">Focus</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE PILLARS - BLUEPRINT STYLE */}
      <section id="pillars" className="py-24 bg-[#1D5536] text-white relative overflow-hidden">
        {/* Blueprint Grid Background */}
        <div className="absolute inset-0 bg-grid-white opacity-[0.07] pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xs font-mono font-bold text-secondary uppercase tracking-widest mb-4 flex items-center gap-2">
                <Activity size={12} />
                Methodology v2.0
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif mb-2">The Longevity Blueprint</h3>
              <p className="text-white/40 font-mono text-xs uppercase tracking-widest">Integrated Systems Approach</p>
            </div>
            <a href="#booking" className="hidden md:flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-secondary hover:text-white transition-colors border-b border-secondary pb-1">
              Start Your Assessment <ArrowRight size={14} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {[
              {
                icon: Activity,
                title: "Metabolic Mastery",
                id: "01",
                desc: "Train for insulin sensitivity and stable glucose. We utilize continuous monitoring to optimize body composition and reduce oxidative stress.",
              },
              {
                icon: Heart,
                title: "Heart Upgrade",
                id: "02",
                desc: "Lower biological heart age. Using VO₂ max testing and advanced lipidology, we implement protocols to drastically reduce cardiac risk.",
              },
              {
                icon: Brain,
                title: "Neuro-Chemistry",
                id: "03",
                desc: "Optimise dopamine and cortisol pathways. Enhance deep focus and stress resilience using neuroscience-based protocols.",
              },
              {
                icon: Moon,
                title: "Sleep Architecture",
                id: "04",
                desc: "Deploying our 3-Phase Sleep Protocol to restructure your rest, boosting growth hormone release and nightly cognitive repair.",
              },
              {
                icon: Dumbbell,
                title: "Structural Integrity",
                id: "05",
                desc: "Muscle is your longevity currency. We prescribe custom strength protocols to prevent sarcopenia and maintain functional power.",
              },
              {
                icon: Check,
                title: "System Ready",
                id: "06",
                desc: "Your blueprint awaits. Book your complimentary consultation to map your longevity strategy with a specialist.",
                isCta: true
              }
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-10 relative group transition-all duration-500 ${
                  pillar.isCta 
                    ? "bg-secondary text-primary" 
                    : "bg-[#1D5536] hover:bg-[#236340]"
                }`}
              >
                {!pillar.isCta && (
                  <div className="absolute top-4 right-4 text-[10px] font-mono text-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    SYS.MOD.{pillar.id}
                  </div>
                )}
                
                <pillar.icon className={`w-8 h-8 mb-6 ${pillar.isCta ? "text-primary" : "text-secondary"}`} strokeWidth={1.5} />
                <h4 className={`font-serif text-2xl mb-4 ${pillar.isCta ? "text-primary" : "text-white"}`}>{pillar.title}</h4>
                <p className={`leading-relaxed text-sm ${pillar.isCta ? "text-primary/80" : "text-white/60"}`}>{pillar.desc}</p>
                
                {pillar.isCta && (
                   <a href="#booking" className="inline-flex items-center gap-2 mt-6 font-mono text-[10px] font-bold uppercase tracking-widest border-b border-primary pb-1 hover:opacity-70 transition-opacity">
                     Initiate <ArrowRight size={12} />
                   </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="py-24 bg-white border-t border-primary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold text-secondary uppercase tracking-widest mb-4">Programme Details</h2>
            <h3 className="text-4xl font-serif text-primary">What's Included</h3>
          </div>
          
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {[
              "Weekly or fortnightly video consultations",
              "Direct doctor support between sessions",
              "Comprehensive longevity assessment",
              "Personalised Blueprint across Five Pillars",
              "Diagnostic kit with live glucose monitors",
              "VO₂ max assessments",
              "Sleep and recovery analysis",
              "Optional biomarkers and genetic testing"
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-4 p-4 bg-muted/30 border-l-2 border-secondary"
              >
                <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-primary font-sans">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY SECTION - TECHNICAL TIMELINE */}
      <section id="journey" className="py-24 bg-background relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-xs font-mono font-bold text-secondary uppercase tracking-widest mb-4">Protocol Stages</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-primary">Your Optimization Path</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-secondary/50 to-transparent -z-10" />

            {[
              {
                step: "01",
                title: "Audit & Strategy",
                desc: "30-min consultation to map goals, history, and risk factors."
              },
              {
                step: "02",
                title: "Blueprint Design",
                desc: "Diagnostic kit dispatch. Data aggregation. Protocol formulation."
              },
              {
                step: "03",
                title: "Optimization Loop",
                desc: "Implementation. Continuous data feedback. Quarterly recalibration."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-8 pt-0 text-center relative"
              >
                <div className="w-16 h-16 mx-auto bg-white border border-secondary text-secondary rounded-full flex items-center justify-center mb-8 shadow-[0_0_20px_rgba(201,169,110,0.2)] relative z-10">
                   <span className="font-mono text-lg font-bold">{item.step}</span>
                </div>
                <h4 className="font-serif text-2xl text-primary mb-4">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - DATA FOCUSED */}
      <section className="py-24 bg-muted/30 border-y border-primary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold text-secondary uppercase tracking-widest mb-4">Case Studies</h2>
            <h3 className="text-4xl font-serif text-primary">Success Stories from High Achievers</h3>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Join the professionals investing in their long-term performance.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "I stopped one medication I thought I’d be on for life... and I’m sharper than I’ve been in years.",
                author: "Aseem, 68",
                metric: "Medication Reduction",
                role: "Retired Professional"
              },
              {
                quote: "It was interesting being able to see my data in real time… it was very cool learning how to hack my metabolism.",
                author: "Sandeep, 42",
                metric: "Metabolic Optimization",
                role: "Product Lead, Big Tech"
              },
              {
                quote: "I was burning out… but now I'm stronger, feel calmer, and just feel like myself again.",
                author: "Natasha, 23",
                metric: "Burnout Recovery",
                role: "Resident Doctor"
              },
              {
                quote: "I train daily so was shocked to find out I was pre-diabetic. I learnt exactly how to reverse it.",
                author: "James, 35",
                metric: "Pre-Diabetes Reversal",
                role: "Gym Owner"
              },
              {
                quote: "With my busy life I thought my declining health was inevitable. I'm now empowered with a trusted routine.",
                author: "Vinay, 34",
                metric: "Lifestyle Integration",
                role: "Finance Professional"
              },
              {
                quote: "I stopped 6 out of 9 of my tablets and reversed my diabetes in 3 months. I feel 20 years younger.",
                author: "Matthew, 58",
                metric: "Disease Reversal",
                role: "Entrepreneur"
              }
            ].map((story, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-8 shadow-sm border border-primary/5 relative group hover:border-secondary/30 transition-colors"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-primary/10 group-hover:bg-secondary transition-colors" />
                
                <div className="mb-6 flex justify-between items-start">
                  <div className="text-secondary opacity-60">
                    {[1,2,3,4,5].map(s => <Star key={s} size={10} className="inline mr-1 fill-current" />)}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-primary/40 bg-muted px-2 py-1 rounded-sm">{story.metric}</span>
                </div>
                
                <p className="font-serif text-lg text-primary italic mb-8 leading-relaxed">"{story.quote}"</p>
                
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold text-xs">
                    {story.author[0]}
                  </div>
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-widest text-primary">{story.author}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{story.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-4 bg-white px-6 py-4 border border-primary/10 shadow-sm">
              <div className="flex -space-x-2">
                {["A", "S", "N", "J", "V", "M"].map((initial, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-primary/10 border-2 border-white flex items-center justify-center text-primary font-serif font-bold text-xs">
                    {initial}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-secondary">
                  {[1,2,3,4,5].map(s => <Star key={s} size={12} className="fill-current" />)}
                </div>
                <p className="text-xs text-muted-foreground font-mono">5.0 from 9 Google reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-xs font-mono font-bold text-secondary uppercase tracking-widest mb-4">Intelligence</h2>
            <h3 className="text-4xl font-serif text-primary">Frequently Asked Questions</h3>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "Who is this program designed for?", a: "This programme is for founders, executives, and high achievers who want measurable improvement in long-term health, energy, performance and disease risk. If you value precision, structured medical guidance and clear results, you are the right fit." },
              { q: "What does a Longevity Doctor do?", a: "A Longevity Doctor specialises in preventative and performance medicine. They analyse your biology using glucose data, VO₂ max testing, biomarkers and sleep metrics. Their role is to identify your biggest levers, design an efficient system for your long-term health and support you between consultations." },
              { q: "What does a programme include?", a: "A typical three-month programme includes weekly or fortnightly video consultations, direct doctor support between sessions, a comprehensive longevity assessment, a personalised Blueprint covering all Five Pillars, a diagnostic kit with live glucose monitors, VO₂ max assessments, sleep and recovery analysis, and optional biomarkers and genetic testing." },
              { q: "What results can I expect?", a: "Previous clients have seen more stable glucose and stronger metabolic control, improved blood pressure and diabetes control, reduction in medication reliance, higher VO₂ max, deeper sleep and faster recovery, lower stress and sharper cognition, and gains in muscle mass and strength. Results compound with ongoing medical supervision." },
              { q: "Is this safe if I have existing conditions?", a: "Yes. We routinely support individuals managing diabetes, hypertension, high cholesterol and mood disorders. Our goal is to improve your underlying physiology so that medication use can often be safely reduced under medical guidance." },
              { q: "Can you work with my GP or other specialists?", a: "Yes. With your consent we can collaborate with your existing healthcare team to create a unified plan. We do not replace them. We focus on proactive, preventative and performance medicine." },
              { q: "What is the time commitment?", a: "Consultations are one hour each week or fortnight. Your Blueprint is designed to run quietly in the background of your life, adapting to work, travel and family demands with minimal additional time required." },
              { q: "Why is the programme three months?", a: "Biology needs time to change. Three months allows us to collect meaningful data, implement precise interventions and ensure improvements are sustainable." },
              { q: "What happens after the three-month programme?", a: "Clients can join The Longevity Club for fortnightly, monthly or quarterly reviews. This ongoing support maintains progress, prevents passive ageing and strengthens long-term results." },
              { q: "How is this different from wellness coaching?", a: "This is medical, not cosmetic. All consultations are with doctors using diagnostics, biomarkers, metabolic data, sleep analysis and VO₂ max assessments. Everything is measurable, evidence-based and designed to produce meaningful improvements in healthspan." },
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-primary/5">
                <AccordionTrigger className="font-serif text-lg text-primary hover:text-secondary text-left py-6 transition-colors">
                  <span className="flex items-center gap-4">
                    <span className="text-xs font-mono text-primary/30">{String(i+1).padStart(2, '0')}</span>
                    {item.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6 pl-10">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CORPORATE WELLNESS SECTION */}
      <section id="corporate" className="py-24 bg-white border-t border-primary/5">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-xs font-mono font-bold text-secondary uppercase tracking-widest mb-4">Corporate Wellness</h2>
              <h3 className="text-4xl font-serif text-primary mb-6 leading-tight">
                Invest in Your <span className="italic">Leadership Team</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                High-performing organisations recognise that executive health is a business asset. Our corporate programmes deliver bespoke longevity strategies for leadership teams, with measurable outcomes in energy, cognition, and resilience.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Longevity Masterclasses for leadership teams",
                  "Executive health assessments and optimisation",
                  "On-site and virtual delivery options",
                  "Measurable ROI through performance metrics"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary">
                    <Check className="w-5 h-5 text-secondary shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a 
                href="#booking" 
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-secondary hover:text-primary transition-colors"
                data-testid="link-corporate-enquiry"
              >
                Corporate Enquiry <ArrowRight size={14} />
              </a>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-muted/30 border border-primary/10 p-8 flex flex-col justify-center">
                <blockquote className="font-serif text-xl text-primary italic mb-6 leading-relaxed">
                  "We hosted Dr. Gupta and the Thrive Doctor team for a longevity masterclass – one of the most impactful events we've run. Several members joined the programme immediately."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold">
                    T
                  </div>
                  <div>
                    <p className="font-heading text-xs font-bold uppercase tracking-widest text-primary">Tom Forrest</p>
                    <p className="text-[10px] text-muted-foreground">Owner, Exclusive Fitness</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="py-16 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white opacity-[0.03]" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-serif text-3xl mb-4">Stay Informed</h3>
            <p className="text-white/70 mb-8 text-sm">
              Join our newsletter for longevity insights, performance strategies, and exclusive invitations to events.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>

      {/* BOOKING / CTA SECTION */}
      <section id="booking" className="py-24 bg-[#1D5536] relative overflow-hidden">
         <div className="absolute inset-0 bg-grid-white opacity-[0.05]" />
         <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-black/50 to-transparent" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-5/12 bg-[#1D5536] text-white p-12 flex flex-col justify-between border-r border-secondary/10">
              <div>
                <div className="inline-block border border-white/20 px-3 py-1 rounded-full bg-white/5 backdrop-blur-sm mb-6">
                  <span className="text-[10px] font-mono text-secondary uppercase tracking-widest">● Live Intake</span>
                </div>
                
                <h3 className="font-serif text-4xl mb-6 leading-tight">Book Your Strategy Call</h3>
                <p className="text-white/70 mb-8 text-sm leading-relaxed">
                  Complimentary 30-minute consultation. We'll map your priorities, assess key risks, and identify your biggest opportunities for biological optimization.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-mono text-[10px] font-bold uppercase text-secondary mb-2">Location</h4>
                    <p className="text-white/80 text-sm">Video Consultation<br/>London-Based Doctors</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[10px] font-bold uppercase text-secondary mb-2">Response Time</h4>
                    <p className="text-white/80 text-sm">Within 24 Hours</p>
                  </div>
                </div>
              </div>
              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="font-serif italic text-white/60 text-sm">"Your health is your ultimate currency."</p>
              </div>
            </div>

            <div className="md:w-7/12 bg-white">
              <div className="p-8 border-b border-primary/5">
                <div className="flex gap-4 mb-6">
                  <span className="text-xs font-mono text-primary/60 uppercase tracking-widest">Choose Your Booking Method</span>
                </div>
                <div className="mb-6">
                  <CalendlyEmbed url="https://calendly.com/thrivedoctor/longevity-strategy-call" />
                </div>
              </div>
              <div className="p-8 bg-muted/20">
                <p className="text-xs font-mono text-primary/60 uppercase tracking-widest mb-4 text-center">Or submit a consultation request</p>
                <ConsultationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
