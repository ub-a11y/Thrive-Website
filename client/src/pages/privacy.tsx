import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <PageHead
        title="Privacy Policy"
        description="How Thrive Doctor Limited collects, uses, and protects your personal data in accordance with UK data protection law."
      />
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
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">1. Who we are</h2>
                <p className="text-gray-600 mb-3">
                  This website is operated by Thrive Doctor Limited.
                </p>
                <div className="text-gray-600 space-y-1 mb-3">
                  <p><span className="font-semibold text-[#1A1A1A]">Company number:</span> 15725921</p>
                  <p><span className="font-semibold text-[#1A1A1A]">Registered office:</span> Collingham House, 6-12 Gladstone Road, Wimbledon, London, United Kingdom, SW19 1QT</p>
                  <p><span className="font-semibold text-[#1A1A1A]">Email:</span>{" "}<a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-privacy-email-who">team@thrivedoctor.health</a></p>
                </div>
                <p className="text-gray-600">
                  For the purposes of data protection law, Thrive Doctor Limited is the controller of your personal data.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">2. What this policy covers</h2>
                <p className="text-gray-600">
                  This Privacy Policy explains what personal data we collect, how we use it, who we share it with, how long we keep it, and your rights.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">3. The information we collect</h2>
                <p className="text-gray-600 mb-3">
                  Depending on how you use the website or our services, we may collect:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-gray-600">
                  <li>Your name, email address, telephone number and contact details</li>
                  <li>Booking information submitted through our scheduling provider</li>
                  <li>Information you enter into contact forms or questionnaires</li>
                  <li>Health information you choose to provide, including symptoms, medical history, medication history, lifestyle information and other health-related details</li>
                  <li>Communications you send to us by email or through the website</li>
                  <li>Technical website information, including cookies and similar technologies where applicable</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">4. How we collect your information</h2>
                <p className="text-gray-600 mb-3">
                  We collect personal data when you:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-gray-600">
                  <li>Complete a website form</li>
                  <li>Complete a health questionnaire</li>
                  <li>Book an appointment through our website</li>
                  <li>Contact us by email</li>
                  <li>Use the website</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">5. How we use your information</h2>
                <p className="text-gray-600 mb-3">
                  We may use your personal data to:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-gray-600">
                  <li>Respond to enquiries</li>
                  <li>Arrange and manage consultations</li>
                  <li>Review completed questionnaires</li>
                  <li>Assess whether our services may be appropriate for you</li>
                  <li>Provide services where you become a client</li>
                  <li>Maintain records of communications and bookings</li>
                  <li>Operate, secure and improve the website</li>
                  <li>Comply with legal, regulatory and professional obligations</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">6. Lawful basis for processing</h2>
                <p className="text-gray-600">
                  We process personal data where this is necessary: to take steps at your request before entering into a contract; to perform a contract with you; to comply with legal obligations; where we otherwise have a valid lawful basis under applicable data protection law. Where we process health information, we do so only where an additional condition for processing special category data applies.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">7. Special category health data</h2>
                <p className="text-gray-600">
                  Some of the information you provide to us, including medication history and other health information, is special category data. We only process this information where it is necessary and lawful to do so in connection with your enquiry, consultation, potential care, or related administration.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">8. Who we share your information with</h2>
                <p className="text-gray-600 mb-3">
                  We only share personal data where necessary and appropriate. This may include:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-gray-600">
                  <li>Providers who support our website, forms, communications and scheduling, including Calendly for appointment booking</li>
                  <li>IT, hosting and email service providers</li>
                  <li>Professional advisers where necessary</li>
                  <li>Regulators, authorities or law enforcement where required by law</li>
                </ul>
                <p className="text-gray-600 mt-3">
                  We do not sell your personal data.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">9. International transfers</h2>
                <p className="text-gray-600">
                  Our services are offered on a UK-only basis unless we expressly agree otherwise in writing. Where any service provider processes data outside the UK, we will take reasonable steps to ensure appropriate safeguards are in place.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">10. Data retention</h2>
                <p className="text-gray-600">
                  We keep personal data only for as long as reasonably necessary for the purposes set out in this policy, including to respond to enquiries, manage bookings, provide services, comply with legal obligations, and deal with complaints or claims.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">11. Your rights</h2>
                <p className="text-gray-600 mb-3">
                  Depending on the circumstances, you may have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-gray-600">
                  <li>Request access to your personal data</li>
                  <li>Request correction of inaccurate personal data</li>
                  <li>Request erasure of your personal data</li>
                  <li>Request restriction of processing</li>
                  <li>Object to processing</li>
                  <li>Request transfer of certain personal data</li>
                  <li>Withdraw consent where consent is relied upon</li>
                </ul>
                <p className="text-gray-600 mt-3">
                  To exercise any of these rights, please email{" "}
                  <a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-privacy-email-rights">team@thrivedoctor.health</a>.
                  {" "}You also have the right to complain to the Information Commissioner's Office.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">12. Cookies</h2>
                <p className="text-gray-600">
                  This website may use cookies and similar technologies. Essential cookies may be used to make the website function properly. Non-essential cookies, where used, should only be set with your consent.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">13. Changes to this policy</h2>
                <p className="text-gray-600">
                  We may update this Privacy Policy from time to time. The latest version will always appear on this website.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
