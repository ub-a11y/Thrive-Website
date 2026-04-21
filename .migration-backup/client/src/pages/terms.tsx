import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <PageHead
        title="Terms of Use"
        description="Terms and conditions for using the Thrive Doctor website, including limitations of liability and governing law under England and Wales."
      />
      <section className="pt-32 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-terms-page">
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
              Terms of Use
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
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">1. About us</h2>
                <p className="text-gray-600 mb-3">
                  This website is operated by Thrive Doctor Limited.
                </p>
                <div className="text-gray-600 space-y-1">
                  <p><span className="font-semibold text-[#1A1A1A]">Company number:</span> 15725921</p>
                  <p><span className="font-semibold text-[#1A1A1A]">Registered office:</span> Collingham House, 6-12 Gladstone Road, Wimbledon, London, United Kingdom, SW19 1QT</p>
                  <p><span className="font-semibold text-[#1A1A1A]">Email:</span>{" "}<a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-terms-email-about">team@thrivedoctor.health</a></p>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">2. Acceptance of these terms</h2>
                <p className="text-gray-600">
                  By using this website, you agree to these Terms of Use.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">3. Permitted use</h2>
                <p className="text-gray-600">
                  You may use this website only for lawful purposes. You must not misuse the website, attempt to gain unauthorised access, interfere with the operation of the site, or introduce malicious material.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">4. Website content</h2>
                <p className="text-gray-600">
                  The content on this website is provided for general information only. It is not a substitute for personalised medical advice, diagnosis or treatment. Using this website, completing a form or questionnaire, or making a booking request does not guarantee suitability for treatment or the provision of ongoing services.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">5. No emergency service</h2>
                <p className="text-gray-600">
                  Thrive Doctor does not provide emergency medical services through this website. If you think you may be experiencing a medical emergency, seek urgent medical attention immediately or contact the appropriate emergency service.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">6. UK-only basis</h2>
                <p className="text-gray-600">
                  Services promoted through this website are offered on a UK-only basis unless we expressly agree otherwise in writing.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">7. Booking and consultation services</h2>
                <p className="text-gray-600">
                  Any consultation or paid service booked through this website is subject to separate consultation or booking terms.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">8. Intellectual property</h2>
                <p className="text-gray-600">
                  Unless otherwise stated, all website content, branding, copy, images, design elements and materials on this website belong to Thrive Doctor Limited or are used with permission. You may not copy, reproduce or use them without prior written consent.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">9. Third-party services and links</h2>
                <p className="text-gray-600">
                  This website may contain links to third-party websites or use third-party tools, including booking tools. We are not responsible for the content, security or privacy practices of third-party websites or services.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">10. Liability</h2>
                <p className="text-gray-600">
                  We aim to keep this website accurate and available, but we do not guarantee that it will always be error-free, uninterrupted or suitable for your needs. Nothing in these terms excludes liability that cannot lawfully be excluded.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">11. Governing law</h2>
                <p className="text-gray-600">
                  These terms are governed by the law of England and Wales, and any disputes will be subject to the jurisdiction of the courts of England and Wales.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
