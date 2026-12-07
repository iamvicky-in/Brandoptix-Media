import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EyebrowPill } from "@/components/EyebrowPill";
import { ServiceVideoCards } from "@/components/ServiceVideoCards";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const content = await getSiteContent();
  const service = content.services.find((s) => s.id === id);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: `${service.summary} Ideal for ${service.idealFor}.`,
    alternates: { canonical: `/services/${service.id}` },
    openGraph: {
      title: `${service.title} | ${content.settings.brandName}`,
      description: service.summary,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const content = await getSiteContent();
  const { settings, services } = content;

  const service = services.find((s) => s.id === id);
  if (!service) {
    notFound();
  }

  const otherServices = services.filter((s) => s.id !== service.id);
  const baseUrl = (
    content.seo?.siteUrl || "https://media.brandoptix.in"
  ).replace(/\/+$/, "");

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: service.pillar,
    provider: {
      "@type": "Organization",
      name: settings.brandName,
      url: baseUrl,
    },
    url: `${baseUrl}/services/${service.id}`,
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SeoJsonLd data={serviceSchema} />
      <SiteHeader settings={settings} />

      <main className="flex-1">
        <section className="mx-auto max-w-[1120px] px-4 pt-12 pb-12 sm:px-6 sm:pt-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5A4C70] hover:text-[#3E206D]"
          >
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-6">
            <EyebrowPill label={`${service.index} · ${service.pillar}`} />
            <h1 className="mt-4 max-w-3xl text-[34px] sm:text-[50px] font-semibold leading-[1.08] text-[#241142]">
              {service.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] sm:text-[18px] leading-relaxed text-[#5A4C70]">
              {service.summary}
            </p>
            <p className="mt-3 text-[13px] font-medium text-[#6B3BB3]">
              Ideal for: {service.idealFor}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {service.platforms.map((platform) => (
              <span
                key={platform}
                className="rounded-full bg-[#F3EAF9] px-3.5 py-1.5 text-[12px] font-medium text-[#3E206D]"
              >
                {platform}
              </span>
            ))}
          </div>
        </section>

        {/* Deliverables + Video Link Cards */}
        <section className="mx-auto max-w-[1120px] px-4 pb-16 sm:px-6">
          <div className="rounded-3xl border border-[#3E206D]/12 bg-[#F3EAF9]/45 p-6 sm:p-10">
            <h2 className="text-[22px] font-semibold text-[#241142]">
              What&apos;s Included
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((del, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-2xl bg-white p-4 text-[14px] text-[#241142] border border-[#3E206D]/8"
                >
                  <CheckIcon className="mt-0.5 w-4 h-4 shrink-0 text-[#6B3BB3]" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>

            {/* Service Video Cards (redirect to original video links) */}
            <ServiceVideoCards
              videos={service.videos || []}
              heading="Sample Videos & Work Links (Click to Open Original)"
            />
          </div>

          {/* CTA Banner */}
          <div className="mt-10 rounded-3xl bg-[#3E206D] px-7 py-9 sm:px-10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-[24px] font-semibold">
                Ready to launch {service.title}?
              </h2>
              <p className="mt-1 text-[14px] text-[#F3EAF9]/80">
                Book a free 30-minute strategy call to discuss scope and timelines.
              </p>
            </div>
            <Link
              href="/contact#book"
              className="inline-flex items-center gap-2 rounded-full bg-[#6B3BB3] px-6 py-3.5 text-[14px] font-medium text-white hover:bg-[#A087C7] hover:text-[#241142] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Book a Strategy Call</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Other Services */}
        {otherServices.length > 0 && (
          <section className="border-t border-[#3E206D]/10 bg-[#F3EAF9]/40 py-14">
            <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
              <h2 className="text-[20px] font-semibold text-[#241142] mb-5">
                Explore Other Services
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {otherServices.map((item) => (
                  <Link
                    key={item.id}
                    href={`/services/${item.id}`}
                    className="group rounded-2xl border border-[#3E206D]/12 bg-white p-5 hover:border-[#6B3BB3] transition-colors"
                  >
                    <span className="text-[11px] font-medium text-[#6B3BB3]">
                      {item.pillar}
                    </span>
                    <h3 className="mt-1.5 text-[17px] font-semibold text-[#241142] group-hover:text-[#6B3BB3] transition-colors">
                      {item.title}
                    </h3>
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
