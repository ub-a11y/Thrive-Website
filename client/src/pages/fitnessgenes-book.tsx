import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Dna,
  Target,
  FlaskConical,
  Stethoscope,
  BookOpen,
  MessageCircle,
  Shield,
  ClipboardCheck,
  Search,
  ListOrdered,
  UserCheck,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import fgOfficeBg from "@assets/FG_Office_1776760832106.png";
import zoomDoctorConsult from "@assets/Zoom_Doctor_Consult_1776760832119.png";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.08 },
  }),
};

// Animated icon wrapper — continuous float + spring hover
function AnimatedIcon({
  children,
  delay = 0,
  restAnim = "float",
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  restAnim?: "float" | "pulse" | "breathe";
  style?: React.CSSProperties;
}) {
  const floatKF = { y: [0, -7, 0] };
  const pulseKF = { scale: [1, 1.1, 1] };
  const breatheKF = { scale: [1, 1.13, 1], opacity: [1, 0.82, 1] };

  const kf =
    restAnim === "pulse"
      ? pulseKF
      : restAnim === "breathe"
        ? breatheKF
        : floatKF;

  return (
    <motion.div
      className="w-11 h-11 flex items-center justify-center text-primary shrink-0"
      animate={kf}
      transition={{
        duration: restAnim === "pulse" ? 2.8 : 3.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      whileHover={{
        scale: 1.22,
        y: restAnim === "float" ? -6 : 0,
        rotate: -8,
        transition: { type: "spring", stiffness: 380, damping: 14 },
      }}
      style={{
        background:
          "linear-gradient(135deg, rgba(56,152,236,0.13) 0%, rgba(9,177,248,0.08) 100%)",
        borderRadius: "10px",
        cursor: "default",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

// Realistic diagonal DNA double helix with proper z-ordering
function RealisticDnaBackground() {
  const W = 1200,
    H = 420;
  const nTurns = 2.5;
  const period = 330;
  const amp = 100;
  const cy = H / 2;
  const helixW = nTurns * period;
  const sx = (W - helixW) / 2;
  const N = 320;

  const getY = (i: number, strand: 0 | 1): number => {
    const t = i / N;
    const theta = t * nTurns * 2 * Math.PI + (strand === 1 ? Math.PI : 0);
    return cy + amp * Math.sin(theta);
  };

  const getX = (i: number): number => sx + (i / N) * helixW;

  // Build full strand path strings
  const strandPath = (strand: 0 | 1): string => {
    const pts: string[] = [];
    for (let i = 0; i <= N; i++) {
      const x = getX(i);
      const y = getY(i, strand);
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  // Rungs: connect strands at regular intervals
  const nRungs = Math.round(nTurns * 9);
  const rungs = Array.from({ length: nRungs + 1 }, (_, ri) => {
    const t = ri / nRungs;
    const idx = Math.round(t * N);
    const x = getX(idx);
    const y1 = getY(idx, 0);
    const y2 = getY(idx, 1);
    const theta = t * nTurns * 2 * Math.PI;
    const cosAbs = Math.abs(Math.cos(theta));
    return { x, y1, y2, cosAbs, t, theta };
  });

  // Segment-based z-ordering: split into half-period segments
  const halfN = Math.floor(N / (nTurns * 2));
  const totalHalves = Math.ceil(nTurns * 2) + 1;
  const elements: React.ReactNode[] = [];

  for (let seg = 0; seg < totalHalves; seg++) {
    const startIdx = seg * halfN;
    const endIdx = Math.min((seg + 1) * halfN + 1, N);
    const midIdx = Math.round((startIdx + endIdx) / 2);
    const theta_mid = (midIdx / N) * nTurns * 2 * Math.PI;
    // When sin > 0, strand 0 is "above" (in front visually)
    const s0Front = Math.sin(theta_mid) >= 0;

    const segPath = (strand: 0 | 1): string => {
      const pts: string[] = [];
      for (let i = startIdx; i <= endIdx; i++) {
        const x = getX(i);
        const y = getY(i, strand);
        pts.push(
          `${i === startIdx ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`,
        );
      }
      return pts.join(" ");
    };

    const segRungs = rungs.filter((r) => {
      const idx = Math.round(r.t * N);
      return idx >= startIdx && idx <= endIdx;
    });

    const p0 = (
      <path
        key={`s0-${seg}`}
        d={segPath(0)}
        stroke="white"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        opacity={s0Front ? 0.78 : 0.28}
      />
    );
    const p1 = (
      <path
        key={`s1-${seg}`}
        d={segPath(1)}
        stroke="white"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        opacity={s0Front ? 0.28 : 0.78}
      />
    );
    const rungEls = segRungs.map((r, ri) => (
      <line
        key={`rung-${seg}-${ri}`}
        x1={r.x}
        y1={r.y1}
        x2={r.x}
        y2={r.y2}
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        opacity={r.cosAbs * 0.32}
      />
    ));

    if (s0Front) {
      elements.push(p1, ...rungEls, p0);
    } else {
      elements.push(p0, ...rungEls, p1);
    }
  }

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none"
      style={{
        transform: "rotate(-38deg) scale(1.65)",
        transformOrigin: "center",
      }}
    >
      {elements}
    </svg>
  );
}

export default function Home() {
  const calendlyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const scrollToBook = (e: React.MouseEvent) => {
    e.preventDefault();
    calendlyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const idealIfItems = [
    {
      icon: <ClipboardCheck className="w-4 h-4" />,
      text: "You've completed a FitnessGenes report and want help interpreting it properly",
      restAnim: "float" as const,
    },
    {
      icon: <Search className="w-4 h-4" />,
      text: "You're unsure which findings matter most",
      restAnim: "pulse" as const,
    },
    {
      icon: <ListOrdered className="w-4 h-4" />,
      text: "You want a doctor to help you turn your results into clear, personalised action",
      restAnim: "float" as const,
    },

  ];

  const consultationCards = [

    {
      icon: <Stethoscope className="w-5 h-5" />,
      title: "Focused Discussion",
      desc: "A dedicated space to ask questions and focus on what is most relevant to your goals, health, and next steps.",
      restAnim: "float" as const,
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Clear Priorities",
      desc: "Identify your highest-priority areas to focus on right now.",
      restAnim: "pulse" as const,
    },
    {
      icon: <FlaskConical className="w-5 h-5" />,
      title: "Targeted Strategies",
      desc: "Learn which training, nutrition, and recovery strategies are most relevant to you.",
      restAnim: "breathe" as const,
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Written Summary",
      desc: "Receive a short written summary from your doctor to refer back to.",
      restAnim: "pulse" as const,
    },

  ];

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-x-hidden"
      style={
        {
          ["--primary" as any]: "209 78% 57%",
          ["--primary-foreground" as any]: "0 0% 100%",
          ["--background" as any]: "0 0% 97%",
          ["--foreground" as any]: "222 22% 15%",
          ["--muted-foreground" as any]: "215 10% 43%",
          ["--border" as any]: "36 32% 79%",
          ["--card" as any]: "0 0% 97%",
        } as React.CSSProperties
      }
    >
      {/* Navigation */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b"
        style={{ backgroundColor: "rgba(255,255,255,0.92)", borderBottomColor: "#E4E4E4" }}
      >
        <div
          className="container mx-auto px-4 sm:px-6 flex items-center justify-between gap-3"
          style={{ height: "72px" }}
        >
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 shrink">
            <img
              src="/images/fitnessgenes-logo.jpg"
              alt="FitnessGenes"
              className="w-auto object-contain shrink-0 h-8 sm:h-11"
            />
            <div className="w-px shrink-0 h-6 sm:h-8" style={{ backgroundColor: "#D9D9D9" }} />
            <img
              src="/images/thrive-doctor-logo.png"
              alt="Thrive Doctor"
              className="w-auto object-contain shrink-0 h-7 sm:h-9"
            />
          </div>
          <Button
            onClick={scrollToBook}
            variant="default"
            className="px-3 sm:px-6 font-semibold text-xs sm:text-sm shrink-0 whitespace-nowrap"
            style={{ borderRadius: "4px" }}
          >
            Book Consultation
          </Button>
        </div>
      </nav>
      <main style={{ paddingTop: "72px" }}>
        {/* Hero */}
        <section className="relative px-4 sm:px-6 pt-14 sm:pt-20 pb-16 sm:pb-24 lg:pt-32 lg:pb-36 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={fgOfficeBg}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center"
              style={{ opacity: 0.32, filter: "saturate(0.85)" }}
            />
            <div
              className="absolute inset-0 z-10"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0.75) 100%)",
              }}
            />
          </div>
          <div className="container mx-auto relative z-10">
            <div className="max-w-3xl">
              <motion.h1
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="text-4xl md:text-6xl lg:text-7xl mb-5 sm:mb-6 text-foreground font-semibold"
              >You've done the test. Now turn your results into a clear, doctor-led plan.</motion.h1>
              <motion.p
                initial="hidden"
                animate="visible"
                custom={1}
                variants={fadeUp}
                className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-4 sm:mb-5 max-w-xl"
              >Your FitnessGenes report gives valuable insight. Now turn it into action.</motion.p>

              {/* CTA Card */}
              <motion.div
                initial="hidden"
                animate="visible"
                custom={2}
                variants={fadeUp}
                className="bg-white/90 backdrop-blur-sm border border-border max-w-sm w-full"
                style={{
                  borderRadius: "10px",
                  boxShadow: "0 2px 16px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.05)",
                  padding: "18px 22px 20px"
                }}
              >
                <div className="max-w-xs mx-auto">
                {/* Consultation info */}
                <div className="mb-4">
                  <div className="text-sm text-muted-foreground flex flex-col">
                    <span className="font-semibold text-foreground block leading-snug">
                      30-Minute Genetic Review with a Doctor for £75
                    </span>
                    <span className="mt-0.5"> Fully credited towards any further assessment or programme</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-border/50 mb-4" />

                {/* Your doctor will bullets */}
                <p className="text-xs font-bold text-foreground mb-3 tracking-wider">
                  Your doctor will
                </p>
                <div className="grid grid-cols-1 gap-2 mb-5">
                  {[
                    "Review your report ahead of consultation",
                    "Explain findings most relevant to you",
                    "Identify highest-priority next steps",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <motion.div
                        whileHover={{
                          scale: 1.25,
                          rotate: -10,
                          transition: { type: "spring", stiffness: 380, damping: 14 },
                        }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      </motion.div>
                      <span className="text-sm text-muted-foreground leading-tight">{item}</span>
                    </div>
                  ))}
                  </div>
                </div>
                <div className="pl-2">
                {/* Button */}
                  <Button
                    onClick={scrollToBook}
                    size="lg"
                    className="h-12 text-base w-[85%] sm:w-auto font-semibold px-6 mt-4 self-start mx-auto sm:mx-0 text-white border-0"
                    style={{ borderRadius: "5px", backgroundColor: "#3898EC" }}
                  >
                    Book Your Consultation
                  </Button>
                  </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Ideal If */}
        <section className="py-24 bg-card px-6 border-y border-border">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl mb-4">Doctor interpretation. Actionable next steps.</h2>

            </motion.div>
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="order-2 md:order-1 space-y-6">
                <h3 className="text-2xl mb-4">This is ideal if:</h3>
                <ul className="space-y-3">
                  {idealIfItems.map((item, i) => (
                    <motion.li
                      key={i}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.2 }}
                      custom={i}
                      variants={fadeUp}
                      className="flex items-start gap-4 bg-white p-4 border-l-4 border-l-primary border border-border"
                      style={{
                        borderRadius: "5px",
                        boxShadow: "0 2px 8px rgba(56,152,236,0.06)",
                      }}
                    >
                      <AnimatedIcon delay={i * 0.3} restAnim={item.restAnim}>
                        {item.icon}
                      </AnimatedIcon>
                      <span className="text-foreground text-sm font-medium leading-snug self-center">
                        {item.text}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                className="order-1 md:order-2 overflow-hidden shadow-2xl relative aspect-[4/5]"
                style={{ borderRadius: "8px" }}
              >
                <img
                  src={zoomDoctorConsult}
                  alt="Doctor consultation over video call"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* What You'll Get */}
        <section className="py-24 px-6 bg-background">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                className="md:w-1/3"
              >
                <h2 className="text-3xl md:text-4xl mb-6 sticky top-32">What you'll get in your 30-minute video consultation</h2>
              </motion.div>
              <div className="md:w-2/3 grid sm:grid-cols-2 gap-6">
                {consultationCards.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    custom={i % 2}
                    variants={fadeUp}
                    className="bg-white p-7 border border-border"
                    style={{
                      borderRadius: "8px",
                      boxShadow:
                        "0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
                      borderTop: "3px solid #3898EC",
                    }}
                  >
                    <AnimatedIcon
                      delay={i * 0.25}
                      restAnim={feature.restAnim}
                      style={{ marginBottom: "20px" }}
                    >
                      {feature.icon}
                    </AnimatedIcon>
                    <h4 className="text-base mb-2 text-foreground">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy — Realistic diagonal DNA helix */}
        <section
          className="py-32 px-6 text-center relative overflow-hidden"
          style={{ backgroundColor: "#4A97E2", color: "#FFFFFF" }}
        >
          <div className="absolute inset-0 z-0 opacity-[0.2]">
            <RealisticDnaBackground />
          </div>
          <div className="container mx-auto max-w-3xl relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <h2 className="text-3xl md:text-5xl mb-8 leading-tight">Genetics show tendencies - 
              not destiny.</h2>


            </motion.div>
          </div>
        </section>

        {/* Next Steps */}
        <section className="py-24 px-6 bg-card border-b border-border">
          <div className="container mx-auto max-w-4xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="bg-white p-8 md:p-12 border border-border"
              style={{
                borderRadius: "8px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
              }}
            >
              <h2 className="text-2xl md:text-3xl mb-6">
                If further support would be helpful
              </h2>
              <p className="text-muted-foreground mb-8 text-lg">
                For many people, this consultation provides enough clarity to move forward confidently. If further support would be helpful, your doctor may outline relevant next steps.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Deeper metabolic assessment",
                  "Continuous glucose monitoring",
                  "Cardiovascular or VO₂ max testing",
                  "Structured, doctor-led support",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 bg-card border border-border"
                    style={{
                      borderRadius: "6px",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                    }}
                  >
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: "#3898EC" }}
                    />
                    <span className="text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div
                className="p-6"
                style={{ borderRadius: "6px", backgroundColor: "#EEF5FC" }}
              >
                <div className="flex items-start gap-3">
                  <motion.div
                    whileHover={{
                      scale: 1.2,
                      rotate: -8,
                      transition: {
                        type: "spring",
                        stiffness: 380,
                        damping: 14,
                      },
                    }}
                  >
                    <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  </motion.div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      £75 credited towards any
                      further assessment or programme, if you choose to continue.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-6 bg-background">
          <div className="container mx-auto max-w-3xl">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="text-3xl md:text-4xl mb-12 text-center"
            >
              Frequently Asked Questions
            </motion.h2>
            <Accordion type="single" collapsible className="w-full">
              {[
                {
                  q: "Do I need to send my report in advance?",
                  a: "No. If you book using the same name and email address you used for FitnessGenes, your doctor will retrieve your report and review it ahead of your consultation.",
                },
                {
                  q: "Will this just repeat what’s already in my report?",
                  a: "No. The purpose of the consultation is interpretation, prioritisation, and practical next steps - not simply repeating information already in your report.",
                },
                {
                  q: "Is this suitable even if I already feel healthy and active?",
                  a: "Yes. Many people book because they want help deciding what matters most and how to use their results intelligently.",
                },
                {
                  q: "Is the £75 credited if I continue?",
                  a: "Yes. If you go on to any further Thrive Doctor assessment or programme, your £75 consultation fee is credited.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  custom={i}
                  variants={fadeUp}
                >
                  <AccordionItem value={`item-${i + 1}`}>
                    <AccordionTrigger className="text-left font-serif text-base font-bold">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Pre-Calendly CTA */}
        <section className="py-16 px-6 bg-card border-t border-border text-center">
          <div className="container mx-auto max-w-3xl">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
            >
              <h2 className="text-3xl md:text-4xl mb-4">
                Book your doctor-led FitnessGenes review.
              </h2>
              <p className="text-muted-foreground text-lg mb-4 max-w-2xl mx-auto">
                A 30-minute video consultation to give you clear priorities, personalised next steps, and greater confidence in what to do next.
              </p>
              <p className="text-sm text-muted-foreground">
                £75 credited towards any further assessment or programme, if you choose to continue.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Calendly */}
        <section
          ref={calendlyRef}
          id="book"
          className="px-6 pb-16 bg-background"
        >
          <div className="container mx-auto max-w-4xl">
            <div
              className="calendly-inline-widget w-full border border-border overflow-hidden"
              data-url="https://calendly.com/thrivedoctor/fitnessgenes?hide_event_type_details=1&hide_gdpr_banner=1"
              style={{
                minWidth: "320px",
                height: "700px",
                borderRadius: "8px",
                boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              }}
            />
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="py-12 px-6 bg-card border-t border-border text-center text-sm text-muted-foreground">
        <div className="container mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-5 flex-wrap justify-center">
            <img
              src="/images/fitnessgenes-logo.jpg"
              alt="FitnessGenes"
              className="w-auto object-contain opacity-80"
              style={{ height: "36px" }}
            />
              <span
                className="text-xs font-medium tracking-widest uppercase"
                style={{ color: "#7A7A7A" }}
              >
              in partnership with
            </span>
            <img
              src="/images/thrive-doctor-logo.png"
              alt="Thrive Doctor"
              className="w-auto object-contain opacity-80"
              style={{ height: "44px" }}
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
