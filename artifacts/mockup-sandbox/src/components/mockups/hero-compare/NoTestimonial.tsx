import "./_group.css";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function NoTestimonial() {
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
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
