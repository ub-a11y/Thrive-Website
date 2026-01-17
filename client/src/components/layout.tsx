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

  return (
    <div className="min-h-screen flex flex-col font-sans text-foreground">
      {/* Navigation */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-4 md:py-6",
          scrolled
            ? "bg-primary/95 backdrop-blur-md shadow-lg py-4 border-b border-white/10"
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/">
            <a className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wide cursor-pointer flex items-center gap-2">
              <span className="text-secondary">✦</span> THRIVE DOCTOR
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {["Philosophy", "Services", "Credentials", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-heading font-medium tracking-widest text-white/90 hover:text-secondary transition-colors uppercase text-[11px]"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              className="px-6 py-2.5 bg-secondary text-primary font-heading font-semibold text-xs uppercase tracking-widest hover:bg-white transition-all duration-300"
            >
              Member Portal
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-primary pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 items-center text-center">
              {["Philosophy", "Services", "Credentials", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-2xl font-serif text-white hover:text-secondary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-4 px-8 py-3 bg-secondary text-primary font-heading font-bold uppercase tracking-wider"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-white py-20 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-24">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-white mb-6">
              <span className="text-secondary">✦</span> THRIVE
            </h3>
            <p className="text-white/60 text-sm leading-relaxed font-sans">
              Redefining healthcare through exclusive, personalized concierge medicine. Your health, masterfully curated.
            </p>
          </div>
          
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-secondary mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Executive Physicals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Longevity Planning</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Genomic Analysis</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Global Care</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-secondary mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li>100 Harley Street<br/>London, W1G 9LL</li>
              <li>+44 (0) 20 7123 4567</li>
              <li>concierge@thrivedoctor.health</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-secondary mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-white/70">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">CQC Registered</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-heading">
          <p>&copy; {new Date().getFullYear()} Thrive Doctor. All Rights Reserved.</p>
          <p className="mt-4 md:mt-0">Designed for Excellence.</p>
        </div>
      </footer>
    </div>
  );
}
