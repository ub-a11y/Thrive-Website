import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { ConsultationForm } from "@/components/consultation-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { motion, AnimatePresence } from "framer-motion";
import { SafeImage } from "@/components/safe-image";
import {
  ArrowRight,
  Activity,
  Heart,
  Brain,
  Moon,
  Dumbbell,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  HeartPulse,
  Search,
  TrendingUp,
  Mail,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState, useRef, useEffect, useCallback } from "react";
import { useInView } from "framer-motion";

interface DragInfo {
  offset: { x: number };
  velocity: { x: number };
}
import heroImg from "@assets/editorial-hero.webp";
import doctorImg from "@assets/Medical_Director_Picture_optimized.webp";
import russellThumb from "@assets/Russell_thumbnail_optimized.webp";
import jackieThumb from "@assets/JACKIE_THUMBNAIL_optimized.webp";
import olympianThumb from "@assets/OLYMPIAN_THUMBNAIL_optimized.webp";
import vivoLogo from "@assets/vivobarefoot_optimized.webp";
import sunlightenLogo from "@assets/Sunlighten_optimized.webp";
import eleyLogo from "@assets/Eley_Fitness_optimized.webp";
import exclusiveLogo from "@assets/exclusive_naked_1773682995558.png";
import clubKingswoodLogo from "@assets/club_kingswood_optimized.webp";
import evtCoachesCongress from "@assets/Coaches_Congress_optimized.webp";
import evtSolCampbell from "@assets/Sol_Campbell_optimized.webp";
import evtJonnyWilkinson from "@assets/Jonny_Wilkinson_optimized.webp";
import evtChislehurst from "@assets/Chislehurst_optimized.webp";

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const whoWeWorkWith = [
  {
    title: "You're busy and want to protect your long-term health",
    description: "Without compromising your performance, time or lifestyle.",
    icon: "Briefcase",
  },
  {
    title: "Your weight, blood pressure, or blood sugar is rising",
    description: "Address cardiometabolic risk before it becomes harder to reverse.",
    icon: "TrendingUp",
  },
  {
    title: "You have a family history you want to act on",
    description: "Manage inherited risks such as heart disease or diabetes early.",
    icon: "HeartPulse",
  },
  {
    title: "You want clear insight into your health",
    description: "With objective data and personalised medical guidance.",
    icon: "Search",
  },
];

const videoTestimonials = [
  {
    title: "Russell C, 58",
    description: "Reduced his blood sugar by 25% and was able to stop two medications within 30 days.",
    video: "/RUSSELL_TESTIMONIAL.mp4",
    poster: russellThumb,
  },
  {
    title: "Jack O, Olympic Athlete",
    description: "Identified several simple changes that improved performance and recovery.",
    video: "/OLYMPIAN_TESTIMONIAL.mp4",
    poster: olympianThumb,
  },
  {
    title: "Jackie C, 78",
    description: "Now walking 9 miles regularly, including hills.",
    video: "/JACKIE_TESTIMONIAL.mp4",
    poster: jackieThumb,
  },
];

const partnerLogos = [
  { name: "Vivobarefoot", src: vivoLogo },
  { name: "Sunlighten", src: sunlightenLogo },
  { name: "Club Kingswood", src: clubKingswoodLogo },
  { name: "Exclusive Fitness", src: exclusiveLogo },
  { name: "Eley Fitness", src: eleyLogo },
];

const googleReviews = [
  {
    name: "C2 Consultancy",
    quote: "The most valuable part was the time he gave us to carefully run through the data and explain the insights from the monitor.",
  },
  {
    name: "James Stott",
    quote: "The data revealed significant glucose and insulin spikes driven by a combination of diet, stress, and snacking.",
  },
  {
    name: "Jack Oliver",
    quote: "He explained the easy changes I can make for positive impacts while not feeling like I have to restrict myself in any major way.",
  },
  {
    name: "Danielle Peters",
    quote: "It was good to see where my numbers sat in relation to 'at risk categories' and simple changes I can make.",
  },
  {
    name: "Ed Eley",
    quote: "Friendly, informative and approachable… an all round great experience and really beneficial.",
  },
];

const pillars = [
  { icon: Activity, title: "Metabolic Health", desc: "Improve blood sugar control and metabolic flexibility through continuous glucose monitoring, personalised nutrition, and expert medical oversight." },
  { icon: Heart, title: "Heart Health", desc: "Improve aerobic fitness and reduce cardiovascular risk through VO₂ max assessments and targeted medical guidance." },
  { icon: Dumbbell, title: "Strength & Muscle", desc: "Build and maintain strength, muscle and physical resilience to support long-term health, mobility and independence." },
  { icon: Moon, title: "Sleep & Recovery", desc: "Improve sleep quality, recovery and daytime energy by optimising rest and circadian rhythm." },
  { icon: Brain, title: "Brain & Mood", desc: "Improve focus, mood and cognitive performance by addressing stress physiology and neurological health." },
];

