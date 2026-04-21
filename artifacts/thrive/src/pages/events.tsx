import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { SafeImage } from "@/components/safe-image";
import evtCoachesCongress from "@assets/Coaches_Congress_optimized.webp";
import evtSolCampbell from "@assets/Sol_Campbell_optimized.webp";
import evtJonnyWilkinson from "@assets/Jonny_Wilkinson_optimized.webp";
import evtIndustryInterview from "@assets/Industry_Interview_optimized.webp";
import evtHealthOptSummit from "@assets/Health_Optimisation_Summit_1773674436095.jpg";
import evtCWagett from "@assets/C_Wagett_optimized.webp";
import evtCanterbury from "@assets/Canterbury_optimized.webp";
import evtOmLife from "@assets/OmLife_optimized.webp";
import evtChislehurst from "@assets/Chislehurst_optimized.webp";

const events = [
  {
    title: "Coaches Congress at Twickenham Stadium",
    description: "A keynote on the rise of the Longevity Hub and the growing role of doctor-led care in elite fitness environments.",
    image: evtCoachesCongress,
  },
  {
    title: "In Conversation with Sol Campbell",
    description: "A long-form discussion on longevity, resilience, and sustaining high performance over time.",
    image: evtSolCampbell,
  },
  {
    title: "A Conversation with Jonny Wilkinson",
    description: "A discussion on sustaining elite performance over time without sacrificing long-term health.",
    image: evtJonnyWilkinson,
  },
  {
    title: "Health Optimisation Summit – London",
    description: "The Thrive Doctor medical team engaging with leaders in longevity, performance and preventative medicine.",
    image: evtHealthOptSummit,
  },
  {
    title: "Industry Interview: The Future of Gym-Based Healthcare",
    description: "Exploring how fitness environments can evolve into more complete, prevention-led health settings.",
    image: evtIndustryInterview,
  },
  {
    title: "In Conversation with Third Space CEO C. Waggett",
    description: "Discussing the growing relationship between premium fitness, prevention, and doctor-led longevity care.",
    image: evtCWagett,
  },
  {
    title: "Exclusive Fitness Masterclass, Canterbury",
    description: "A live session on the 5 Pillars of Longevity for a boutique studio audience in Canterbury.",
    image: evtCanterbury,
  },
  {
    title: "OmLife Longevity Event, Islington",
    description: "A private event for professionals, centred on longevity, prevention, and time-efficient health strategies.",
    image: evtOmLife,
  },
  {
    title: "Chislehurst Society: Longevity & Ageing Well",
    description: "A live masterclass for Chislehurst Society members on ageing well and how to add quality years.",
    image: evtChislehurst,
  },
];

export default function Events() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <PageHead
        title="Speaking & Events"
        description="Keynotes, panels, and masterclasses by Thrive Doctor on longevity medicine, preventative health, and human performance across the UK."
      />
      <section className="pt-32 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-events-page">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] hover:text-[#C9A96E] transition-colors mb-8"
              data-testid="link-back-home"
            >
              <ArrowLeft size={14} aria-hidden="true" /> Back to Home
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-20 text-center"
          >
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">
              Speaking & Events
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-[#1D5536] mb-6">
              Where We've Spoken
            </h1>
            <p className="text-gray-500 font-light max-w-lg mx-auto">
              Keynotes, panels and masterclasses on longevity medicine, preventative health and human performance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {events.map((event, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
                className="bg-white border border-gray-200 rounded-xl overflow-hidden group"
                data-testid={`card-event-${i}`}
              >
                <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                  <SafeImage
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-serif text-xl md:text-2xl text-[#1D5536] mb-3 leading-tight">
                    {event.title}
                  </h3>
                  <p className="text-gray-500 font-light text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
