import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CalendlyButton } from "@/components/calendly-embed";

export function Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navItems = [
    { label: "Approach", href: "#approach" },
    { label: "The Pillars", href: "#pillars" },
    { label: "Programme", href: "#programme" },
    { label: "Testimonials", href: "#testimonials" },
  ];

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
            <span className="text-[#C9A96E] text-xl">✦</span>
            <span className={cn(
              "font-serif text-2xl tracking-widest uppercase transition-colors duration-700",
              scrolled ? "text-[#1D5536]" : "text-[#1A1A1A]"
            )}>
              Thrive Doctor
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10 font-heading text-[10px] uppercase tracking-[0.2em] font-medium">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#C9A96E] transition-colors relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-0 after:h-[1px] after:bg-[#C9A96E] hover:after:w-full after:transition-all after:duration-300 focus:outline-none focus:text-[#C9A96E]"
                data-testid={`link-nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </a>
            ))}
            <CalendlyButton
              className="px-6 py-3 bg-[#1D5536] text-[#F9F8F6] hover:bg-[#163f28] transition-colors duration-500 tracking-widest border border-[#1D5536] font-heading text-[10px] uppercase tracking-[0.2em] font-medium focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
              data-testid="link-nav-consultation"
            >
              Consultation
            </CalendlyButton>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C9A96E] rounded p-1"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={24} strokeWidth={1} /> : <Menu size={24} strokeWidth={1} />}
          </button>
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
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#C9A96E] transition-colors focus:outline-none focus:text-[#C9A96E]"
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {item.label}
              </a>
            ))}
            <CalendlyButton
              className="mt-8 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-xs uppercase tracking-widest w-full focus:outline-none focus:ring-2 focus:ring-[#C9A96E]"
              onClick={() => setMobileMenuOpen(false)}
              data-testid="link-mobile-consultation"
            >
              Book Consultation
            </CalendlyButton>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">{children}</main>

      <footer className="py-16 bg-[#163f28] px-6 md:px-12 text-[#F9F8F6]" role="contentinfo">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[#C9A96E]">✦</span>
                <span className="font-serif text-2xl uppercase tracking-widest text-[#F9F8F6]">
                  Thrive Doctor
                </span>
              </div>
              <p className="font-sans font-light text-sm text-[#F9F8F6]/60">
                Doctor-led longevity medicine. Harley Street, London.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-12">
              <div>
                <h4 className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E] mb-4">Services</h4>
                <ul className="space-y-3 text-sm text-[#F9F8F6]/60 font-light">
                  <li><a href="#programme" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-longevity-assessment">Longevity Assessment</a></li>
                  <li><a href="#programme" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-health-optimisation">Health Optimisation</a></li>
                  <li><a href="#corporate" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-corporate-wellness">Corporate Wellness</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-heading text-[9px] font-bold uppercase tracking-[0.2em] text-[#C9A96E] mb-4">Contact</h4>
                <ul className="space-y-3 text-sm text-[#F9F8F6]/60 font-light">
                  <li>London, UK</li>
                  <li>Video Consultations Available</li>
                  <li><a href="mailto:concierge@thrivedoctor.health" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-email">concierge@thrivedoctor.health</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#F9F8F6]/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[#F9F8F6]/40 font-heading">&copy; {new Date().getFullYear()} Thrive Doctor. All Rights Reserved.</p>
            <div className="flex flex-wrap justify-center gap-8 font-heading text-[9px] uppercase tracking-[0.2em] text-[#F9F8F6]/60">
              <a href="#" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-privacy">Privacy</a>
              <a href="#" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-terms">Terms</a>
              <a href="mailto:concierge@thrivedoctor.health" className="hover:text-[#C9A96E] transition-colors" data-testid="link-footer-contact">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
