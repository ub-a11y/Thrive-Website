import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CalendlyButton } from "@/components/calendly-embed";
import { ContactFormModal } from "@/components/consultation-form";
import { NewsletterForm } from "@/components/newsletter-form";
import logoImg from "@assets/naked_logo_optimized.webp";

export function Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [ctaGold, setCtaGold] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setPastHero(window.scrollY > 500);
      setCtaGold(window.scrollY > 2000);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { label: "The Pillars", href: "#pillars" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Events", href: "#events" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "/faq" },
  ];

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("#")) {
      if (location !== "/") {
        e.preventDefault();
        window.location.href = "/" + href;
      } else {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#1A1A1A] selection:bg-[#1D5536] selection:text-[#F9F8F6]">
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
          scrolled
            ? "bg-[#F9F8F6]/95 backdrop-blur-md py-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
            : "bg-transparent py-8"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center gap-2 cursor-pointer"
            aria-label="Thrive Doctor - Home"
            data-testid="link-nav-home"
          >
            <img src={logoImg} alt="" className="h-11 w-11 object-contain" aria-hidden="true" />
            <span className={cn(
              "font-serif text-2xl tracking-widest uppercase transition-colors duration-700 md:inline",
              pastHero ? "hidden" : "inline",
              scrolled ? "text-[#1D5536]" : "text-[#1A1A1A]"
            )}>
              Thrive Doctor
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10 font-heading text-[10px] uppercase tracking-[0.2em] font-medium">
            {navItems.map((item) => (
              item.href.startsWith("/") ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300 focus:outline-none focus:text-[#C9A96E]"
                  data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300 focus:outline-none focus:text-[#C9A96E]"
                  data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </a>
              )
            ))}

            <AnimatePresence>
              {pastHero && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <CalendlyButton
                    className={cn(
                      "px-6 py-3 transition-colors duration-500 font-heading text-[10px] uppercase tracking-[0.2em] font-medium focus:outline-none focus:ring-2 focus:ring-[#C9A96E] whitespace-nowrap",
                      ctaGold
                        ? "bg-[#C9A96E] text-[#1D5536] hover:bg-[#1D5536] hover:text-[#F9F8F6]"
                        : "bg-[#1D5536] text-[#F9F8F6] hover:bg-[#C9A96E] hover:text-[#1D5536]"
                    )}
                    data-testid="link-nav-consultation-sticky"
                  >
                    Initial Consultation
                  </CalendlyButton>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <AnimatePresence>
              {pastHero && !mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <CalendlyButton
                    className={cn(
                      "px-4 py-2.5 font-heading text-[9px] uppercase tracking-[0.15em] transition-colors duration-500 focus:outline-none focus:ring-2 focus:ring-[#C9A96E] whitespace-nowrap",
                      ctaGold
                        ? "bg-[#C9A96E] text-[#1D5536] hover:bg-[#1D5536] hover:text-[#F9F8F6]"
                        : "bg-[#1D5536] text-[#F9F8F6] hover:bg-[#C9A96E] hover:text-[#1D5536]"
                    )}
                    data-testid="link-nav-consultation-sticky-mobile"
                  >
                    Initial Consultation
                  </CalendlyButton>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C9A96E] rounded p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-[#F9F8F6] z-40 pt-32 px-6 flex flex-col gap-8 font-serif text-4xl md:hidden"
            role="dialog"
            aria-label="Mobile navigation menu"
          >
            {navItems.map((item) => (
              item.href.startsWith("/") ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-[#C9A96E] transition-colors focus:outline-none focus:text-[#C9A96E]"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="hover:text-[#C9A96E] transition-colors focus:outline-none focus:text-[#C9A96E]"
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleNavClick(e, item.href);
                  }}
                  data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {item.label}
                </a>
              )
            ))}
            <CalendlyButton
              className="mt-8 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-xs uppercase tracking-widest w-full focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-consultation"
            >
              Initial Consultation
            </CalendlyButton>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">{children}</main>

      <footer className="py-16 bg-[#163f28] px-6 md:px-12 text-[#F9F8F6]" role="contentinfo">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="flex flex-col gap-4 lg:col-span-1">
              <div className="flex items-center gap-2">
                <img src={logoImg} alt="" className="h-11 w-11 object-contain" aria-hidden="true" />
                <span className="font-serif text-2xl uppercase tracking-widest text-[#F9F8F6]">
                  Thrive Doctor
                </span>
              </div>
              <p className="font-sans font-light text-sm text-[#F9F8F6]/70 leading-relaxed">
                Doctor-led longevity medicine, based in London. Clear next steps for energy, performance and long-term health.
              </p>
              <div className="mt-2 space-y-2 text-sm text-[#F9F8F6]/70 font-light">
                <a
                  href="mailto:team@thrivedoctor.health"
                  className="hover:text-[#C9A96E] transition-colors block"
                  data-testid="link-footer-email"
                >
                  team@thrivedoctor.health
                </a>
                <p>London, UK</p>
              </div>
            </div>

            <div>
              <h4 className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E] mb-5">
                Quick Links
              </h4>
              <ul className="space-y-3 text-sm text-[#F9F8F6]/70 font-light">
                <li>
                  <Link href="/faq" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-faq">
                    Frequently Asked Questions
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-events">
                    Events & Speaking
                  </Link>
                </li>
                <li>
                  <Link href="/assessment" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-assessment">
                    Health Assessment
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => setContactOpen(true)}
                    className="hover:text-[#C9A96E] transition-colors cursor-pointer"
                    data-testid="button-footer-contact"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E] mb-5">
                Services
              </h4>
              <ul className="space-y-3 text-sm text-[#F9F8F6]/70 font-light">
                <li>
                  <CalendlyButton
                    className="hover:text-[#C9A96E] transition-colors cursor-pointer text-left"
                    data-testid="link-footer-consultation"
                  >
                    Initial Consultation
                  </CalendlyButton>
                </li>
                <li>
                  <Link href="/assessment" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-metabolic">
                    Metabolic Assessment
                  </Link>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    onClick={(e) => {
                      if (location !== "/") {
                        e.preventDefault();
                        window.location.href = "/#how-it-works";
                      } else {
                        e.preventDefault();
                        const el = document.querySelector("#how-it-works");
                        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="hover:text-[#C9A96E] transition-colors cursor-pointer"
                    data-testid="link-footer-programme"
                  >
                    Longevity Programme
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E] mb-5">
                Stay Informed
              </h4>
              <p className="text-sm text-[#F9F8F6]/70 font-light mb-4 leading-relaxed">
                Practical insights on longevity, metabolic health, and performance — direct to your inbox.
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className="pt-8 border-t border-[#F9F8F6]/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[#F9F8F6]/60 font-heading">&copy; 2026 Thrive Doctor. All Rights Reserved.</p>
            <div className="flex flex-wrap justify-center gap-8 font-heading text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/70">
              <Link href="/privacy" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-privacy">Privacy</Link>
              <Link href="/terms" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-terms">Terms</Link>
              <Link href="/complaints" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-complaints">Complaints</Link>
            </div>
          </div>
        </div>
      </footer>
      <ContactFormModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
