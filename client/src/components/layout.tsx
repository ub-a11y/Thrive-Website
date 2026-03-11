import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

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
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#booking" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground">
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-4 md:py-6",
          scrolled
            ? "bg-primary/95 backdrop-blur-md shadow-lg py-4 border-b border-white/10"
            : "bg-transparent py-6"
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wide cursor-pointer flex items-center gap-2" aria-label="Thrive Doctor - Home">
            <span className="text-secondary">✦</span> THRIVE DOCTOR
          </Link>

          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-heading font-medium tracking-widest text-white/90 hover:text-secondary focus:text-secondary focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-primary rounded transition-colors uppercase text-[11px]"
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#booking"
              className="px-6 py-2.5 bg-secondary text-primary font-heading font-semibold text-xs uppercase tracking-widest hover:bg-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary rounded transition-all duration-300"
              data-testid="link-nav-book-now"
            >
              Book Now
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-secondary rounded p-1"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-primary pt-24 px-6 md:hidden"
            role="dialog"
            aria-label="Mobile navigation menu"
          >
            <div className="flex flex-col gap-8 items-center text-center">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-2xl font-serif text-white hover:text-secondary focus:text-secondary focus:outline-none focus:ring-2 focus:ring-secondary rounded px-2 py-1 transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#booking"
                className="mt-4 px-8 py-3 bg-secondary text-primary font-heading font-bold uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-white rounded transition-colors"
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-book-now"
              >
                Book a Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">{children}</main>

      <footer className="bg-primary text-white py-20 px-6 md:px-12" role="contentinfo">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-24">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-white mb-6">
              <span className="text-secondary">✦</span> THRIVE DOCTOR
            </h3>
            <p className="text-white/60 text-sm leading-relaxed font-sans">
              Doctor-led longevity medicine. Clear next steps for energy, performance and long-term health.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-secondary mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li><a href="#services" className="hover:text-white focus:text-white focus:outline-none transition-colors" data-testid="link-footer-longevity-assessment">Longevity Assessment</a></li>
              <li><a href="#services" className="hover:text-white focus:text-white focus:outline-none transition-colors" data-testid="link-footer-health-optimisation">Health Optimisation</a></li>
              <li><a href="#services" className="hover:text-white focus:text-white focus:outline-none transition-colors" data-testid="link-footer-preventative-medicine">Preventative Medicine</a></li>
              <li><a href="#corporate" className="hover:text-white focus:text-white focus:outline-none transition-colors" data-testid="link-footer-corporate-wellness">Corporate Wellness</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-secondary mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li>London, UK</li>
              <li>Video Consultations Available</li>
              <li><a href="mailto:concierge@thrivedoctor.health" className="hover:text-white focus:text-white focus:outline-none transition-colors" data-testid="link-footer-email">concierge@thrivedoctor.health</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-secondary mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li><a href="#" className="hover:text-white focus:text-white focus:outline-none transition-colors" data-testid="link-footer-privacy">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white focus:text-white focus:outline-none transition-colors" data-testid="link-footer-terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-heading">
          <p>&copy; {new Date().getFullYear()} Thrive Doctor. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">Doctor-led Longevity Medicine</p>
        </div>
      </footer>
    </div>
  );
}
