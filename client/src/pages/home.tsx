import { Layout } from "@/components/layout";
import { motion } from "framer-motion";
import { ArrowRight, Star, Shield, Activity, Clock, Heart } from "lucide-react";
import heroBg from "@assets/generated_images/luxury_medical_concierge_hero_background.png";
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
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="w-full h-full"
          >
            <img
              src={heroBg}
              alt="Luxury Clinic"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Layered Overlays for Depth and Readability */}
          <div className="absolute inset-0 bg-primary/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-black/40" /> {/* Added black overlay for better text pop */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-90" />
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
                  Exclusive Concierge Medicine
                </span>
                <Star size={12} className="text-secondary fill-secondary" />
              </div>
            </motion.div>
            
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.05] text-white drop-shadow-2xl tracking-tight"
            >
              The Art of <br />
              <span className="text-secondary/90 italic font-light">Living Well.</span>
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl font-light text-white/80 max-w-2xl mx-auto leading-relaxed font-sans"
            >
              Your health is your ultimate asset. We curate a bespoke medical experience that blends world-class clinical precision with the grace of hospitality.
            </motion.p>

            <motion.div variants={fadeIn} className="pt-10 flex flex-col md:flex-row items-center justify-center gap-6">
              <a
                href="#contact"
                className="group relative px-10 py-4 bg-secondary text-primary font-heading text-xs font-bold uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,169,110,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Begin Membership <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </a>
              
              <a 
                href="#philosophy"
                className="text-white/80 hover:text-white font-heading text-xs uppercase tracking-widest border-b border-transparent hover:border-white/50 transition-all pb-1"
              >
                Discover Our Philosophy
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section id="philosophy" className="py-24 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none">
           <img src={textureBg} className="w-full h-full object-cover mix-blend-multiply" alt="texture" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Our Philosophy</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight">
                Healthcare designed around <span className="italic text-accent">you</span>, not the system.
              </h3>
              <p className="text-muted-foreground leading-loose text-lg mb-6">
                In a world of rushed appointments and standardized treatments, Thrive Doctor stands apart. We believe that true health is not merely the absence of disease, but the presence of vitality.
              </p>
              <p className="text-muted-foreground leading-loose text-lg">
                Our limited-clientele model ensures you have 24/7 access to your personal physician, comprehensive preventative strategies, and a health plan as unique as your DNA.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Clock, title: "Time", desc: "Unrushed, 90-minute consultations." },
                { icon: Shield, title: "Privacy", desc: "Discreet, confidential care." },
                { icon: Activity, title: "Precision", desc: "Data-driven health optimization." },
                { icon: Heart, title: "Empathy", desc: "A doctor who truly knows you." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 shadow-sm border border-secondary/20 hover:border-secondary transition-colors duration-300 hover:shadow-lg"
                >
                  <item.icon className="w-8 h-8 text-secondary mb-4" strokeWidth={1.5} />
                  <h4 className="font-serif text-xl text-primary mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Our Services</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-6">Curated Health Programmes</h3>
            <p className="text-white/60 leading-relaxed text-lg">
              From advanced diagnostics to longevity planning, our services are tailored to the high-performance lifestyle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "The Executive Annual",
                desc: "A comprehensive health audit designed for the busy professional. Includes advanced imaging, genomic screening, and a detailed 12-month roadmap.",
                price: "Membership Inclusive",
              },
              {
                title: "Longevity & Vitality",
                desc: "Cutting-edge bio-marker analysis and interventions aimed at extending healthspan. Optimization of sleep, nutrition, and hormones.",
                price: "Bespoke",
              },
              {
                title: "Global Care Access",
                desc: "Wherever you are in the world, we coordinate your care. From prescription delivery to specialist referrals in top international centers.",
                price: "24/7 Support",
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 p-10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <h4 className="font-serif text-3xl mb-4 text-white group-hover:text-secondary transition-colors">{service.title}</h4>
                <p className="text-white/60 leading-relaxed mb-8 min-h-[100px]">{service.desc}</p>
                <div className="flex justify-between items-center border-t border-white/10 pt-6">
                  <span className="text-xs font-heading font-bold uppercase tracking-widest text-secondary">{service.price}</span>
                  <ArrowRight className="text-white/40 group-hover:text-white transition-colors" size={18} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CREDENTIALS SECTION */}
      <section id="credentials" className="py-24 md:py-32 bg-[#F8F6F3]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <motion.div
              className="md:w-1/2 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative z-10">
                <img src={doctorImg} alt="Dr. Founder" className="w-full shadow-2xl rounded-sm" />
                <div className="absolute -bottom-10 -right-10 bg-white p-8 shadow-xl border-l-4 border-secondary hidden md:block max-w-xs">
                  <p className="font-serif italic text-xl text-primary leading-tight">
                    "Medicine is an art, and every patient is a unique masterpiece."
                  </p>
                </div>
              </div>
              <div className="absolute top-10 -left-10 w-full h-full border-2 border-secondary/30 z-0 hidden md:block" />
            </motion.div>

            <div className="md:w-1/2">
              <h2 className="text-sm font-heading font-bold text-secondary uppercase tracking-widest mb-4">Expertise</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-primary mb-8">World-Class Credentials</h3>
              <p className="text-muted-foreground leading-loose mb-8 text-lg">
                Led by Dr. Alistair Thorne, formerly of The Mayo Clinic and Harley Street. Board Certified in Internal Medicine and a Fellow of the Royal College of Physicians.
              </p>
              
              <ul className="space-y-6">
                {[
                  "Fellow of the Royal College of Physicians (FRCP)",
                  "Board Certified in Internal Medicine",
                  "Over 15 Years of Concierge Experience",
                  "Featured in Vogue, Tatler, and The Lancet"
                ].map((cred, i) => (
                  <li key={i} className="flex items-center gap-4 text-primary font-medium">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary/20 text-secondary">
                      <Star size={14} fill="currentColor" />
                    </span>
                    {cred}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
             <img src={textureBg} className="w-full h-full object-cover" alt="texture background" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-5/12 bg-secondary/10 p-12 flex flex-col justify-between border-r border-secondary/10">
              <div>
                <h3 className="font-serif text-3xl text-primary mb-6">Contact Us</h3>
                <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                  We are currently accepting new patients by application only. Please enquire to schedule a discovery call.
                </p>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase text-secondary mb-2">Location</h4>
                    <p className="text-primary text-sm">100 Harley Street<br/>London, W1G 9LL</p>
                  </div>
                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase text-secondary mb-2">Direct Line</h4>
                    <p className="text-primary text-sm">+44 (0) 20 7123 4567</p>
                  </div>
                </div>
              </div>
              <div className="mt-12">
                <p className="font-serif italic text-primary/60">"Your greatest asset is your health."</p>
              </div>
            </div>

            <div className="md:w-7/12 p-12 bg-white">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">First Name</label>
                    <input type="text" className="w-full border-b border-primary/20 py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary" placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">Last Name</label>
                    <input type="text" className="w-full border-b border-primary/20 py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary" placeholder="Doe" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">Email Address</label>
                  <input type="email" className="w-full border-b border-primary/20 py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary" placeholder="jane@example.com" />
                </div>

                <div className="space-y-2">
                   <label className="text-xs font-heading font-bold uppercase tracking-widest text-primary/60">Interest</label>
                   <select className="w-full border-b border-primary/20 py-2 focus:outline-none focus:border-secondary transition-colors bg-transparent font-serif text-primary">
                     <option>Membership Application</option>
                     <option>Executive Physical</option>
                     <option>Other Inquiry</option>
                   </select>
                </div>

                <div className="pt-6">
                  <button className="w-full bg-primary text-white py-4 font-heading text-xs font-bold uppercase tracking-widest hover:bg-primary/90 transition-all duration-300">
                    Request Consultation
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
