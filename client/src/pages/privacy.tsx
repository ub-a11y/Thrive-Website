import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <section className="pt-40 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-privacy-page">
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
              Privacy Policy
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
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">1. Introduction</h2>
                <p className="text-gray-600">
                  Thrive Doctor ("we", "us", or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit our website, use our services, or engage with us in any way. We operate in compliance with the UK General Data Protection Regulation (UK GDPR), the Data Protection Act 2018, and all applicable data protection legislation.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">2. Data Controller</h2>
                <p className="text-gray-600">
                  The data controller responsible for your personal data is Thrive Doctor, based in London, United Kingdom. For any data protection queries, please contact us at{" "}
                  <a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-privacy-email-controller">team@thrivedoctor.health</a>.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">3. Information We Collect</h2>
                <p className="text-gray-600 mb-4">We may collect the following categories of personal data:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong className="font-medium">Identity Data:</strong> Full name, title, date of birth, and gender.</li>
                  <li><strong className="font-medium">Contact Data:</strong> Email address, telephone number, and postal address.</li>
                  <li><strong className="font-medium">Health Data:</strong> Medical history, diagnostic results, biomarker data, lifestyle information, and any other health-related information you share with us during consultations or assessments.</li>
                  <li><strong className="font-medium">Technical Data:</strong> IP address, browser type, operating system, and browsing behaviour on our website.</li>
                  <li><strong className="font-medium">Usage Data:</strong> Information about how you use our website and services.</li>
                  <li><strong className="font-medium">Financial Data:</strong> Payment card details and billing information (processed securely through third-party payment providers).</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">4. How We Use Your Information</h2>
                <p className="text-gray-600 mb-4">We use your personal data for the following purposes:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>To provide and manage our medical and longevity services.</li>
                  <li>To conduct health assessments and create personalised health programmes.</li>
                  <li>To communicate with you regarding appointments, results, and programme updates.</li>
                  <li>To process payments and manage your account.</li>
                  <li>To comply with legal and regulatory obligations, including medical record-keeping requirements.</li>
                  <li>To improve our website, services, and patient experience.</li>
                  <li>To send you marketing communications where you have given consent.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">5. Legal Basis for Processing</h2>
                <p className="text-gray-600 mb-4">We process your personal data on the following legal bases:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong className="font-medium">Contract:</strong> Processing necessary for the performance of our contract with you to deliver medical services.</li>
                  <li><strong className="font-medium">Consent:</strong> Where you have given explicit consent, particularly for processing special category (health) data and marketing communications.</li>
                  <li><strong className="font-medium">Legal Obligation:</strong> Processing necessary to comply with our legal obligations, including medical regulation and tax requirements.</li>
                  <li><strong className="font-medium">Legitimate Interests:</strong> Processing necessary for our legitimate business interests, such as improving services and fraud prevention.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">6. Data Sharing and Disclosure</h2>
                <p className="text-gray-600 mb-4">We may share your personal data with:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Healthcare professionals involved in your care, including your GP where clinically appropriate and with your consent.</li>
                  <li>Laboratory and diagnostic service providers for the purpose of conducting health assessments.</li>
                  <li>Payment processors for secure transaction handling.</li>
                  <li>IT service providers who support our systems, under strict data processing agreements.</li>
                  <li>Regulatory bodies and law enforcement agencies where required by law.</li>
                </ul>
                <p className="text-gray-600 mt-4">We will never sell your personal data to third parties.</p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">7. Data Retention</h2>
                <p className="text-gray-600">
                  We retain your personal data only for as long as necessary to fulfil the purposes for which it was collected. Medical records are retained in accordance with NHS and regulatory guidelines, typically for a minimum of 10 years from the date of last treatment. Non-medical data is retained for up to 3 years after your last interaction with us, unless a longer retention period is required by law.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">8. Your Rights</h2>
                <p className="text-gray-600 mb-4">Under UK data protection law, you have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Access the personal data we hold about you.</li>
                  <li>Request correction of inaccurate or incomplete data.</li>
                  <li>Request erasure of your data (subject to legal and regulatory retention requirements).</li>
                  <li>Object to or restrict the processing of your data.</li>
                  <li>Data portability — receive your data in a structured, commonly used format.</li>
                  <li>Withdraw consent at any time where processing is based on consent.</li>
                  <li>Lodge a complaint with the Information Commissioner's Office (ICO).</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">9. Data Security</h2>
                <p className="text-gray-600">
                  We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. This includes encrypted communications, secure data storage, access controls, and regular security assessments. All health data is processed and stored in compliance with NHS information governance standards.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">10. International Transfers</h2>
                <p className="text-gray-600">
                  Your personal data is primarily stored and processed within the United Kingdom. If any data is transferred outside the UK, we ensure appropriate safeguards are in place, such as standard contractual clauses or adequacy decisions, in accordance with UK GDPR requirements.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">11. Cookies and Tracking</h2>
                <p className="text-gray-600">
                  Our website may use cookies and similar tracking technologies to enhance your browsing experience and analyse website usage. You can manage your cookie preferences through your browser settings. For more information about the cookies we use, please contact us.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">12. Changes to This Policy</h2>
                <p className="text-gray-600">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">13. Contact Us</h2>
                <p className="text-gray-600">
                  If you have any questions about this Privacy Policy or wish to exercise your data protection rights, please contact us at{" "}
                  <a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-privacy-email-contact">team@thrivedoctor.health</a>.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
