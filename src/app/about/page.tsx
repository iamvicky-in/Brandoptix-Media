import React from "react";
import Link from "next/link";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EyebrowPill } from "@/components/EyebrowPill";
import { TeamBadges } from "@/components/TeamBadges";
import { ArrowUpRightIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About Brandoptix Media",
  description:
    "Meet Brandoptix Media, our creative and performance marketing studio team in Roorkee, India, backed by Brandoptix.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const content = await getSiteContent();
  const { settings, about } = content;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader settings={settings} />

      <main className="flex-1">
        {/* Story Intro */}
        <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <EyebrowPill label={about.eyebrow} />
              <h1 className="mt-4 text-[34px] sm:text-[46px] font-semibold leading-[1.08] text-[#241142]">
                {about.headline}
              </h1>
              <p className="mt-5 text-[16px] leading-relaxed text-[#5A4C70]">
                {about.storyLead} {about.storyBody}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={settings.parentWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3E206D] px-5 py-2.5 text-[13px] font-medium text-white hover:bg-[#6B3BB3] transition-colors"
                >
                  <span>Visit Brandoptix.in</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/contact#book"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3E206D]/18 bg-[#F3EAF9]/60 px-5 py-2.5 text-[13px] font-medium text-[#3E206D] hover:bg-[#F3EAF9]"
                >
                  <span>Meet With Us</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl bg-[#F3EAF9] p-2.5 border border-[#3E206D]/12">
                <img
                  src={about.studioImage || "/images/creative-production.jpg"}
                  alt="Brandoptix Media production studio"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Flippable Studio Team Badges */}
        <section className="bg-[#F3EAF9]/70 py-16 sm:py-20 border-t border-[#3E206D]/10">
          <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
            <div className="mb-10">
              <EyebrowPill label={about.teamSectionEyebrow || "Studio Team"} />
              <h2 className="mt-3 text-[28px] sm:text-[36px] font-semibold text-[#241142]">
                {about.teamSectionTitle || "The people behind your campaigns."}
              </h2>
            </div>

            <TeamBadges team={about.team} />
          </div>
        </section>
      </main>

      <SiteFooter settings={settings} />
    </div>
  );
}
