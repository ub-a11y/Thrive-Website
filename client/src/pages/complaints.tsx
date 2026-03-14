import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function Complaints() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <section className="pt-40 pb-32 px-6 md:px-12 bg-[#F9F8F6]" data-testid="section-complaints-page">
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
              Complaints Policy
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
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">1. Our Commitment</h2>
                <p className="text-gray-600">
                  At Thrive Doctor, we are committed to providing the highest standard of care and service. We value your feedback and take all complaints seriously. If you are dissatisfied with any aspect of our services, we want to hear from you so that we can address your concerns promptly and improve our practice. This policy outlines how we handle complaints and the steps you can take.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">2. How to Make a Complaint</h2>
                <p className="text-gray-600 mb-4">
                  You can submit a complaint through any of the following channels:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong className="font-medium">Email:</strong> Send your complaint to{" "}
                    <a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-complaints-email-submit">team@thrivedoctor.health</a>{" "}
                    with the subject line "Complaint".
                  </li>
                  <li><strong className="font-medium">In Writing:</strong> Address your letter to the Complaints Manager at our London clinic address.</li>
                  <li><strong className="font-medium">Verbally:</strong> Speak directly with any member of our clinical or administrative team during a consultation or by telephone.</li>
                </ul>
                <p className="text-gray-600 mt-4">
                  When making a complaint, please provide as much detail as possible, including dates, the names of any staff involved, and a description of your concern. This helps us investigate thoroughly and respond effectively.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">3. What Happens Next</h2>
                <p className="text-gray-600 mb-4">Our complaints process follows these steps:</p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong className="font-medium">Acknowledgement:</strong> We will acknowledge receipt of your complaint within 3 working days.</li>
                  <li><strong className="font-medium">Investigation:</strong> A senior member of our team will investigate your complaint thoroughly, reviewing relevant records and speaking with staff involved.</li>
                  <li><strong className="font-medium">Response:</strong> We aim to provide a full written response within 20 working days of receiving your complaint. If the investigation requires more time, we will inform you of the delay and provide a revised timeline.</li>
                  <li><strong className="font-medium">Resolution:</strong> Our response will include a summary of our findings, any actions we have taken or plan to take, and information about further steps available to you if you remain dissatisfied.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">4. Confidentiality</h2>
                <p className="text-gray-600">
                  All complaints are handled in strict confidence. Information relating to your complaint will only be shared with those directly involved in the investigation and resolution process. Making a complaint will not adversely affect the care or services you receive from us.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">5. If You Remain Dissatisfied</h2>
                <p className="text-gray-600 mb-4">
                  If you are not satisfied with the outcome of our complaints process, you have the right to escalate your concern to the following external bodies:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                  <li><strong className="font-medium">General Medical Council (GMC):</strong> If your complaint relates to the professional conduct of a doctor, you can contact the GMC at{" "}
                    <a href="https://www.gmc-uk.org" target="_blank" rel="noopener noreferrer" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-complaints-gmc">www.gmc-uk.org</a>.
                  </li>
                  <li><strong className="font-medium">Care Quality Commission (CQC):</strong> If applicable, you may contact the CQC regarding the quality and safety of healthcare services at{" "}
                    <a href="https://www.cqc.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-complaints-cqc">www.cqc.org.uk</a>.
                  </li>
                  <li><strong className="font-medium">Parliamentary and Health Service Ombudsman:</strong> For complaints about NHS or independent healthcare, you can contact the Ombudsman at{" "}
                    <a href="https://www.ombudsman.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-complaints-ombudsman">www.ombudsman.org.uk</a>.
                  </li>
                  <li><strong className="font-medium">Information Commissioner's Office (ICO):</strong> For complaints relating to data protection and privacy, contact the ICO at{" "}
                    <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-complaints-ico">ico.org.uk</a>.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">6. Learning from Complaints</h2>
                <p className="text-gray-600">
                  We view complaints as an opportunity to improve. All complaints are logged, reviewed, and used to identify areas where we can enhance our services. Patterns and trends are reported to our clinical leadership team to drive continuous improvement in patient care and experience.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">7. Time Limits</h2>
                <p className="text-gray-600">
                  We encourage you to raise any concerns as soon as possible. Ideally, complaints should be made within 12 months of the event or within 12 months of becoming aware of the issue. We may still consider complaints outside this timeframe at our discretion, particularly where there are good reasons for the delay.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-[#1D5536] mb-4">8. Contact Us</h2>
                <p className="text-gray-600">
                  To make a complaint or for any questions about our complaints process, please contact us at{" "}
                  <a href="mailto:team@thrivedoctor.health" className="text-[#1D5536] underline hover:text-[#C9A96E] transition-colors" data-testid="link-complaints-email-contact">team@thrivedoctor.health</a>.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
