import React from "react";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingSection } from "@/components/BookingSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EyebrowPill } from "@/components/EyebrowPill";
import { SeoJsonLd } from "@/components/SeoJsonLd";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact & Book a Strategy Meeting",
  description:
    "Schedule a strategy meeting or contact Brandoptix Media at media@brandoptix.in or +91 9098297921.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const content = await getSiteContent();
  const { settings, contact, faqs } = content;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EAF9]/45">
      <SeoJsonLd data={faqSchema} />
      <SiteHeader settings={settings} />

      <main className="flex-1">
        <BookingSection contact={contact} settings={settings} />

        <section className="mx-auto max-w-[900px] px-4 pb-20 sm:px-6">
          <div className="text-center mb-8">
            <EyebrowPill label="FAQ" />
            <h2 className="mt-3 text-[26px] sm:text-[32px] font-semibold text-[#241142]">
              Quick answers
            </h2>
          </div>
          <FaqAccordion items={faqs} />
        </section>
      </main>

      <SiteFooter settings={settings} />
    </div>
  );
}
