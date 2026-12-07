import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EyebrowPill } from "@/components/EyebrowPill";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await getSiteContent();
  const study = content.caseStudies.find(
    (c) => c.slug === slug || c.id === slug
  );
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${study.title} — Case Study`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      title: `${study.title} | ${content.settings.brandName}`,
      description: study.summary,
      images: [study.image || "/images/studio-direction.jpg"],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await getSiteContent();
  const { settings, caseStudies } = content;

  const study = caseStudies.find((c) => c.slug === slug || c.id === slug);
  if (!study) {
    notFound();
  }

  const otherStudies = caseStudies.filter((c) => c.id !== study.id).slice(0, 2);
  const baseUrl = (
    content.seo?.siteUrl || "https://media.brandoptix.in"
  ).replace(/\/+$/, "");

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    headline: study.title,
    description: study.summary,
    image: `${baseUrl}${study.image || "/images/studio-direction.jpg"}`,
    url: `${baseUrl}/work/${study.slug}`,
    author: {
      "@type": "Organization",
      name: settings.brandName,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SeoJsonLd data={caseStudySchema} />
      <SiteHeader settings={settings} />

      <main className="flex-1">
        {/* Top Breadcrumb & Header */}
        <section className="mx-auto max-w-[1060px] px-4 pt-12 pb-10 sm:px-6 sm:pt-16">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5A4C70] hover:text-[#3E206D] transition-colors"
          >
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            <span>Back to All Work</span>
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <EyebrowPill label={study.category} />
            <span className="text-[#3E206D]/25">•</span>
            <span className="font-mono text-[12px] text-[#5A4C70]">
              {study.year}
            </span>
          </div>

          <h1 className="mt-4 text-[34px] sm:text-[50px] font-semibold leading-[1.08] tracking-[-0.02em] text-[#241142]">
            {study.title}
          </h1>

          <p className="mt-3 text-[15px] font-medium text-[#6B3BB3]">
            {study.clientType}
          </p>

          <p className="mt-5 max-w-2xl text-[16px] sm:text-[18px] leading-relaxed text-[#5A4C70]">
            {study.summary}
          </p>
        </section>

        {/* Cover Visual + Key Outcomes */}
        <section className="mx-auto max-w-[1060px] px-4 pb-12 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-[#3E206D]/12 bg-[#F3EAF9] p-2">
            <img
              src={study.image || "/images/studio-direction.jpg"}
              alt={study.title}
              className="aspect-[16/9] max-h-[500px] w-full rounded-2xl object-cover"
            />
          </div>

          {study.outcomes.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {study.outcomes.map((out, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-[#3E206D] px-6 py-5 text-white"
                >
                  <div className="font-display text-[26px] font-semibold text-[#A087C7]">
                    {out.metric}
                  </div>
                  <div className="mt-1 text-[13px] text-[#F3EAF9]/85">
                    {out.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Challenge & Execution */}
        <section className="mx-auto max-w-[1060px] px-4 pb-16 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#3E206D]/12 bg-[#F3EAF9]/55 p-7 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B3BB3]">
                01 / The Challenge
              </span>
              <h2 className="mt-2.5 text-[22px] font-semibold text-[#241142]">
                What needed solving
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5A4C70]">
                {study.challenge}
              </p>
            </div>

            <div className="rounded-3xl border border-[#3E206D]/12 bg-white p-7 sm:p-8 shadow-[0_8px_28px_rgba(62,32,109,0.05)]">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B3BB3]">
                02 / Our Execution
              </span>
              <h2 className="mt-2.5 text-[22px] font-semibold text-[#241142]">
                How we built it
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5A4C70]">
                {study.execution}
              </p>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-10 rounded-3xl bg-[#3E206D] px-7 py-9 sm:px-10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-[22px] sm:text-[26px] font-semibold">
                Want a similar system for your business?
              </h3>
              <p className="mt-1 text-[14px] text-[#F3EAF9]/80">
                Book a 30-minute discovery call and we&apos;ll map out a tailored approach.
              </p>
            </div>
            <Link
              href="/contact#book"
              className="inline-flex items-center gap-2 rounded-full bg-[#6B3BB3] border border-[#A087C7]/40 px-6 py-3.5 text-[14px] font-medium text-white hover:bg-[#A087C7] hover:text-[#241142] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Book a Strategy Call</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* More Case Studies */}
        {otherStudies.length > 0 && (
          <section className="border-t border-[#3E206D]/10 bg-[#F3EAF9]/45 py-14">
            <div className="mx-auto max-w-[1060px] px-4 sm:px-6">
              <h2 className="text-[22px] font-semibold text-[#241142] mb-6">
                More Case Studies
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {otherStudies.map((item) => (
                  <Link
                    key={item.id}
                    href={`/work/${item.slug}`}
                    className="group rounded-2xl border border-[#3E206D]/12 bg-white p-5 flex items-center justify-between gap-4 hover:border-[#6B3BB3] transition-colors"
                  >
                    <div>
                      <span className="text-[11px] font-medium text-[#6B3BB3]">
                        {item.category}
                      </span>
                      <h3 className="mt-1 text-[18px] font-semibold text-[#241142] group-hover:text-[#6B3BB3] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] text-[#5A4C70]">
                        {item.clientType}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F3EAF9] text-[#3E206D] group-hover:bg-[#6B3BB3] group-hover:text-white transition-colors">
                      <ArrowUpRightIcon className="w-4 h-4" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter settings={settings} />
    </div>
  );
}
