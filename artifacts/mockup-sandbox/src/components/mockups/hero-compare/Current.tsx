import "./_group.css";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function SharpStar({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5l3.09 6.26L22 8.93l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 1.5z" />
    </svg>
  );
}

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function Current() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] font-['Inter'] overflow-x-hidden">
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12">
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
                <span className="font-['Montserrat'] text-[10px] uppercase tracking-[0.3em] text-[#1D5536]/90">
                  UK-trained doctors based in London
                </span>
              </motion.div>

              <motion.h1
                variants={fadeIn}
                className="font-['Cormorant_Garamond'] text-6xl md:text-8xl lg:text-[110px] leading-[0.85] tracking-[-0.02em] text-[#1D5536] mb-10"
              >
                Longevity<br />
                <span className="italic font-light text-[#C9A96E] ml-12 md:ml-24">Medicine</span>
              </motion.h1>

              <motion.div variants={fadeIn} className="ml-12 md:ml-24 max-w-lg">
                <p className="text-lg text-gray-600 font-light leading-relaxed mb-4">
                  A personalised, doctor-led plan to identify risks early and optimise your health and performance.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-8">
                  <span className="group w-full sm:w-auto relative px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] overflow-hidden inline-flex items-center justify-center gap-3 cursor-pointer hover:bg-[#163f28] transition-colors duration-300">
                    Initial Consultation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="px-8 py-4 text-[#1D5536] font-['Montserrat'] text-[11px] uppercase tracking-[0.2em] border border-[#1D5536] hover:bg-[#1D5536] hover:text-[#F9F8F6] transition-all duration-300 inline-flex items-center justify-center gap-3 cursor-pointer">
                    Begin Assessment
                  </span>
                </div>

                <p className="font-['Cormorant_Garamond'] text-lg italic text-[#1D5536]/80">
                  One dedicated doctor. Total clarity.
                </p>
              </motion.div>
            </motion.div>

            <motion.div
              className="lg:col-span-5 relative mt-12 lg:mt-0"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto overflow-hidden shadow-2xl bg-gray-100">
                <img
                  src="/__mockup/images/editorial-hero.webp"
                  alt="Luxury Medical Consultation Space"
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-[#1D5536]/10 mix-blend-multiply"></div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="absolute -bottom-6 -left-4 md:-left-12 bg-white p-6 md:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.08)] max-w-[280px] border border-gray-100"
              >
                <div className="flex gap-1.5 mb-3 text-[#C9A96E]">
                  {[...Array(5)].map((_, i) => <SharpStar key={i} size={14} className="text-[#C9A96E]" />)}
                </div>
                <p className="font-['Cormorant_Garamond'] italic text-xl text-[#1A1A1A] mb-4 leading-snug">
                  "It's completely different when a doctor takes you through your charts."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-[1px] bg-[#1D5536]"></div>
                  <p className="font-['Montserrat'] text-[9px] uppercase tracking-widest text-gray-500">Jack, London 2012 Olympian</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
