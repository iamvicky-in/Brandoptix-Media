import React from "react";
import Link from "next/link";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EyebrowPill } from "@/components/EyebrowPill";
import { ServiceVideoCards } from "@/components/ServiceVideoCards";
import { Reveal } from "@/components/Reveal";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Digital Marketing & Creative Services",
  description:
    "Performance marketing (Meta, Google, LinkedIn Ads), social media management, and short-form video production by Brandoptix Media.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const content = await getSiteContent();
  const { settings, services, pages } = content;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader settings={settings} />

      <main className="flex-1">
        <section className="mx-auto max-w-[1220px] px-4 pt-14 pb-10 sm:px-6 sm:pt-20">
          <EyebrowPill label={pages?.servicesEyebrow || "Our Services"} />
          <h1 className="mt-4 max-w-2xl text-[34px] sm:text-[48px] font-semibold leading-[1.08] text-[#241142]">
            {pages?.servicesHeadline || "Built to capture attention and convert demand."}
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#5A4C70]">
            {pages?.servicesSubheadline || "Explore each service below or click any video card to watch original campaign examples."}
          </p>
        </section>

        <section className="mx-auto max-w-[1220px] px-4 pb-20 sm:px-6">
          <div className="space-y-8">
            {services.map((srv, idx) => (
              <Reveal key={srv.id} delayMs={idx * 50}>
                <article className="rounded-3xl border border-[#3E206D]/12 bg-[#F3EAF9]/40 p-6 sm:p-9">
                  <div className="grid gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5 flex flex-col justify-between">
                      <div>
                        <span className="inline-block rounded-full bg-[#3E206D] px-3 py-1 text-[11px] font-medium text-white">
                          {srv.index} · {srv.pillar}
                        </span>
                        <h2 className="mt-4 text-[26px] sm:text-[30px] font-semibold text-[#241142]">
                          {srv.title}
                        </h2>
                        <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A4C70]">
                          {srv.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                          href={`/services/${srv.id}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#3E206D] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#6B3BB3] transition-colors"
                        >
                          <span>Open Service Page</span>
                          <ArrowRightIcon className="w-4 h-4" />
                        </Link>
                        <Link
                          href="/contact#book"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#3E206D]/18 bg-white px-4 py-2.5 text-[13px] font-medium text-[#3E206D] hover:border-[#6B3BB3]"
                        >
                          <span>Book a Call</span>
                          <ArrowUpRightIcon className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <ul className="grid gap-2.5 sm:grid-cols-2">
                        {srv.deliverables.map((del, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-[14px] text-[#241142] border border-[#3E206D]/8"
                          >
                            <CheckIcon className="mt-0.5 w-4 h-4 shrink-0 text-[#6B3BB3]" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>

                      <ServiceVideoCards
                        videos={srv.videos || []}
                        heading={pages?.servicesVideosHeading || "Service Video Links (Opens Original)"}
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter settings={settings} />
    </div>
  );
}
