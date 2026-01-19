import { Layout } from "@/components/layout";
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
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    } 
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function Home() {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.05 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="w-full h-full"
          >
            <img
              src={heroBg}
              alt="Luxury Clinic"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Layered Overlays for Brand Colors */}
          <div className="absolute inset-0 bg-[#1D5536]/70 mix-blend-multiply" /> {/* Thrive Green */}
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1D5536] via-transparent to-black/20 opacity-80" />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center text-white max-w-5xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-10"
          >
            <motion.div variants={fadeIn} className="flex justify-center">
              <div className="flex items-center gap-3 px-4 py-1.5 border border-white/20 rounded-full backdrop-blur-md bg-white/5">
                <Star size={12} className="text-secondary fill-secondary" />
                <span className="text-[11px] uppercase tracking-[0.25em] text-white/90 font-heading font-medium">
                  Precision Longevity Medicine
                </span>
                <Star size={12} className="text-secondary fill-secondary" />
              </div>
            </motion.div>
            
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.05] text-white drop-shadow-2xl tracking-tight"
            >
              Outsmart <br />
              <span className="text-secondary/90 italic font-light">Ageing.</span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto leading-relaxed font-sans"
            >
              Precision longevity medicine for CEOs, founders and high achievers who want to reverse disease risk, avoid medication dependence and elevate long-term performance.
            </motion.p>

            <motion.div variants={fadeIn} className="pt-10 flex flex-col md:flex-row items-center justify-center gap-6">
              <a
                href="#booking"
                className="group relative px-10 py-4 bg-secondary text-primary font-heading text-xs font-bold uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,169,110,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start Assessment <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </a>
            </motion.div>
            
            <motion.p variants={fadeIn} className="text-xs text-white/50 uppercase tracking-widest font-heading">
              Delivered by UK-trained medical doctors based in London
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* TRUSTED BY / SOCIAL PROOF */}
      <section className="py-12 bg-white border-b border-muted">
        <div className="container mx-auto px-6">
          <p className="text-center text-xs font-heading font-bold uppercase tracking-widest text-primary/40 mb-8">
            Trusted by Professionals from Leading Organisations
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Mock Logos based on typical corporate/luxury style */}
             {["Goldman Sachs", "McKinsey & Company", "Google", "NHS", "BBC"].map((company, i) => (
                <span key={i} className="text-xl md:text-2xl font-serif font-bold text-primary/60">{company}</span>
             ))}
          </div>
        </div>
      </section>

      {/* WHY HIGH ACHIEVERS CHOOSE US */}
      <section id="why-us" className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">The Thrive Advantage</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-primary mb-6">Why High Achievers Choose Us</h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              High-impact interventions that maximise your energy, performance, and life expectancy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: Shield, 
                title: "Doctor-led", 
                desc: "Be guided by medical doctors based in London who specialise in preventative and high-performance medicine. Every recommendation is evidence-based and designed to give you the highest return on effort."
              },
              { 
                icon: Activity, 
                title: "Data-driven", 
                desc: "We use live sugar monitoring, VO₂ max testing, lifestyle mapping and metabolic analysis to define your biological baseline. Your plan is driven by data, not assumptions."
              },
              { 
                icon: Star, 
                title: "Designed for High Achievers", 
                desc: "Built for CEOs, entrepreneurs and professionals with demanding schedules. Your Longevity Blueprint enhances health, energy and long-term performance while running quietly in the background of real life."
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 shadow-sm border border-black/5 hover:border-secondary transition-all duration-300 group"
              >
                <item.icon className="w-10 h-10 text-secondary mb-6 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                <h4 className="font-serif text-2xl text-primary mb-4">{item.title}</h4>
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
              <div className="relative z-10">
                <img src={doctorImg} alt="Dr. Gaurav Gupta" className="w-full shadow-2xl rounded-sm aspect-[3/4] object-cover" />
                <div className="absolute -bottom-10 -right-10 bg-[#1D5536] text-white p-8 shadow-xl hidden md:block max-w-xs border-t-4 border-secondary">
                  <p className="font-serif italic text-lg leading-tight">
                    "The habits that drive success often accelerate ageing. We fix that."
                  </p>
                  <p className="mt-4 text-xs font-heading font-bold uppercase tracking-widest text-secondary">— Dr. Gaurav Gupta</p>
                </div>
              </div>
              <div className="absolute top-10 -left-10 w-full h-full border-2 border-secondary/30 z-0 hidden md:block" />
            </motion.div>

            <div className="md:w-7/12">
              <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Meet the Founder</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary mb-6">Dr. Gaurav Gupta</h3>
              <p className="text-primary/60 font-medium mb-6">MBBS, BMedSci (Hons), MRCGP</p>
              
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Dr. Gaurav Gupta studied medicine at the University of Nottingham and has experience across A&Es, ITUs and corporate medicine in Canary Wharf and the West End.
                </p>
                <p>
                  He identified a concerning pattern he could not ignore, a phenomenon he calls <strong className="text-primary">the High Achiever’s Trap</strong>: the habits and lifestyle that drive success so often accelerate ageing by undermining metabolic health, mental sharpness and cardiovascular resilience.
                </p>
                <p>
                  Thrive Doctor was created to solve this. Today, Dr. Gupta leads a London-based team of longevity doctors who lead by example and work one-to-one with a limited number of clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FIVE PILLARS */}
      <section id="pillars" className="py-24 bg-[#1D5536] text-white relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
           <img src={textureBg} className="w-full h-full object-cover" alt="texture" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Methodology</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-6">The Five Pillars of Longevity</h3>
            <p className="text-white/70 leading-relaxed text-lg">
              Where high-performance medicine meets data, precision, and world-class coaching.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Activity,
                title: "Metabolic Mastery",
                desc: "We train for insulin sensitivity and stable sugar levels. Live glucose tracking helps optimise body composition and oxidative stress.",
              },
              {
                icon: Heart,
                title: "Heart Upgrade",
                desc: "We lower heart age using VO₂ max testing—the best predictor of longevity—and proven methods to reduce cardiac risk.",
              },
              {
                icon: Brain,
                title: "Brain Chemistry",
                desc: "Optimise dopamine and cortisol pathways to focus deeply, stay calm under pressure and avoid burnout using neuroscience-based strategies.",
              },
              {
                icon: Moon,
                title: "Sleep & Recovery",
                desc: "We study your sleep architecture and arm you with our science-backed 3-Phase Sleep Protocol to drastically improve cognition.",
              },
              {
                icon: Dumbbell,
                title: "Muscle & Strength",
                desc: "Muscle is your pension fund. We ensure you’re adding to it to improve performance and delay frailty with custom strength protocols.",
              },
              {
                icon: Check,
                title: "Ready to Optimise?",
                desc: "Book your complimentary consultation with a Longevity Doctor. Confidential. No commitment.",
                isCta: true
              }
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 border transition-all duration-300 ${
                  pillar.isCta 
                    ? "bg-secondary border-secondary text-primary" 
                    : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-secondary/50"
                }`}
              >
                <pillar.icon className={`w-8 h-8 mb-6 ${pillar.isCta ? "text-primary" : "text-secondary"}`} strokeWidth={1.5} />
                <h4 className={`font-serif text-2xl mb-4 ${pillar.isCta ? "text-primary" : "text-white"}`}>{pillar.title}</h4>
                <p className={`leading-relaxed text-sm ${pillar.isCta ? "text-primary/80" : "text-white/60"}`}>{pillar.desc}</p>
                
                {pillar.isCta && (
                   <a href="#booking" className="inline-flex items-center gap-2 mt-6 font-heading text-xs font-bold uppercase tracking-widest border-b border-primary pb-1 hover:opacity-70 transition-opacity">
                     Book Now <ArrowRight size={14} />
                   </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY SECTION */}
      <section id="journey" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Process</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-primary">Your Journey to Peak Longevity</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-secondary/30 -z-10" />

            {[
              {
                step: "01",
                title: "Longevity Strategy",
                desc: "A complimentary 30-minute consultation to understand your goals, medical history and identify high-risk areas."
              },
              {
                step: "02",
                title: "Your Blueprint",
                desc: "Receive your diagnostic kit and regularly consult with your dedicated doctor to design and refine your Blueprint across the Five Pillars."
              },
              {
                step: "03",
                title: "The Longevity Club",
                desc: "Ongoing precision care with monthly or quarterly reviews ensuring you never age passively. Continuous optimisation."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-8 text-center"
              >
                <div className="w-24 h-24 mx-auto bg-muted rounded-full flex items-center justify-center mb-8 border border-secondary/20 shadow-inner">
                   <span className="font-serif text-3xl text-secondary">{item.step}</span>
                </div>
                <h4 className="font-serif text-2xl text-primary mb-4">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-muted/50 border-y border-secondary/10">
        <div className="container mx-auto px-6">
          <h3 className="text-3xl md:text-4xl font-serif text-center text-primary mb-16">Success Stories</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "I’ve stopped one medication I thought I’d be on for life... and I’m sharper than I’ve been in years.",
                author: "Aseem, 68",
                role: "Retired Professional"
              },
              {
                quote: "It was interesting being able to see my data in real time… it was very cool learning how to hack my metabolism.",
                author: "Sandeep, 42",
                role: "Product Lead, Big Tech"
              },
              {
                quote: "I stopped 6 out of 9 of my tablets and reversed my diabetes in 3 months. I feel 20 years younger.",
                author: "Matthew, 58",
                role: "Entrepreneur"
              }
            ].map((story, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-8 shadow-sm border-t-2 border-secondary"
              >
                <div className="mb-6 text-secondary">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} className="inline mr-1 fill-current" />)}
                </div>
                <p className="font-serif text-lg text-primary italic mb-6">"{story.quote}"</p>
                <div>
                  <p className="font-heading text-xs font-bold uppercase tracking-widest text-primary">{story.author}</p>
                  <p className="text-xs text-muted-foreground mt-1">{story.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">FAQ</h2>
            <h3 className="text-4xl font-serif text-primary">Common Questions</h3>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "Who is this for?", a: "This programme is for founders, executives and high achievers who want measurable improvement in long-term health, energy, performance and disease risk. If you value precision, structured medical guidance and clear results, you are the right fit." },
              { q: "What does a longevity doctor do?", a: "A Longevity Doctor specialises in preventative and performance medicine. They analyse your biology using glucose data, VO₂ max testing, biomarkers and sleep metrics. Their role is to identify your biggest levers and design an efficient system for your long-term health." },
              { q: "Do you replace my GP?", a: "No. Your GP manages acute issues and established medical conditions. We focus on optimisation, prevention and long-term performance which sit outside the scope of traditional healthcare. We can collaborate with your GP with your consent." },
              { q: "Is this safe if I am diabetic or hypertensive?", a: "Yes. We routinely support individuals managing diabetes, hypertension, high cholesterol and mood disorders. Our goal is to improve your underlying physiology so that medication use can often be safely reduced under medical guidance." },
              { q: "What is the time commitment?", a: "Consultations are one hour each week or fortnight. Your Blueprint is designed to run quietly in the background of your life, adapting to work, travel and family demands with minimal additional time required." },
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-primary/10">
                <AccordionTrigger className="font-serif text-lg text-primary hover:text-secondary text-left py-6">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* BOOKING / CTA SECTION */}
      <section id="booking" className="py-24 bg-[#1D5536] relative overflow-hidden text-white">
         <div className="absolute inset-0 opacity-10">
             <img src={textureBg} className="w-full h-full object-cover" alt="texture background" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-6">Begin Your Transformation</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-8">Book Your Longevity Strategy Consultation</h3>
          <p className="text-white/80 text-lg leading-relaxed mb-10">
            Join a complimentary 30-minute video consultation where your Longevity Doctor maps your priorities, assesses key risks and gives you clarity on where you can gain the most years and performance.
          </p>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button className="px-10 py-4 bg-secondary text-primary font-heading text-xs font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-xl">
              Book Complimentary Consultation
            </button>
            <button className="px-10 py-4 border border-secondary text-secondary font-heading text-xs font-bold uppercase tracking-widest hover:bg-secondary hover:text-primary transition-all duration-300">
              View Membership Options
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
