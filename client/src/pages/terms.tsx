import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <section className="pt-40 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-terms-page">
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
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-600">
                  By accessing and using the Thrive Doctor website and services, you agree to be bound by these Terms of Use. If you do not agree with any part of these terms, you must not use our website or services. These terms constitute a legally binding agreement between you and Thrive Doctor.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">2. About Our Services</h2>
                <p className="text-gray-600">
                  Thrive Doctor provides doctor-led longevity medicine services, including health assessments, personalised health programmes, consultations, and ongoing support. Our services are delivered by registered medical professionals and are subject to the clinical judgement of our practitioners. Our services are not a substitute for emergency medical care.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">3. Eligibility</h2>
                <p className="text-gray-600">
                  Our services are available to individuals aged 18 and over. By using our services, you confirm that you are at least 18 years of age and are legally capable of entering into binding contracts. We reserve the right to refuse service to anyone at our discretion, particularly where we believe our services may not be clinically appropriate.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">4. Registration and Accounts</h2>
                <p className="text-gray-600">
                  To access certain services, you may be required to provide personal and health information. You agree to provide accurate, current, and complete information and to update it as necessary. You are responsible for maintaining the confidentiality of any account credentials and for all activities that occur under your account.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">5. Medical Disclaimer</h2>
                <p className="text-gray-600">
                  The information provided on our website is for general informational purposes only and does not constitute medical advice. While our clinical services are delivered by qualified medical professionals, the content on this website should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">6. Fees and Payment</h2>
                <p className="text-gray-600 mb-4">
                  All fees for our services are communicated to you before the commencement of any programme. Payment terms are as follows:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Fees are due as specified in your service agreement or at the time of booking.</li>
                  <li>All prices are quoted in GBP and are inclusive of VAT where applicable.</li>
                  <li>We accept payment via the methods specified on our website or in your service agreement.</li>
                  <li>Late payments may incur additional charges as outlined in your service agreement.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">7. Cancellations and Refunds</h2>
                <p className="text-gray-600 mb-4">
                  Cancellation and refund terms are as follows:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li>Individual consultations may be cancelled or rescheduled with at least 24 hours' notice without charge.</li>
                  <li>Cancellations with less than 24 hours' notice may be subject to the full consultation fee.</li>
                  <li>Programme fees are subject to the specific cancellation terms outlined in your service agreement.</li>
                  <li>Refunds for diagnostic kits and laboratory tests that have already been dispatched or processed cannot be provided.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">8. Intellectual Property</h2>
                <p className="text-gray-600">
                  All content on this website, including text, graphics, logos, images, and software, is the property of Thrive Doctor or its content suppliers and is protected by UK and international intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">9. Limitation of Liability</h2>
                <p className="text-gray-600">
                  To the fullest extent permitted by law, Thrive Doctor shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our website or services. Nothing in these terms excludes or limits our liability for death or personal injury caused by our negligence, fraud, or any other liability that cannot be excluded or limited by English law.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">10. Confidentiality</h2>
                <p className="text-gray-600">
                  We treat all patient information with the utmost confidentiality in accordance with medical ethics, the UK GDPR, and the Data Protection Act 2018. Details of how we handle your personal data are set out in our Privacy Policy.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">11. Third-Party Links</h2>
                <p className="text-gray-600">
                  Our website may contain links to third-party websites or services. We are not responsible for the content, accuracy, or practices of any third-party sites and do not endorse them. Your use of third-party websites is at your own risk and subject to their respective terms and conditions.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">12. Modifications to Terms</h2>
                <p className="text-gray-600">
                  We reserve the right to modify these Terms of Use at any time. Changes will be effective immediately upon posting to this page. Your continued use of our website or services after any changes constitutes your acceptance of the revised terms. We encourage you to review these terms periodically.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">13. Governing Law</h2>
                <p className="text-gray-600">
                  These Terms of Use are governed by and construed in accordance with the laws of England and Wales. Any disputes arising from or in connection with these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">14. Contact Us</h2>
                <p className="text-gray-600">
                  If you have any questions about these Terms of Use, please contact us at{" "}
                  <a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-terms-email-contact">team@thrivedoctor.health</a>.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