const homepageFaqs = [
  {
    q: "Do I need to live in London?",
    a: "No. While Thrive Doctor is based in London, the programme is delivered remotely across the UK through video consultations, doctor support, and home-delivered testing. Living in London is not necessary.",
  },
  {
    q: "What does a longevity doctor do?",
    a: "A longevity doctor specialises in preventative and performance medicine. We use glucose data, VO₂ max testing, biomarkers, sleep analysis, and clinical review to identify your biggest levers, improve long-term health, and support you between consultations.",
  },
  {
    q: "What does a programme include?",
    a: "This is a bespoke service. A typical three-month programme includes weekly or fortnightly video consultations, direct doctor support between sessions, a comprehensive longevity assessment, a personalised plan covering all Five Pillars, continuous glucose monitoring, VO₂ max assessments, sleep and recovery analysis, and optional biomarkers and genetic testing.",
  },
  {
    q: "Is this safe if I have existing health conditions?",
    a: "Yes. We routinely support individuals managing diabetes, hypertension, high cholesterol, and mood-related conditions. All recommendations are personalised, clinically monitored, and designed around your health history, current medication, and wider medical context.",
  },
  {
    q: "Can you work with my GP or other doctors?",
    a: "Yes. With your consent, we can work alongside your GP, specialist, or wider healthcare team to create a more unified plan for your long-term health. We do not replace them. We focus on proactive, preventative, and performance medicine.",
  },
  {
    q: "How is this different from wellness coaching?",
    a: "This is medical, not cosmetic. All consultations are with doctors using diagnostics, biomarkers, metabolic data, sleep analysis, and VO₂ max assessments. Everything is measurable, evidence-based, and designed to produce meaningful improvements in healthspan.",
  },
  {
    q: "What happens after the three-month programme?",
    a: "Most clients move into an ongoing review phase with monthly or quarterly follow-up. This helps maintain progress, refine the plan, and strengthen long-term results.",
  },
];

const homepageEvents = [
  {
    title: "Coaches Congress at Twickenham Stadium",
    description: "A keynote on the rise of the Longevity Hub and doctor-led care in elite fitness.",
    image: evtCoachesCongress,
  },
  {
    title: "In Conversation with Sol Campbell",
    description: "A discussion on longevity, resilience, and sustaining high performance over time.",
    image: evtSolCampbell,
  },
  {
    title: "A Conversation with Jonny Wilkinson",
    description: "Discussing how to sustain elite performance without sacrificing long-term health.",
    image: evtJonnyWilkinson,
  },
  {
    title: "Chislehurst Society: Longevity & Ageing Well",
    description: "A live masterclass on ageing well and how to add quality years.",
    image: evtChislehurst,
  },
];

function SharpStar({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 1.5l3.09 6.26L22 8.93l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 1.5z" />
    </svg>
  );
}

function VideoCard({ video, index }: { video: typeof videoTestimonials[number]; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        if (videoRef.current.muted) {
          videoRef.current.currentTime = 0;
          videoRef.current.muted = false;
        }
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (vid && vid.duration) {
      setProgress((vid.currentTime / vid.duration) * 100);
    }
  };

  return (
    <div
      className="group cursor-pointer"
      onClick={handlePlay}
      data-testid={`video-testimonial-${index}`}
    >
      <div className="aspect-[9/16] overflow-hidden bg-black relative">
        <video
          ref={videoRef}
          playsInline
          preload={index === 0 ? "metadata" : "none"}
          poster={video.poster}
          className="w-full h-full object-cover"
          data-testid={`video-player-${index}`}
          onEnded={() => { setIsPlaying(false); setProgress(0); }}
          onTimeUpdate={handleTimeUpdate}
        >
          <source src={video.video} type="video/mp4" />
        </video>
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-[#C9A96E] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-[#0F2E1E] ml-1" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        )}
        <div
          className={`absolute bottom-0 left-0 right-0 h-[3px] bg-black/30 transition-opacity duration-300 ${isPlaying ? "opacity-100" : "opacity-0"}`}
          data-testid={`video-progress-track-${index}`}
        >
          <div
            className="h-full bg-[#C9A96E] transition-[width] duration-200 ease-linear"
            style={{ width: `${progress}%` }}
            data-testid={`video-progress-bar-${index}`}
          />
        </div>
      </div>
      <div className="pt-4 pb-2 text-center">
        <p className="font-serif text-xl text-[#F9F8F6]">
          {video.title}
        </p>
        <p className="mt-2 text-sm text-[#C9A96E]/80 font-light tracking-wide leading-relaxed">
          {video.description}
        </p>
      </div>
    </div>
  );
}

function VideoTestimonialsSection() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">
          Patient Stories
        </span>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F9F8F6]">
          Hear from Our Patients
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="hidden md:grid grid-cols-3 gap-8">
          {videoTestimonials.map((video, i) => (
            <VideoCard key={i} video={video} index={i} />
          ))}
        </div>

        <div className="md:hidden">
          <MobileVideoCarousel />
        </div>
      </motion.div>
    </>
  );
}

function MobileVideoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [mobileProgress, setMobileProgress] = useState<number[]>(() => videoTestimonials.map(() => 0));
  const isUserPausedRef = useRef(false);
  const isInViewRef = useRef(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const hasUserInteractedRef = useRef(false);

  const pendingAutoPlayRef = useRef<number | null>(null);

  const autoPlayVideo = useCallback((index: number) => {
    const vid = videoRefs.current[index];
    if (!vid) return;
    setMobileProgress(prev => { const next = [...prev]; next[index] = 0; return next; });
    vid.currentTime = 0;
    vid.muted = !hasUserInteractedRef.current;
    vid.play().then(() => setPlayingIndex(index)).catch(() => {
      vid.muted = true;
      vid.play().then(() => setPlayingIndex(index)).catch(() => {});
    });
  }, []);

  const goTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(index, videoTestimonials.length - 1));
    videoRefs.current.forEach((v, i) => {
      if (v && i !== clamped) {
        v.pause();
        v.currentTime = 0;
      }
    });
    setPlayingIndex(null);
    setMobileProgress(prev => prev.map((_, i) => i === clamped ? prev[i] : 0));
    isUserPausedRef.current = false;
    pendingAutoPlayRef.current = isInViewRef.current ? clamped : null;
    setCurrentIndex(clamped);
  }, []);

  useEffect(() => {
    if (pendingAutoPlayRef.current !== null && pendingAutoPlayRef.current === currentIndex) {
      const idx = pendingAutoPlayRef.current;
      pendingAutoPlayRef.current = null;
      autoPlayVideo(idx);
    }
  }, [currentIndex, autoPlayVideo]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !isUserPausedRef.current) {
          autoPlayVideo(currentIndex);
        } else if (!entry.isIntersecting) {
          videoRefs.current.forEach((v) => v?.pause());
          setPlayingIndex(null);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [currentIndex, autoPlayVideo]);

  const handleCardTap = (index: number) => {
    hasUserInteractedRef.current = true;
    if (index !== currentIndex) {
      goTo(index);
      return;
    }
    const vid = videoRefs.current[index];
    if (vid) {
      if (playingIndex === index && !vid.muted) {
        vid.pause();
        setPlayingIndex(null);
        isUserPausedRef.current = true;
      } else {
        isUserPausedRef.current = false;
        if (vid.muted) {
          vid.currentTime = 0;
        }
        vid.muted = false;
        vid.play().catch(() => {});
        setPlayingIndex(index);
      }
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: DragInfo) => {
    hasUserInteractedRef.current = true;
    const swipe = info.offset.x + info.velocity.x * 0.5;
    if (swipe < -50 && currentIndex < videoTestimonials.length - 1) {
      goTo(currentIndex + 1);
    } else if (swipe > 50 && currentIndex > 0) {
      goTo(currentIndex - 1);
    }
  };

  return (
    <div className="relative" ref={sectionRef}>
      <div className="overflow-hidden" ref={containerRef}>
        <motion.div
          className="flex"
          animate={{
            x: `calc(-${currentIndex * 60}% + 20%)`,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
        >
          {videoTestimonials.map((video, i) => (
            <div
              key={i}
              className={`flex-shrink-0 w-[60%] px-2 transition-all duration-500 ${
                i === currentIndex ? "opacity-100 scale-100" : "opacity-40 scale-95"
              }`}
              onClick={() => handleCardTap(i)}
            >
              <div className="aspect-[9/16] overflow-hidden bg-black relative">
                <video
                  ref={(el) => { videoRefs.current[i] = el; }}
                  playsInline
                  muted
                  preload={i === 0 ? "metadata" : "none"}
                  poster={video.poster}
                  className="w-full h-full object-cover"
                  data-testid={`video-player-mobile-${i}`}
                  onEnded={() => { setPlayingIndex(null); setMobileProgress(prev => { const next = [...prev]; next[i] = 0; return next; }); }}
                  onTimeUpdate={() => {
                    const vid = videoRefs.current[i];
                    if (vid && vid.duration) {
                      setMobileProgress(prev => { const next = [...prev]; next[i] = (vid.currentTime / vid.duration) * 100; return next; });
                    }
                  }}
                >
                  <source src={video.video} type="video/mp4" />
                </video>
                {playingIndex !== i && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#C9A96E] flex items-center justify-center shadow-lg">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-[#0F2E1E] ml-0.5" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                )}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-[3px] bg-black/30 transition-opacity duration-300 ${playingIndex === i ? "opacity-100" : "opacity-0"}`}
                  data-testid={`video-progress-track-mobile-${i}`}
                >
                  <div
                    className="h-full bg-[#C9A96E] transition-[width] duration-200 ease-linear"
                    style={{ width: `${mobileProgress[i] || 0}%` }}
                    data-testid={`video-progress-bar-mobile-${i}`}
                  />
                </div>
              </div>
              <div className="pt-3 pb-1 text-center">
                <p className="font-serif text-lg text-[#F9F8F6]">{video.title}</p>
                <p className="mt-1 text-xs text-[#C9A96E] font-light">{video.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

    </div>
  );
}

function GoogleReviewsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const setWidthRef = useRef(0);
  const isAnimatingArrow = useRef(false);
  const snapAnimFrameRef = useRef<number>(0);
  const cachedCardWidthRef = useRef(0);
  const [dynamicCardWidth, setDynamicCardWidth] = useState<number | null>(null);

  const computeCardWidth = useCallback(() => {
    if (!containerRef.current) return;
    const isMd = window.innerWidth >= 768;
    if (isMd) {
      const containerW = containerRef.current.getBoundingClientRect().width;
      const gap = 24;
      const w = (containerW - gap * 2) / 3;
      setDynamicCardWidth(w);
    } else {
      setDynamicCardWidth(null);
    }
  }, []);

  const tripled = [...googleReviews, ...googleReviews, ...googleReviews];

  const measureSetWidth = useCallback(() => {
    if (!scrollRef.current) return 0;
    const children = Array.from(scrollRef.current.children);
    const count = googleReviews.length;
    if (children.length < count) return 0;
    const first = children[0].getBoundingClientRect();
    const last = children[count - 1].getBoundingClientRect();
    const gap = 24;
    setWidthRef.current = last.right - first.left + gap;
    return setWidthRef.current;
  }, []);

  const getCardWidth = useCallback(() => {
    if (!scrollRef.current) return 0;
    const firstChild = scrollRef.current.children[0] as HTMLElement;
    if (!firstChild) return 0;
    const w = firstChild.getBoundingClientRect().width + 24;
    cachedCardWidthRef.current = w;
    return w;
  }, []);

  const wrapOffset = useCallback((val: number) => {
    const setW = setWidthRef.current;
    if (setW <= 0) return val;
    let wrapped = val % setW;
    if (wrapped > 0) wrapped -= setW;
    return wrapped;
  }, []);

  const applyTransform = useCallback((val: number) => {
    if (scrollRef.current) {
      scrollRef.current.style.transform = `translate3d(${val}px, 0, 0)`;
    }
  }, []);

  const snapToNearest = useCallback((offset: number) => {
    const cardW = cachedCardWidthRef.current || getCardWidth();
    if (cardW <= 0) return offset;
    return Math.round(offset / cardW) * cardW;
  }, [getCardWidth]);

  const cancelSnapAnimation = useCallback(() => {
    if (snapAnimFrameRef.current) {
      cancelAnimationFrame(snapAnimFrameRef.current);
      snapAnimFrameRef.current = 0;
    }
    isAnimatingArrow.current = false;
  }, []);

  const smoothAnimateTo = useCallback((target: number, duration: number, onDone?: () => void) => {
    cancelSnapAnimation();
    isAnimatingArrow.current = true;

    const startOffset = offsetRef.current;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      const currentRaw = startOffset + (target - startOffset) * eased;
      offsetRef.current = wrapOffset(currentRaw);
      applyTransform(offsetRef.current);

      if (progress < 1) {
        snapAnimFrameRef.current = requestAnimationFrame(animate);
      } else {
        offsetRef.current = wrapOffset(target);
        applyTransform(offsetRef.current);
        isAnimatingArrow.current = false;
        snapAnimFrameRef.current = 0;
        onDone?.();
      }
    };

    snapAnimFrameRef.current = requestAnimationFrame(animate);
  }, [wrapOffset, applyTransform, cancelSnapAnimation]);

  const stopDrag = useCallback(() => {
    isDragging.current = false;
    const snapped = snapToNearest(offsetRef.current);
    smoothAnimateTo(snapped, 300);
  }, [snapToNearest, smoothAnimateTo]);

  const smoothScrollByCard = useCallback((direction: 1 | -1) => {
    if (isAnimatingArrow.current) return;
    const cardW = cachedCardWidthRef.current || getCardWidth();
    if (cardW <= 0) return;

    const snappedStart = snapToNearest(offsetRef.current);
    const rawTarget = snappedStart + cardW * direction;
    smoothAnimateTo(rawTarget, 400);
  }, [getCardWidth, snapToNearest, smoothAnimateTo]);

  useEffect(() => {
    computeCardWidth();
    measureSetWidth();
    getCardWidth();
    offsetRef.current = -setWidthRef.current;
    applyTransform(offsetRef.current);

    return () => {
      cancelSnapAnimation();
    };
  }, [computeCardWidth, measureSetWidth, applyTransform, getCardWidth, cancelSnapAnimation]);

  useEffect(() => {
    const handleResize = () => {
      computeCardWidth();
      measureSetWidth();
      getCardWidth();
      offsetRef.current = wrapOffset(offsetRef.current);
      applyTransform(offsetRef.current);
    };
    const handleVisChange = () => {
      if (document.hidden) stopDrag();
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("blur", stopDrag);
    document.addEventListener("visibilitychange", handleVisChange);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("blur", stopDrag);
      document.removeEventListener("visibilitychange", handleVisChange);
    };
  }, [computeCardWidth, measureSetWidth, getCardWidth, wrapOffset, applyTransform, stopDrag]);

  useEffect(() => {
    measureSetWidth();
    getCardWidth();
    offsetRef.current = wrapOffset(offsetRef.current);
    applyTransform(offsetRef.current);
  }, [dynamicCardWidth, measureSetWidth, getCardWidth, wrapOffset, applyTransform]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    cancelSnapAnimation();
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragStartOffset.current = offsetRef.current;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }, [cancelSnapAnimation]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const diff = e.clientX - dragStartX.current;
    offsetRef.current = wrapOffset(dragStartOffset.current + diff);
    applyTransform(offsetRef.current);
  }, [wrapOffset, applyTransform]);

  const onPointerUpOrCancel = useCallback(() => {
    stopDrag();
  }, [stopDrag]);

  return (
    <div className="mt-16 pt-12 border-t border-[#F9F8F6]/10">
      <div>
        <div
          ref={containerRef}
          className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
          style={{ touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUpOrCancel}
          onPointerCancel={onPointerUpOrCancel}
        >
          <div
            ref={scrollRef}
            className="flex gap-6 will-change-transform"
            style={{ width: "max-content" }}
          >
            {tripled.map((review, i) => (
              <div
                key={i}
                className={`bg-black/20 p-6 rounded-sm flex-shrink-0 ${dynamicCardWidth != null ? '' : 'w-[85vw] sm:w-[60vw]'}`}
                style={dynamicCardWidth != null ? { width: `${dynamicCardWidth}px` } : undefined}
                data-testid={`card-review-${i % googleReviews.length}`}
              >
                <div className="flex gap-1.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <SharpStar key={j} size={18} className="text-[#C8A96A]" />
                  ))}
                </div>
                <p className="text-[16px] font-light text-[#F9F8F6]/85 leading-relaxed mb-4">
                  "{review.quote}"
                </p>
                <p className="text-[13px] font-heading uppercase tracking-widest text-[#C9A96E]">
                  {review.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-center items-center gap-4 mt-8">
        <button
          onClick={() => smoothScrollByCard(1)}
          className="w-11 h-11 rounded-full border border-[#C9A96E]/40 flex items-center justify-center transition-colors text-[#C9A96E] hover:border-[#C9A96E] hover:bg-[#C9A96E]/10"
          aria-label="Previous review"
          data-testid="button-review-prev"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => smoothScrollByCard(-1)}
          className="w-11 h-11 rounded-full border border-[#C9A96E]/40 flex items-center justify-center transition-colors text-[#C9A96E] hover:border-[#C9A96E] hover:bg-[#C9A96E]/10"
          aria-label="Next review"
          data-testid="button-review-next"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

function useInfiniteCarousel(itemCount: number, gap: number) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const setWidthRef = useRef(0);
  const isAnimatingArrow = useRef(false);
  const snapAnimFrameRef = useRef<number>(0);

  const measureSetWidth = useCallback(() => {
    if (!scrollRef.current) return 0;
    const children = Array.from(scrollRef.current.children);
    if (children.length < itemCount) return 0;
    const first = children[0].getBoundingClientRect();
    const last = children[itemCount - 1].getBoundingClientRect();
    setWidthRef.current = last.right - first.left + gap;
    return setWidthRef.current;
  }, [itemCount, gap]);

  const getCardWidth = useCallback(() => {
    if (!scrollRef.current) return 0;
    const firstChild = scrollRef.current.children[0] as HTMLElement;
    if (!firstChild) return 0;
    return firstChild.getBoundingClientRect().width + gap;
  }, [gap]);

  const wrapOffset = useCallback((val: number) => {
    const setW = setWidthRef.current;
    if (setW <= 0) return val;
    let wrapped = val % setW;
    if (wrapped > 0) wrapped -= setW;
    return wrapped;
  }, []);

  const applyTransform = useCallback((val: number) => {
    if (scrollRef.current) {
      scrollRef.current.style.transform = `translate3d(${val}px, 0, 0)`;
    }
  }, []);

  const snapToNearest = useCallback((offset: number) => {
    const cardW = getCardWidth();
    if (cardW <= 0) return offset;
    return Math.round(offset / cardW) * cardW;
  }, [getCardWidth]);

  const cancelSnapAnimation = useCallback(() => {
    if (snapAnimFrameRef.current) {
      cancelAnimationFrame(snapAnimFrameRef.current);
      snapAnimFrameRef.current = 0;
    }
    isAnimatingArrow.current = false;
  }, []);

  const smoothAnimateTo = useCallback((target: number, duration: number, onDone?: () => void) => {
    cancelSnapAnimation();
    isAnimatingArrow.current = true;

    const startOffset = offsetRef.current;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      const currentRaw = startOffset + (target - startOffset) * eased;
      offsetRef.current = wrapOffset(currentRaw);
      applyTransform(offsetRef.current);

      if (progress < 1) {
        snapAnimFrameRef.current = requestAnimationFrame(animate);
      } else {
        offsetRef.current = wrapOffset(target);
        applyTransform(offsetRef.current);
        isAnimatingArrow.current = false;
        snapAnimFrameRef.current = 0;
        onDone?.();
      }
    };

    snapAnimFrameRef.current = requestAnimationFrame(animate);
  }, [wrapOffset, applyTransform, cancelSnapAnimation]);

  const smoothScrollByCard = useCallback((direction: 1 | -1) => {
    if (isAnimatingArrow.current) return;
    const cardW = getCardWidth();
    if (cardW <= 0) return;

    const snappedStart = snapToNearest(offsetRef.current);
    const rawTarget = snappedStart + cardW * direction;
    smoothAnimateTo(rawTarget, 400);
  }, [getCardWidth, snapToNearest, smoothAnimateTo]);

  useEffect(() => {
    measureSetWidth();
    offsetRef.current = -setWidthRef.current;
    applyTransform(offsetRef.current);
    return () => {
      cancelSnapAnimation();
    };
  }, [measureSetWidth, applyTransform, cancelSnapAnimation]);

  useEffect(() => {
    const handleResize = () => {
      measureSetWidth();
      offsetRef.current = wrapOffset(offsetRef.current);
      applyTransform(offsetRef.current);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [measureSetWidth, wrapOffset, applyTransform]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    cancelSnapAnimation();
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragStartOffset.current = offsetRef.current;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }, [cancelSnapAnimation]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const diff = e.clientX - dragStartX.current;
    offsetRef.current = wrapOffset(dragStartOffset.current + diff);
    applyTransform(offsetRef.current);
  }, [wrapOffset, applyTransform]);

  const onPointerUpOrCancel = useCallback(() => {
    isDragging.current = false;
    const snapped = snapToNearest(offsetRef.current);
    smoothAnimateTo(snapped, 300);
  }, [snapToNearest, smoothAnimateTo]);

  return { scrollRef, smoothScrollByCard, onPointerDown, onPointerMove, onPointerUpOrCancel };
}

function EventsCarousel() {
  const tripled = [...homepageEvents, ...homepageEvents, ...homepageEvents];

  const desktop = useInfiniteCarousel(homepageEvents.length, 24);
  const mobile = useInfiniteCarousel(homepageEvents.length, 16);

  return (
    <div>
      <div className="hidden md:block">
        <div
          className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
          style={{ touchAction: "pan-y" }}
          onPointerDown={desktop.onPointerDown}
          onPointerMove={desktop.onPointerMove}
          onPointerUp={desktop.onPointerUpOrCancel}
          onPointerCancel={desktop.onPointerUpOrCancel}
        >
          <div
            ref={desktop.scrollRef}
            className="flex gap-6 will-change-transform"
            style={{ width: "max-content" }}
          >
            {tripled.map((event, i) => (
              <div
                key={i}
                className="flex-shrink-0 bg-white border border-gray-200 rounded-sm overflow-hidden w-[calc(50vw-36px)] lg:w-[500px]"
                data-testid={`card-event-home-${i % homepageEvents.length}`}
              >
                <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                  <SafeImage src={event.image} alt={event.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-[#1A1A1A] mb-2">{event.title}</h3>
                  <p className="text-sm font-light text-gray-600 leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => desktop.smoothScrollByCard(1)}
            className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center transition-colors text-gray-500 hover:text-[#C9A96E] hover:border-[#C9A96E]"
            aria-label="Previous events"
            data-testid="button-event-prev"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => desktop.smoothScrollByCard(-1)}
            className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center transition-colors text-gray-500 hover:text-[#C9A96E] hover:border-[#C9A96E]"
            aria-label="Next events"
            data-testid="button-event-next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="md:hidden">
        <div
          className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
          style={{ touchAction: "pan-y" }}
          onPointerDown={mobile.onPointerDown}
          onPointerMove={mobile.onPointerMove}
          onPointerUp={mobile.onPointerUpOrCancel}
          onPointerCancel={mobile.onPointerUpOrCancel}
        >
          <div
            ref={mobile.scrollRef}
            className="flex gap-4 will-change-transform"
            style={{ width: "max-content" }}
          >
            {tripled.map((event, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[calc(100vw-48px)] bg-white border border-gray-200 rounded-sm overflow-hidden"
                data-testid={`card-event-home-mobile-${i % homepageEvents.length}`}
              >
                <div className="aspect-[16/9] overflow-hidden bg-gray-100">
                  <SafeImage src={event.image} alt={event.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-[#1A1A1A] mb-2">{event.title}</h3>
                  <p className="text-sm font-light text-gray-600 leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={() => mobile.smoothScrollByCard(1)}
            className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center transition-colors text-gray-500 hover:text-[#C9A96E] hover:border-[#C9A96E]"
            aria-label="Previous event"
            data-testid="button-event-prev-mobile"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => mobile.smoothScrollByCard(-1)}
            className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center transition-colors text-gray-500 hover:text-[#C9A96E] hover:border-[#C9A96E]"
            aria-label="Next event"
            data-testid="button-event-next-mobile"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

const medicalBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "Thrive Doctor",
  "description": "Doctor-led longevity medicine. Clear next steps for energy, performance and long-term health.",
  "url": "https://thrivedoctor.health",
  "email": "team@thrivedoctor.health",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Collingham House, 6-12 Gladstone Road",
    "addressLocality": "Wimbledon",
    "addressRegion": "London",
    "postalCode": "SW19 1QT",
    "addressCountry": "GB"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 51.4214,
    "longitude": -0.2064
  },
  "medicalSpecialty": "Preventive Medicine",
  "availableService": [
    {
      "@type": "MedicalProcedure",
      "name": "Longevity Consultation",
      "description": "Doctor-led consultation covering metabolic health, cardiovascular fitness, sleep, and long-term disease prevention."
    },
    {
      "@type": "MedicalProcedure",
      "name": "2-Week Metabolic Assessment",
      "description": "Comprehensive health assessment including continuous glucose monitoring, VO2 max testing, and doctor review."
    }
  ],
  "areaServed": {
    "@type": "Country",
    "name": "United Kingdom"
  },
  "priceRange": "From £50"
};

const iconMap = { Briefcase, TrendingUp, HeartPulse, Search } as const;

function WhoWeWorkWithCard({ card, index }: { card: typeof whoWeWorkWith[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const IconComponent = iconMap[card.icon as keyof typeof iconMap];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className={`who-card relative overflow-hidden bg-white border border-[#E5E7EB] rounded-xl p-8 md:p-10 border-l-2 border-l-transparent hover:border-l-[#C9A96E] hover:-translate-y-0.5 hover:shadow-lg transition-[border-color,box-shadow,transform] duration-300 ${isInView ? "animate-shimmer" : ""}`}
      style={{ "--shimmer-delay": `${index * 0.6}s` } as React.CSSProperties}
      data-testid={`card-who-${index}`}
    >
      {IconComponent && <IconComponent className="who-card-icon text-[#C9A96E] mb-3 stroke-[1.5]" size={30} aria-hidden="true" />}
      <h3 className="text-lg font-semibold text-[#1A1A1A] mb-2.5">{card.title}</h3>
      <p className="text-gray-500 text-sm leading-[1.45]">{card.description}</p>
    </motion.div>
  );
}

export default function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <Layout>
      <PageHead
        title="Thrive Doctor | Doctor-led Longevity Medicine"
        description="Doctor-led longevity medicine. Clear next steps for energy, performance and long-term health. Book a consultation from £50."
        jsonLd={medicalBusinessJsonLd}
      />
      {/* HERO */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12" data-testid="section-hero" aria-label="Welcome to Thrive Doctor">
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
                <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#1D5536]/90">
                  UK-trained doctors based in London
                </span>
              </motion.div>

              <motion.h1
                variants={fadeIn}
                className="font-serif text-6xl md:text-8xl lg:text-[110px] leading-[0.85] tracking-[-0.02em] text-[#1D5536] mb-10"
                data-testid="text-hero-title"
              >
                Longevity<br />
                <span className="italic font-light text-[#C9A96E] ml-12 md:ml-24">Medicine</span>
              </motion.h1>

              <motion.div variants={fadeIn} className="ml-12 md:ml-24 max-w-lg">
                <p className="text-lg text-gray-600 font-light leading-relaxed mb-4" data-testid="text-hero-subtitle">A personalised, doctor-led plan to identify risks early and optimise your health and performance.</p>

                <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-8">
                  <Link
                    href="/book"
                    className="group w-full sm:w-auto relative px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] overflow-hidden inline-flex items-center justify-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#C9A96E] hover:bg-[#163f28] transition-colors duration-300"
                    data-testid="button-hero-consultation"
                  >
                    Initial Consultation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/assessment"
                    className="px-8 py-4 text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] border border-[#1D5536] hover:bg-[#1D5536] hover:text-[#F9F8F6] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C9A96E] inline-flex items-center justify-center gap-3"
                    data-testid="button-hero-assessment"
                  >
                    Begin Assessment
                  </Link>
                </div>

                <p className="font-serif text-xl italic text-[#1D5536]/90 mt-3" data-testid="text-hero-tagline">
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
                <SafeImage
                  src={heroImg}
                  alt="Luxury Medical Consultation Space"
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
                  width={1408}
                  height={768}
                  fetchPriority="high"
                  data-testid="img-hero"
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
                <p className="font-serif italic text-xl text-[#1A1A1A] mb-4 leading-snug" data-testid="text-hero-quote">
                  "It's completely different when a doctor takes you through your charts."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-[1px] bg-[#1D5536]"></div>
                  <p className="font-heading text-[9px] uppercase tracking-widest text-gray-500">Jack, London 2012 Olympian</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* TRUSTED BY */}
      <section className="py-14 md:py-20 bg-white" aria-label="Trusted by leading fitness and wellness partners" data-testid="section-trusted-by">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col items-center gap-8 md:gap-10">
            <p className="font-heading text-[11px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] text-gray-500 text-center">
              Trusted by leading fitness and wellness partners
            </p>
            <div className="flex flex-nowrap items-center max-w-xl w-full mx-auto">
              {partnerLogos.map((partner, i) => (
                <div
                  key={i}
                  className="flex-1 flex items-center justify-center px-2 sm:px-3 grayscale opacity-55 hover:opacity-75 transition-all cursor-default"
                  data-testid={`img-partner-logo-${i}`}
                >
                  <SafeImage
                    src={partner.src}
                    alt={partner.name}
                    className="h-8 sm:h-10 md:h-11 w-auto object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* WHAT WORKING TOGETHER LOOKS LIKE */}
      <section id="how-it-works" className="py-24 bg-[#F9F8F6] px-6 md:px-12" aria-label="What working together looks like" data-testid="section-how-it-works">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Process</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536]">How It Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-12 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-8 left-[15%] right-[15%] h-[1px] bg-[#1D5536]/20"></div>

            {[
              {
                num: "01",
                title: "Initial Consultation",
                desc: "Understand your current health, priorities, and where to focus first.",
              },
              {
                num: "02",
                title: "2-Week Metabolic Assessment",
                desc: "Track your glucose in real time, VO₂ max, and key health markers.",
              },
              {
                num: "03",
                title: "Doctor-Led Programme",
                desc: "A personalised plan with continuous doctor oversight, analysis, and adjustments.",
              },
            ].map((step, i) => (
              <div key={i} className="relative text-center group" data-testid={`card-step-${i + 1}`}>
                <div className="w-16 h-16 bg-[#F9F8F6] border border-[#1D5536] text-[#1D5536] rounded-full flex items-center justify-center mx-auto mb-10 md:mb-8 font-serif text-2xl relative z-10 group-hover:bg-[#1D5536] group-hover:text-[#F9F8F6] transition-colors duration-500">
                  {step.num}
                </div>
                <h3 className="font-serif text-2xl text-[#1A1A1A] mb-6 md:mb-4">{step.title}</h3>
                <p className="font-light text-gray-600 leading-relaxed text-sm px-4">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-16" data-testid="process-cta-block">
            <p className="font-serif text-lg md:text-xl text-[#1A1A1A] font-medium mb-6" data-testid="text-value-line">
              One dedicated doctor throughout your journey.
            </p>
            <Link
              href="/book"
              className="inline-block font-serif text-[#1D5536] text-base md:text-lg md:hover:underline transition-all duration-300"
              data-testid="link-process-cta"
            >
              Start with a consultation <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
      {/* WHO WE WORK BEST WITH */}
      <section className="py-20 md:py-24 bg-[#F9F8F6] px-6 md:px-12" aria-label="Who we work best with" data-testid="section-who-we-work-with">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeIn} className="font-serif text-4xl md:text-5xl text-[#1D5536] mb-4">
              Who We Work Best With
            </motion.h2>
            <motion.p variants={fadeIn} className="text-gray-500 font-light max-w-lg mx-auto">
              Many of the people we work with recognise themselves in one or more of the profiles below.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-8 max-w-4xl mx-auto">
            {whoWeWorkWith.map((card, i) => (
              <WhoWeWorkWithCard key={i} card={card} index={i} />
            ))}
          </div>
        </div>
      </section>
      {/* FIVE PILLARS (Longevity Framework) */}
      <section id="pillars" className="py-24 md:py-32 px-6 md:px-12 bg-white overflow-hidden" aria-label="Our approach — Five Pillars of Longevity" data-testid="section-pillars">
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">The Framework</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536] mb-4">Five Pillars of Longevity</h2>
            <p className="text-gray-500 font-light max-w-lg mx-auto">
              A structured, evidence-based approach covering every aspect of your long-term health.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-0 max-w-6xl mx-auto">
            {pillars.map((pillar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex-1 flex flex-col items-center text-center"
                data-testid={`card-pillar-${i}`}
              >
                <div className="relative w-full flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#1D5536] flex items-center justify-center relative z-10 group-hover:bg-[#C9A96E] transition-colors duration-500">
                    <pillar.icon className="w-7 h-7 text-[#F9F8F6]" strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <div className="w-[2px] h-20 bg-gradient-to-b from-[#1D5536] to-[#C9A96E]/40 group-hover:to-[#C9A96E] transition-colors duration-500"></div>

                  <div className="w-full px-4 lg:px-6 pb-8">
                    <div className="font-heading text-[9px] uppercase tracking-[0.3em] text-[#C9A96E] mb-3">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-serif text-xl lg:text-2xl text-[#1A1A1A] mb-4">{pillar.title}</h3>
                    <p className="font-light text-gray-600 leading-relaxed text-sm">{pillar.desc}</p>
                  </div>
                </div>

                {i < pillars.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-px w-[1px] h-[calc(100%-2rem)] bg-[#1D5536]/10"></div>
                )}
                {i < pillars.length - 1 && (
                  <div className="lg:hidden w-24 h-[1px] bg-[#1D5536]/10 mx-auto mb-8"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* VIDEO TESTIMONIALS + GOOGLE REVIEWS (One Proof Block) */}
      <section
        id="testimonials"
        className="py-32 bg-[#0F2E1E] px-6 md:px-12"
        aria-label="Patient stories and reviews"
        data-testid="section-video-testimonials"
      >
        <div className="container mx-auto max-w-5xl">
          <VideoTestimonialsSection />
          <GoogleReviewsCarousel />
        </div>
      </section>
      {/* THE MEDICAL DIRECTOR */}
      <section id="doctor" className="py-32 bg-white px-6 md:px-12" aria-label="About the Medical Director" data-testid="section-doctor">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <motion.div
              className="lg:w-5/12 w-full max-w-md"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <div className="aspect-[3/4] overflow-hidden shadow-xl bg-gray-100">
                <SafeImage
                  src={doctorImg}
                  alt="Dr. Gaurav Gupta"
                  className="w-full h-full object-cover object-top hover:scale-[1.02] transition-all duration-700"
                  loading="lazy"
                  data-testid="img-doctor"
                />
              </div>
            </motion.div>

            <div className="lg:w-7/12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-8 h-[1px] bg-[#C9A96E]"></div>
                <span className="font-heading text-[10px] uppercase tracking-[0.2em] text-[#1D5536]">
                  The Medical Director
                </span>
              </div>

              <h2 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] mb-8" data-testid="text-doctor-name">
                Dr. Gaurav Gupta
              </h2>

              <div className="text-lg font-light text-gray-600 space-y-6 max-w-xl">
                <p>
                  He studied medicine at the University of Nottingham and has worked across A&E, intensive care, general practice, and private medicine.
                </p>
                <p>
                  Over time, he noticed the same pattern: high-performing professionals appeared well on the surface, while early signs of decline were quietly building underneath. Thrive Doctor was created to address this - the High Achiever's Trap.
                </p>
                <div className="pt-10 border-t border-gray-200 mt-10">
                  <p className="font-serif italic text-2xl text-[#1D5536] mb-4">
                    "The best health strategies do not rely on willpower. They are precise, personalised, and sustainable."
                  </p>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-heading">
                    MBBS, BMedSci Hons, MRCGP
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* EVENTS & SPEAKING */}
      <section id="events" className="py-24 md:py-32 bg-[#F9F8F6] px-6 md:px-12" aria-label="Events and speaking" data-testid="section-events">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Recent Appearances</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536] mb-4">Events and Speaking</h2>
            <p className="text-gray-500 font-light max-w-lg mx-auto">
              Selected talks, events and industry conversations
            </p>
          </div>

          <EventsCarousel />

          <div className="text-center mt-10">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] hover:text-[#C9A96E] transition-colors border-b border-[#1D5536] hover:border-[#C9A96E] pb-1"
              data-testid="link-view-all-events"
            >
              View All Events <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      {/* FAQ */}
      <section className="py-32 bg-[#F9F8F6] px-6 md:px-12" aria-label="Frequently asked questions" data-testid="section-faq">
        <div className="container mx-auto max-w-3xl">
          <div className="mb-20 text-center">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Enquiries</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536]">Frequently Asked Questions</h2>
            <div className="mt-6">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] hover:text-[#C9A96E] transition-colors border-b border-[#1D5536] hover:border-[#C9A96E] pb-1"
                data-testid="link-full-faq"
              >
                For further questions, explore the full FAQ <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {homepageFaqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-200 py-2" data-testid={`faq-item-${i}`}>
                <AccordionTrigger className="hover:no-underline font-serif text-xl md:text-2xl text-[#1A1A1A] text-left [&[data-state=open]]:text-[#1D5536]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-base font-light text-gray-600 leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      {/* THE LONGEVITY BRIEFING — Newsletter */}
      <section id="longevity-briefing" className="py-20 bg-[#F9F8F6] px-6 md:px-12 border-t border-[#1D5536]/15" aria-label="Newsletter signup" data-testid="section-longevity-briefing">
        <div className="container mx-auto max-w-xl text-center">
          <Mail size={28} className="text-[#C9A96E] mx-auto mb-6" aria-hidden="true" />
          <h2 className="font-serif text-3xl md:text-4xl text-[#1D5536] mb-4">The Longevity Briefing</h2>
          <p className="font-sans font-light text-base text-gray-600 mb-8 leading-relaxed">
            Curated medical insights and performance strategies, delivered directly to your inbox.
          </p>
          <NewsletterForm variant="light" />
        </div>
      </section>
      {/* FINAL CTA - Vertically Stacked */}
      <section id="contact" className="py-24 bg-[#F9F8F6] px-6 md:px-12" aria-label="Start your longevity journey" data-testid="section-final-cta">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-16">
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">Get Started</span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1D5536]">Start Your Longevity Journey</h2>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-[#1D5536] p-10 md:p-14 text-[#F9F8F6] text-center flex flex-col" data-testid="card-cta-consultation">
              <h3 className="font-serif text-3xl md:text-4xl mb-4">Initial Consultation</h3>
              <p className="font-light text-[#F9F8F6]/80 mb-8 max-w-md mx-auto">
                A 30-minute video consultation with a longevity doctor to discuss your goals, review your health background, and recommend the most appropriate next step.
              </p>
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#C9A96E] text-[#1D5536] font-heading text-[12px] uppercase tracking-[0.2em] hover:bg-[#F9F8F6] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white"
                data-testid="button-cta-book-consultation"
              >
                BOOK INITIAL CONSULTATION <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="bg-gray-100 p-8 md:p-10 text-center flex flex-col border border-gray-200" data-testid="card-cta-assessment">
              <h3 className="font-serif text-2xl text-[#1A1A1A] mb-3">Longevity Assessment</h3>
              <p className="font-light text-gray-600 mb-6 max-w-md mx-auto text-sm">
                Your answers will be reviewed by a doctor, not support staff. This assessment takes 2–3 minutes and helps us understand your priorities and recommend the most appropriate next step.
              </p>
              <Link
                href="/assessment"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#1D5536] text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#1D5536] hover:text-[#F9F8F6] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#C9A96E] mx-auto"
                data-testid="button-cta-assessment"
              >
                BEGIN ASSESSMENT <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div id="message-form" className="mt-16 max-w-xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div className="flex-1 h-[1px] bg-gray-300"></div>
              <p className="font-heading text-[10px] uppercase tracking-[0.3em] text-gray-500 whitespace-nowrap">Or send us a message</p>
              <div className="flex-1 h-[1px] bg-gray-300"></div>
            </div>
            <div className="bg-[#163f28] p-8 md:p-10 rounded-sm">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/447766449078"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#C9A96E] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#C9A96E] focus:ring-offset-2"
        aria-label="Chat on WhatsApp"
        data-testid="button-whatsapp"
      >
        <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </Layout>
  );
}
