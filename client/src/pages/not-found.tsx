import { Link } from "wouter";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { CalendlyButton } from "@/components/calendly-embed";

export default function NotFound() {
  return (
    <Layout>
      <PageHead
        title="Page Not Found"
        description="The page you are looking for does not exist. Return to the Thrive Doctor homepage or book a consultation."
      />
      <section className="pt-32 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-not-found">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-heading text-[10px] uppercase tracking-[0.3em] text-[#C9A96E] block mb-6">
              404
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-[#1D5536] mb-6" data-testid="text-404-heading">
              Page Not Found
            </h1>
            <p className="text-gray-500 font-light max-w-md mx-auto leading-relaxed mb-12" data-testid="text-404-message">
              The page you are looking for may have been moved or no longer exists. Let us help you find what you need.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#1D5536] text-[#F9F8F6] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#163f28] transition-colors duration-300"
              data-testid="link-404-home"
            >
              Return Home <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <CalendlyButton
              className="inline-flex items-center gap-3 px-8 py-4 border border-[#1D5536] text-[#1D5536] font-heading text-[11px] uppercase tracking-[0.2em] hover:bg-[#1D5536] hover:text-[#F9F8F6] transition-colors duration-300"
              data-testid="link-404-consultation"
            >
              Book a Consultation
            </CalendlyButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 pt-8 border-t border-gray-200"
          >
            <p className="text-sm text-gray-400 font-light">
              Looking for something specific?{" "}
              <Link
                href="/faq"
                className="text-[#1D5536] underline underline-offset-4 decoration-[#C9A96E] hover:text-[#C9A96E] transition-colors"
                data-testid="link-404-faq"
              >
                Visit our FAQ
              </Link>
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
