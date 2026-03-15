import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowLeft, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const events = [
  {
    title: "Coaches Congress at Twickenham Stadium",
    description: "A keynote on the rise of the Longevity Hub and the growing role of doctor-led care in elite fitness environments.",
  },
  {
    title: "In Conversation with Sol Campbell",
    description: "A long-form discussion on longevity, resilience, and sustaining high performance over time.",
  },
  {
    title: "A Conversation with Jonny Wilkinson",
    description: "A discussion on sustaining elite performance over time without sacrificing long-term health.",
  },
  {
    title: "Industry Interview: The Future of Gym-Based Healthcare",
    description: "Exploring how fitness environments can evolve into more complete, prevention-led health settings.",
  },
  {
    title: "In Conversation with Third Space CEO C. Waggett",
    description: "Discussing the growing relationship between premium fitness, prevention, and doctor-led longevity care.",
  },
  {
    title: "Exclusive Fitness Masterclass, Canterbury",
    description: "A live session on the 5 Pillars of Longevity for a boutique studio audience in Canterbury.",
  },
  {
    title: "OmLife Longevity Event, Islington",
    description: "A private event for professionals, centred on longevity, prevention, and time-efficient health strategies.",
  },
  {
    title: "Chislehurst Society: Longevity & Ageing Well",
    description: "A live masterclass for Chislehurst Society members on ageing well and how to add quality years.",
  },
];

export default function Events() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <section className="pt-40 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-events-page">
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
              Events & Speaking
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-[#1D5536] mb-6">
              Where We've Spoken
            </h1>
            <p className="text-gray-500 font-light max-w-lg mx-auto">
              Keynotes, panels, and masterclasses on longevity medicine, preventative health, and high-performance living.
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
                <div className="aspect-[16/9] bg-gradient-to-br from-[#1D5536] to-[#163f28] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZykiLz48L3N2Zz4=')] opacity-50" />
                  <Calendar className="text-[#C9A96E]/30 group-hover:text-[#C9A96E]/50 transition-colors duration-500" size={48} strokeWidth={1} />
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
