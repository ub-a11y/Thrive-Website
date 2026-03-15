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
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">1. Who we are</h2>
                <p className="text-gray-600">
                  This website is operated by Thrive Doctor Limited. Company number: 15725921 Registered office: Collingham House, 6-12 Gladstone Road, Wimbledon, London, United Kingdom, SW19 1QT Email:{" "}
                  <a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-privacy-email-who">team@thrivedoctor.health</a>.
                  {" "}For the purposes of data protection law, Thrive Doctor Limited is the controller of your personal data.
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
                <p className="text-gray-600">
                  Depending on how you use the website or our services, we may collect: your name, email address, telephone number and contact details; booking information submitted through our scheduling provider; information you enter into contact forms or questionnaires; health information you choose to provide, including symptoms, medical history, medication history, lifestyle information and other health-related details; communications you send to us by email or through the website; technical website information, including cookies and similar technologies where applicable.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">4. How we collect your information</h2>
                <p className="text-gray-600">
                  We collect personal data when you: complete a website form; complete a health questionnaire; book an appointment through our website; contact us by email; use the website.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">5. How we use your information</h2>
                <p className="text-gray-600">
                  We may use your personal data to: respond to enquiries; arrange and manage consultations; review completed questionnaires; assess whether our services may be appropriate for you; provide services where you become a client; maintain records of communications and bookings; operate, secure and improve the website; comply with legal, regulatory and professional obligations.
                </p>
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
                <p className="text-gray-600">
                  We only share personal data where necessary and appropriate. This may include: providers who support our website, forms, communications and scheduling, including Calendly for appointment booking; IT, hosting and email service providers; professional advisers where necessary; regulators, authorities or law enforcement where required by law. We do not sell your personal data.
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
                <p className="text-gray-600">
                  Depending on the circumstances, you may have the right to: request access to your personal data; request correction of inaccurate personal data; request erasure of your personal data; request restriction of processing; object to processing; request transfer of certain personal data; withdraw consent where consent is relied upon. To exercise any of these rights, please email{" "}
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
