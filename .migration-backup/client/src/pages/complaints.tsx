import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Complaints() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <PageHead
        title="Complaints"
        description="How to make a complaint about Thrive Doctor services. We are committed to resolving all concerns fairly and promptly."
      />
      <section className="pt-32 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-complaints-page">
        <div className="container mx-auto max-w-3xl">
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
              Legal
            </span>
            <h1 className="font-serif text-5xl md:text-6xl text-[#1D5536] mb-6">
              Complaints
            </h1>
            <p className="text-gray-500 font-light max-w-lg mx-auto">
              Last updated: March 2026
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose prose-lg max-w-none text-[#1A1A1A] font-light leading-relaxed"
          >
            <div className="space-y-10">
              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">1. Our commitment</h2>
                <p className="text-gray-600">
                  We are committed to providing a professional, respectful and responsive service. If you are unhappy with any aspect of your experience with Thrive Doctor, we want to hear from you and will take your concerns seriously.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">2. How to make a complaint</h2>
                <p className="text-gray-600 mb-3">
                  To make a complaint, please contact us by email at:{" "}
                  <a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-complaints-email-submit">team@thrivedoctor.health</a>.
                </p>
                <p className="text-gray-600 mb-3">Please include:</p>
                <ul className="list-disc pl-6 space-y-1 text-gray-600">
                  <li>Your name</li>
                  <li>Your contact details</li>
                  <li>A clear description of your complaint</li>
                  <li>Any relevant dates or supporting information</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">3. What happens next</h2>
                <p className="text-gray-600 mb-3">
                  We aim to:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-gray-600">
                  <li>Acknowledge your complaint promptly</li>
                  <li>Review the issues raised fairly and objectively</li>
                  <li>Investigate where appropriate</li>
                  <li>Respond as clearly and helpfully as possible</li>
                </ul>
                <p className="text-gray-600 mt-3">
                  Where we need more time to investigate properly, we will let you know.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">4. Our approach</h2>
                <p className="text-gray-600">
                  Making a complaint will not affect how your concerns are handled. We will treat complaints confidentially so far as possible, and we will use complaints to improve our service where appropriate.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">5. If you remain dissatisfied</h2>
                <p className="text-gray-600">
                  If you remain dissatisfied after receiving our response, you may wish to seek independent advice or share concerns with the appropriate regulator or authority.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
