import React from "react";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EyebrowPill } from "@/components/EyebrowPill";
import { CaseStudiesInteractive } from "@/components/CaseStudiesInteractive";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Work & Case Studies",
  description:
    "Selected creative production, paid acquisition, and full-funnel marketing case studies by Brandoptix Media.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const content = await getSiteContent();
  const { settings, caseStudies, pages } = content;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader settings={settings} />

      <main className="flex-1">
        <section className="mx-auto max-w-[1220px] px-4 pt-14 pb-10 sm:px-6 sm:pt-20">
          <EyebrowPill label={pages?.workEyebrow || "Our Work"} />
          <h1 className="mt-4 max-w-2xl text-[34px] sm:text-[48px] font-semibold leading-[1.08] text-[#241142]">
            {pages?.workHeadline || "Work That Drives Results"}
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#5A4C70]">
            {pages?.workSubheadline || "Click any case study card to read the full breakdown and measurable outcomes."}
          </p>
        </section>

        <section className="mx-auto max-w-[1220px] px-4 pb-20 sm:px-6">
          <CaseStudiesInteractive caseStudies={caseStudies} showFilters />
        </section>
      </main>

      <SiteFooter settings={settings} />
    </div>
  );
}
