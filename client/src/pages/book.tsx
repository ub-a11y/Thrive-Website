import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { PageHead } from "@/components/page-head";
import { CalendlyEmbed } from "@/components/calendly-embed";

export default function Book() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <PageHead
        title="Book a Consultation"
        description="Schedule your initial consultation with a Thrive Doctor longevity physician. 30-minute video consultation to discuss your health goals."
      />
      <section className="pt-32 pb-20 px-6 bg-[#F9F8F6]">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <h1
              className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4"
              data-testid="text-book-title"
            >
              Book Your Consultation
            </h1>
            <p
              className="text-lg text-gray-600 font-light leading-relaxed max-w-xl mx-auto"
              data-testid="text-book-subtitle"
            >
              Choose a time that works for you. Your 30-minute video consultation with a longevity doctor starts here.
            </p>
          </div>

          <div
            className="bg-white rounded-sm shadow-sm border border-gray-100 overflow-hidden"
            data-testid="calendly-embed-container"
          >
            <CalendlyEmbed />
          </div>
        </div>
      </section>
    </Layout>
  );
}
