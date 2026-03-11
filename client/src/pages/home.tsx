import { Layout } from "@/components/layout";
import { ConsultationForm } from "@/components/consultation-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { CalendlyEmbed, CalendlyButton } from "@/components/calendly-embed";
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
  Play,
  FileText
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import doctorImg from "@assets/generated_images/professional_concierge_doctor_portrait.png";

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
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-[#1D5536] via-[#1D5536] to-[#163f28]" aria-label="Welcome to Thrive Doctor">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,169,110,0.15)_0%,_transparent_60%)]" />
        
        <div className="relative z-10 container mx-auto px-6 py-32 md:py-40">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div variants={fadeIn} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
                Now Accepting New Patients
              </span>
            </motion.div>
            
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl font-serif font-medium leading-[1.1] text-white tracking-tight mb-6"
            >
              Doctor-led <br />
              <span className="text-secondary/90 italic font-light">
                Longevity Medicine
              </span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl font-light text-white/80 max-w-2xl leading-relaxed font-sans mb-10"
            >
              Clear next steps for energy, performance and long-term health.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row items-start gap-4">
              <a
                href="#booking"
                className="group px-8 py-4 bg-white text-[#1D5536] font-heading text-sm font-bold uppercase tracking-wider rounded hover:shadow-xl hover:shadow-white/20 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1D5536] transition-all duration-300 flex items-center gap-3"
                data-testid="link-hero-assessment"
              >
                <FileText size={18} aria-hidden="true" />
                Start Longevity Assessment
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
              <CalendlyButton
                className="group px-8 py-4 bg-secondary text-primary font-heading text-sm font-bold uppercase tracking-wider rounded hover:bg-secondary/90 hover:shadow-xl hover:shadow-secondary/20 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-[#1D5536] transition-all duration-300 flex items-center gap-3"
                data-testid="button-hero-book"
              >
                Book a Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </CalendlyButton>
            </motion.div>
            
            <motion.div variants={fadeIn} className="flex items-center gap-8 mt-12">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-secondary" aria-hidden="true" />
                <span className="text-white/70 text-sm">Doctor-Led</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity size={16} className="text-secondary" aria-hidden="true" />
                <span className="text-white/70 text-sm">Evidence-Based</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-secondary" aria-hidden="true" />
                <span className="text-white/70 text-sm">London-Based</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUSTED BY / SOCIAL PROOF */}
      <section className="py-12 bg-white shadow-sm" aria-label="Trusted by professionals from leading organisations">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <p className="text-xs font-heading font-medium uppercase tracking-widest text-primary/40 whitespace-nowrap">
              Trusted by professionals from
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 hover:opacity-70 transition-opacity duration-500">
               {["Goldman Sachs", "McKinsey & Co", "Google", "NHS", "BBC"].map((company, i) => (
                  <span key={i} className="text-lg md:text-xl font-serif font-bold text-primary/60 cursor-default" data-testid={`text-trusted-company-${i}`}>{company}</span>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* LONGEVITY MEDICINE, DONE PROPERLY */}
      <section id="about" className="py-24 md:py-32 bg-[#fafaf8]" aria-label="About our approach">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight">
                Longevity Medicine, <span className="italic text-secondary">done properly.</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 max-w-2xl mx-auto">
                Most people know they should be healthier — but don't know where to start. We provide clear, doctor-led guidance to help you take control of your energy, performance, and long-term health.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
                Every plan is built around your unique biology, lifestyle and goals. No guesswork, no generic advice — just a clear path forward backed by evidence.
              </p>

              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-xl mx-auto">
                <p className="text-sm font-heading uppercase tracking-widest text-primary/50 mb-3">Initial Consultation</p>
                <p className="text-4xl font-serif text-primary mb-2">£50</p>
                <p className="text-muted-foreground text-sm mb-6">30-minute video consultation with a longevity doctor</p>
                <CalendlyButton
                  className="inline-flex items-center gap-3 px-8 py-4 bg-secondary text-primary font-heading text-sm font-bold uppercase tracking-wider rounded hover:bg-secondary/90 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 transition-all duration-300"
                  data-testid="button-consultation-cta"
                >
                  Book a Consultation
                  <ArrowRight size={16} aria-hidden="true" />
                </CalendlyButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AS FEATURED IN */}
      <section className="py-8 bg-white" aria-label="Press mentions">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <p className="text-xs font-heading font-medium uppercase tracking-widest text-primary/30 whitespace-nowrap">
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

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-white" aria-label="Why patients choose Thrive Doctor">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">
                Why Choose Us
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                Built for <span className="italic text-secondary">Results.</span>
              </h3>
            </div>
            <p className="max-w-md text-muted-foreground text-sm leading-relaxed font-medium">
              We combine clinical medicine with longevity science. No guesswork — just data, biology, and results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: Shield, 
                title: "Doctor-Led Care", 
                desc: "Every consultation is with a UK-trained medical doctor specialising in preventative and longevity medicine. Your plan is evidence-based."
              },
              { 
                icon: Activity, 
                title: "Data-Driven Insights", 
                desc: "Live glucose monitoring, VO₂ max testing, and metabolic analysis define your baseline. Your plan is based on your unique biology."
              },
              { 
                icon: Star, 
                title: "Fits Your Lifestyle", 
                desc: "Designed for busy schedules. Your plan runs quietly in the background, enhancing performance without adding friction."
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-[#fafaf8] rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 group"
              >
                <item.icon className="w-10 h-10 text-secondary mb-6 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} aria-hidden="true" />
                <h4 className="font-serif text-2xl text-primary mb-4">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT THE DOCTOR */}
      <section id="about-doctor" className="py-24 md:py-32 bg-[#fafaf8]" aria-label="Meet Dr. Gaurav Gupta">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <motion.div
              className="md:w-5/12 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl">
                <img src={doctorImg} alt="Dr. Gaurav Gupta, founder of Thrive Doctor" className="w-full aspect-[3/4] object-cover" />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/10 -z-10 rounded-full blur-3xl" aria-hidden="true" />
            </motion.div>

            <div className="md:w-7/12">
              <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">
                Meet Your Doctor
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary mb-6">Dr. Gaurav Gupta</h3>
              
              <div className="space-y-6 text-primary/80 text-lg leading-relaxed max-w-2xl">
                <p>
                  "Success has a biological cost. The habits that drive high performance often accelerate ageing by undermining metabolic health and cardiovascular resilience."
                </p>
                <p className="text-base text-muted-foreground">
                  Dr. Gaurav Gupta (MBBS, BMedSci Hons, MRCGP) identified this pattern across years in corporate medicine, A&E, and intensive care.
                </p>
                <p className="text-base text-muted-foreground">
                  Thrive Doctor was created to solve it. We don't just treat illness — we help you optimise your health to sustain peak performance for decades, not just years.
                </p>
              </div>

              <div className="mt-10 pt-10 border-t border-primary/10 flex gap-12">
                 <div>
                    <span className="block text-3xl font-serif text-primary">15+</span>
                    <span className="text-xs font-heading uppercase text-muted-foreground tracking-wider">Years Experience</span>
                 </div>
                 <div>
                    <span className="block text-3xl font-serif text-primary">UK</span>
                    <span className="text-xs font-heading uppercase text-muted-foreground tracking-wider">Trained</span>
                 </div>
                 <div>
                    <span className="block text-3xl font-serif text-primary">1:1</span>
                    <span className="text-xs font-heading uppercase text-muted-foreground tracking-wider">Personal Care</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH - FIVE PILLARS */}
      <section id="services" className="py-24 bg-[#1D5536] text-white" aria-label="Our approach — Five Pillars of Longevity">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">
                Our Approach
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif mb-2">Five Pillars of Longevity</h3>
              <p className="text-white/60 text-sm mt-4 max-w-lg">
                A structured, evidence-based approach covering every aspect of your long-term health.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Activity,
                title: "Metabolic Health",
                desc: "Stable glucose, better body composition, and reduced disease risk through continuous monitoring and personalised nutrition.",
              },
              {
                icon: Heart,
                title: "Heart Health",
                desc: "Lower your biological heart age with VO₂ max testing, advanced lipid analysis, and targeted cardiovascular protocols.",
              },
              {
                icon: Brain,
                title: "Brain & Mood",
                desc: "Optimise focus, stress resilience, and cognitive performance using neuroscience-based approaches.",
              },
              {
                icon: Moon,
                title: "Sleep & Recovery",
                desc: "Restructure your rest to boost growth hormone release, improve recovery, and sharpen daytime performance.",
              },
              {
                icon: Dumbbell,
                title: "Strength & Movement",
                desc: "Muscle is your longevity currency. Custom strength programmes to prevent age-related decline and maintain functional power.",
              },
            ].map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 group"
              >
                <pillar.icon className="w-10 h-10 mb-6 text-secondary group-hover:scale-110 transition-transform" strokeWidth={1.5} aria-hidden="true" />
                <h4 className="font-serif text-2xl mb-4 text-white">{pillar.title}</h4>
                <p className="leading-relaxed text-sm text-white/60">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <CalendlyButton
              className="inline-flex items-center gap-3 px-8 py-4 bg-secondary text-primary font-heading text-sm font-bold uppercase tracking-wider rounded hover:bg-white hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1D5536] transition-all duration-300"
              data-testid="button-pillars-book"
            >
              Book a Consultation <ArrowRight size={16} aria-hidden="true" />
            </CalendlyButton>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="py-24 bg-white" aria-label="What is included in the programme">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Programme Details</h2>
            <h3 className="text-4xl font-serif text-primary">What's Included</h3>
          </div>
          
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {[
              "Weekly or fortnightly video consultations",
              "Direct doctor support between sessions",
              "Comprehensive longevity assessment",
              "Personalised plan across all Five Pillars",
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
                className="flex items-start gap-4 p-5 bg-[#fafaf8] rounded-lg shadow-sm"
              >
                <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-primary font-sans">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-[#fafaf8]" aria-label="How the programme works">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">How It Works</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-primary">Your Path to Better Health</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Book & Assess",
                desc: "Start with a 30-minute consultation to discuss your goals, health history, and priorities."
              },
              {
                step: "2",
                title: "Get Your Plan",
                desc: "Receive your diagnostic kit and personalised longevity plan based on your unique biology."
              },
              {
                step: "3",
                title: "See Results",
                desc: "Ongoing support and regular reviews to track progress and refine your plan over time."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white rounded-xl p-8 shadow-sm text-center"
              >
                <div className="w-16 h-16 mx-auto bg-secondary/10 text-secondary rounded-full flex items-center justify-center mb-8 shadow-sm">
                   <span className="text-2xl font-serif font-bold">{item.step}</span>
                </div>
                <h4 className="font-serif text-2xl text-primary mb-4">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO TESTIMONIALS */}
      <section className="py-24 bg-white" aria-label="Video testimonials from patients">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Patient Stories</h2>
            <h3 className="text-4xl font-serif text-primary">See the Results for Yourself</h3>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Hear directly from our patients about their experience with Thrive Doctor.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: "Tremendous Progress in 30 Days",
                description: "A patient shares their transformation after just one month on the Thrive Doctor programme.",
                thumbnail: "bg-gradient-to-br from-[#1D5536] to-[#2a7a4f]"
              },
              {
                title: "London 2012 Olympian",
                description: "An Olympic athlete explains how longevity medicine has enhanced their training and recovery.",
                thumbnail: "bg-gradient-to-br from-[#1D5536] to-[#163f28]"
              }
            ].map((video, i) => (
              <motion.a
                key={i}
                href="#testimonials"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group block focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 rounded-xl"
                aria-label={`Watch video testimonial: ${video.title}`}
                data-testid={`link-video-testimonial-${i}`}
              >
                <div className={`aspect-video ${video.thumbnail} rounded-xl shadow-lg flex items-center justify-center relative overflow-hidden group-hover:shadow-xl transition-shadow duration-300`}>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="relative z-10 w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Play size={24} className="text-[#1D5536] ml-1" fill="currentColor" aria-hidden="true" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-white font-serif text-lg">{video.title}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">{video.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* TEXT TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-[#fafaf8]" aria-label="Patient testimonials">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Testimonials</h2>
            <h3 className="text-4xl font-serif text-primary">What Our Patients Say</h3>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Real stories from people who took control of their health.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "I stopped one medication I thought I'd be on for life... and I'm sharper than I've been in years.",
                author: "Aseem, 68",
                role: "Retired Professional"
              },
              {
                quote: "It was interesting being able to see my data in real time… it was very cool learning how to hack my metabolism.",
                author: "Sandeep, 42",
                role: "Product Lead, Tech"
              },
              {
                quote: "I was burning out… but now I'm stronger, feel calmer, and just feel like myself again.",
                author: "Natasha, 23",
                role: "Resident Doctor"
              },
              {
                quote: "I train daily so was shocked to find out I was pre-diabetic. I learnt exactly how to reverse it.",
                author: "James, 35",
                role: "Gym Owner"
              },
              {
                quote: "With my busy life I thought my declining health was inevitable. I'm now empowered with a trusted routine.",
                author: "Vinay, 34",
                role: "Finance Professional"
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
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="mb-6 text-secondary" aria-label="5 out of 5 stars">
                  {[1,2,3,4,5].map(s => <Star key={s} size={14} className="inline mr-1 fill-current" aria-hidden="true" />)}
                </div>
                
                <p className="font-serif text-lg text-primary italic mb-8 leading-relaxed" data-testid={`text-testimonial-quote-${i}`}>"{story.quote}"</p>
                
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#1D5536]/10 flex items-center justify-center text-primary font-serif font-bold text-sm" aria-hidden="true">
                    {story.author[0]}
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-primary" data-testid={`text-testimonial-author-${i}`}>{story.author}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{story.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-4 bg-white px-6 py-4 rounded-xl shadow-sm">
              <div className="flex -space-x-2" aria-hidden="true">
                {["A", "S", "N", "J", "V", "M"].map((initial, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-[#1D5536]/10 border-2 border-white flex items-center justify-center text-primary font-serif font-bold text-xs">
                    {initial}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-secondary" aria-label="5 out of 5 stars on Google">
                  {[1,2,3,4,5].map(s => <Star key={s} size={12} className="fill-current" aria-hidden="true" />)}
                </div>
                <p className="text-xs text-muted-foreground">5.0 from 9 Google reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* START YOUR LONGEVITY JOURNEY */}
      <section className="py-24 bg-white" aria-label="Start your longevity journey">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Get Started</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-primary">Start Your Longevity Journey</h3>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Choose the path that's right for you.</p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#fafaf8] rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-[#1D5536]/10 rounded-xl flex items-center justify-center mb-6">
                <FileText className="text-[#1D5536]" size={24} aria-hidden="true" />
              </div>
              <h4 className="font-serif text-2xl text-primary mb-3">Free Health Assessment</h4>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Complete our quick online assessment to understand your current health status and get personalised recommendations.
              </p>
              <a
                href="#booking"
                className="inline-flex items-center gap-2 text-[#1D5536] font-heading text-sm font-bold uppercase tracking-wider hover:text-secondary focus:outline-none focus:ring-2 focus:ring-secondary rounded transition-colors"
                data-testid="link-free-assessment"
              >
                Start Assessment <ArrowRight size={14} aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#1D5536] rounded-2xl p-8 md:p-10 shadow-lg text-white"
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <Shield className="text-secondary" size={24} aria-hidden="true" />
              </div>
              <h4 className="font-serif text-2xl text-white mb-3">Book a Consultation</h4>
              <p className="text-white/70 text-sm leading-relaxed mb-2">
                Speak directly with a longevity doctor. Discuss your goals, assess key risks, and get a clear plan of action.
              </p>
              <p className="text-secondary font-serif text-lg mb-6">From £50</p>
              <CalendlyButton
                className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-primary font-heading text-sm font-bold uppercase tracking-wider rounded hover:bg-white focus:outline-none focus:ring-2 focus:ring-white transition-all duration-300"
                data-testid="button-journey-book"
              >
                Book Now <ArrowRight size={14} aria-hidden="true" />
              </CalendlyButton>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 bg-[#fafaf8]" aria-label="Frequently asked questions">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Questions</h2>
            <h3 className="text-4xl font-serif text-primary">Frequently Asked Questions</h3>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "Who is this programme designed for?", a: "This programme is for anyone who wants measurable improvement in long-term health, energy, performance and disease risk. Whether you're a busy professional, athlete, or simply want to take control of your health, we can help." },
              { q: "What does a longevity doctor do?", a: "A longevity doctor specialises in preventative and performance medicine. They analyse your biology using glucose data, VO₂ max testing, biomarkers and sleep metrics to design an efficient, personalised plan for your long-term health." },
              { q: "What does a programme include?", a: "A typical three-month programme includes weekly or fortnightly video consultations, direct doctor support between sessions, a comprehensive longevity assessment, a personalised plan covering all Five Pillars, a diagnostic kit with live glucose monitors, VO₂ max assessments, sleep and recovery analysis, and optional biomarkers and genetic testing." },
              { q: "What results can I expect?", a: "Previous patients have seen more stable glucose and stronger metabolic control, improved blood pressure, reduction in medication reliance, higher VO₂ max, deeper sleep and faster recovery, lower stress and sharper focus, and gains in muscle mass and strength." },
              { q: "Is this safe if I have existing health conditions?", a: "Yes. We routinely support people managing diabetes, high blood pressure, high cholesterol and mood disorders. Our goal is to improve your underlying health so that medication use can often be safely reduced under medical guidance." },
              { q: "Can you work with my GP or other doctors?", a: "Yes. With your consent we can work with your existing healthcare team to create a joined-up plan. We complement rather than replace your other doctors." },
              { q: "What is the time commitment?", a: "Consultations are one hour each week or fortnight. Your plan is designed to fit around your life, adapting to work, travel and family commitments." },
              { q: "Why is the programme three months?", a: "Biology needs time to change. Three months allows us to collect meaningful data, make precise adjustments and ensure improvements are sustainable." },
              { q: "What happens after the three-month programme?", a: "You can join The Longevity Club for ongoing reviews — fortnightly, monthly or quarterly — to maintain progress and continue building on your results." },
              { q: "How is this different from wellness coaching?", a: "This is medical, not cosmetic. All consultations are with doctors using diagnostics, biomarkers, metabolic data, sleep analysis and VO₂ max assessments. Everything is measurable, evidence-based and designed to produce real health improvements." },
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-primary/5">
                <AccordionTrigger className="font-serif text-lg text-primary hover:text-secondary text-left py-6 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary rounded" data-testid={`button-faq-${i}`}>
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

      {/* CORPORATE WELLNESS SECTION */}
      <section id="corporate" className="py-24 bg-white" aria-label="Corporate wellness programmes">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Corporate Wellness</h2>
              <h3 className="text-4xl font-serif text-primary mb-6 leading-tight">
                Invest in Your <span className="italic text-secondary">Team's Health</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                High-performing organisations recognise that team health is a business asset. Our corporate programmes deliver longevity strategies for leadership teams, with measurable outcomes.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Longevity masterclasses for leadership teams",
                  "Health assessments and personalised plans",
                  "On-site and virtual delivery options",
                  "Measurable results through health tracking"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary">
                    <Check className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a 
                href="#booking" 
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white font-heading text-xs font-bold uppercase tracking-widest rounded hover:bg-secondary hover:text-primary focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 transition-colors"
                data-testid="link-corporate-enquiry"
              >
                Corporate Enquiry <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="relative">
              <div className="bg-[#fafaf8] rounded-2xl p-8 shadow-sm">
                <blockquote className="font-serif text-xl text-primary italic mb-6 leading-relaxed">
                  "We hosted Dr. Gupta and the Thrive Doctor team for a longevity masterclass — one of the most impactful events we've run. Several members joined the programme immediately."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#1D5536]/10 flex items-center justify-center text-primary font-serif font-bold" aria-hidden="true">
                    T
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-primary">Tom Forrest</p>
                    <p className="text-xs text-muted-foreground">Owner, Exclusive Fitness</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="py-16 bg-primary text-white" aria-label="Newsletter signup">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-serif text-3xl mb-4">Stay Informed</h3>
            <p className="text-white/70 mb-8 text-sm">
              Join our newsletter for health insights, performance tips, and invitations to events.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>

      {/* BOOKING / CTA SECTION */}
      <section id="booking" className="py-24 bg-[#fafaf8]" aria-label="Book a consultation">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-5/12 bg-[#1D5536] text-white p-10 md:p-12 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full text-sm text-white/90 mb-6">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" aria-hidden="true" />
                  Now Booking
                </span>
                
                <h3 className="font-serif text-3xl md:text-4xl mb-6 leading-tight">Book Your Consultation</h3>
                <p className="text-white/70 mb-8 text-sm leading-relaxed">
                  30-minute video consultation with a longevity doctor. We'll discuss your goals, assess key risks, and create a clear next step.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-heading font-bold uppercase text-secondary mb-2">Format</h4>
                    <p className="text-white/80 text-sm">Video Consultation<br/>London-Based Doctors</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-heading font-bold uppercase text-secondary mb-2">Price</h4>
                    <p className="text-white/80 text-sm">From £50</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-heading font-bold uppercase text-secondary mb-2">Response Time</h4>
                    <p className="text-white/80 text-sm">Within 24 Hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-7/12 bg-white">
              <div className="p-6 md:p-8 border-b border-primary/5">
                <p className="text-sm font-heading text-primary/60 uppercase tracking-widest mb-4">Choose a Time</p>
                <CalendlyEmbed url="https://calendly.com/thrivedoctor/longevitymasterplan" />
              </div>
              <div className="p-6 md:p-8 bg-[#fafaf8]">
                <p className="text-sm font-heading text-primary/60 uppercase tracking-widest mb-4 text-center">Or send us a message</p>
                <ConsultationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
