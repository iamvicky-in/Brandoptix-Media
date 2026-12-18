import React from "react";
import Link from "next/link";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BrandLogosStrip } from "@/components/BrandLogosStrip";
import { ServicesVisualShowcase } from "@/components/ServicesVisualShowcase";
import { SocialReelsShowcase } from "@/components/SocialReelsShowcase";
import { CaseStudiesInteractive } from "@/components/CaseStudiesInteractive";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { TestimonialVideos } from "@/components/TestimonialVideos";
import { BookingSection } from "@/components/BookingSection";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const content = await getSiteContent();
  const {
    settings,
    homeSections,
    clientBrands,
    hero,
    services,
    caseStudies,
    videos,
    blogPosts,
    socialShowcase,
    testimonials,
    contact,
  } = content;

  const hs = {
    showBrandLogos: homeSections?.showBrandLogos ?? true,
    brandLogosTitle: homeSections?.brandLogosTitle || "Trusted By Growing Brands",
    showServices: homeSections?.showServices ?? true,
    servicesTitle: homeSections?.servicesTitle || "What We Do",
    servicesCtaLabel: homeSections?.servicesCtaLabel || "All Services",
    showWork: homeSections?.showWork ?? true,
    workTitle: homeSections?.workTitle || "Selected Work",
    workCtaLabel: homeSections?.workCtaLabel || "All Case Studies",
    showTestimonials: homeSections?.showTestimonials ?? true,
    testimonialsTitle: homeSections?.testimonialsTitle || "Client Stories",
    showTestimonialVideos: homeSections?.showTestimonialVideos ?? true,
    showTestimonialQuotes: homeSections?.showTestimonialQuotes ?? true,
    showSocialReels: homeSections?.showSocialReels ?? true,
    showBlog: homeSections?.showBlog ?? true,
    blogTitle: homeSections?.blogTitle || "Latest Growth Insights",
    blogCtaLabel: homeSections?.blogCtaLabel || "All Articles",
    showBooking: homeSections?.showBooking ?? true,
  };

  const featuredWork = caseStudies.filter((c) => c.featured);
  const testimonialVideos = videos.filter((v) => v.featured);
  const publishedPosts = (blogPosts || [])
    .filter((p) => p.published !== false)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  const homePosts = (publishedPosts.some((p) => p.featured)
    ? publishedPosts.filter((p) => p.featured)
    : publishedPosts
  ).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-clip">
      <SiteHeader settings={settings} />

      <main className="flex-1">
        {/* 1. CLEAN VISUAL-FIRST HERO */}
        <section className="mx-auto max-w-[1220px] px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h1 className="text-[40px] sm:text-[54px] lg:text-[60px] font-semibold leading-[1.04] tracking-[-0.03em] text-[#241142]">
                {hero.headline}
              </h1>

              <p className="mt-5 text-[16px] leading-relaxed text-[#5A4C70]">
                {hero.subheadline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="#book"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#6B3BB3] px-6 py-3.5 text-[14px] font-medium text-white shadow-[0_10px_28px_rgba(107,59,179,0.28)] transition-all hover:bg-[#3E206D]"
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#3E206D] hover:text-[#6B3BB3]"
                >
                  <span>{hero.secondaryCtaLabel}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Dual Visual Composition */}
            <div className="lg:col-span-7">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl bg-[#F3EAF9] aspect-[16/10] shadow-[0_24px_60px_rgba(36,17,66,0.12)]">
                  <Image
                    src={hero.heroImage || "/images/studio-direction.jpg"}
                    alt="Brandoptix Media studio"
                    fill
                    preload
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-6 left-6 w-40 overflow-hidden rounded-2xl border-4 border-white bg-[#271248] aspect-[9/12] shadow-2xl">
                  <Image
                    src={hero.secondaryHeroImage || "/images/reel-filming.jpg"}
                    alt="Creative reel shoot"
                    fill
                    preload
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BRAND LOGOS STRIP */}
        {hs.showBrandLogos && (
          <BrandLogosStrip
            brands={clientBrands || []}
            title={hs.brandLogosTitle}
          />
        )}

        {/* 2. INTERACTIVE VISUAL SERVICES SHOWCASE (NO REPETITIVE AI CARDS) */}
        {hs.showServices && (
          <section className="bg-[#F3EAF9]/55 py-16 sm:py-24">
            <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
                <h2 className="text-[30px] sm:text-[42px] font-semibold leading-[1.08] text-[#241142]">
                  {hs.servicesTitle}
                </h2>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6B3BB3] hover:underline"
                >
                  <span>{hs.servicesCtaLabel}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>

              <ServicesVisualShowcase services={services} />
            </div>
          </section>
        )}

        {/* 2B. BRANDOPTIX SOCIAL MEDIA REELS SHOWCASE */}
        {hs.showSocialReels && socialShowcase && (
          <section className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 sm:py-20">
            <SocialReelsShowcase socialShowcase={socialShowcase} />
          </section>
        )}

        {/* 3. VISUAL CASE STUDIES */}
        {hs.showWork && (
          <section className="mx-auto max-w-[1220px] px-4 py-16 sm:px-6 sm:py-24 border-t border-[#3E206D]/8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
              <h2 className="text-[30px] sm:text-[42px] font-semibold leading-[1.08] text-[#241142]">
                {hs.workTitle}
              </h2>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6B3BB3] hover:underline"
              >
                <span>{hs.workCtaLabel}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>

            <CaseStudiesInteractive caseStudies={featuredWork} />
          </section>
        )}

        {/* 4. CLIENT VIDEO STORIES (9:16) & TESTIMONIAL QUOTE */}
        {hs.showTestimonials && (
          <section className="brand-surface-dark py-16 sm:py-24">
            <div className="mx-auto max-w-[1220px] px-4 sm:px-6 mb-10">
              <div className="text-center max-w-xl mx-auto">
                <h2 className="text-[30px] sm:text-[42px] font-semibold text-white">
                  {hs.testimonialsTitle}
                </h2>
              </div>
            </div>

            {hs.showTestimonialVideos && (
              <div className="mx-auto max-w-[1440px] px-3 sm:px-6 mb-12">
                <TestimonialVideos videos={testimonialVideos} />
              </div>
            )}

            {hs.showTestimonialQuotes && (
              <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
                <div className="max-w-3xl mx-auto">
                  <TestimonialSlider testimonials={testimonials} />
                </div>
              </div>
            )}
          </section>
        )}

        {/* 5. LATEST GROWTH INSIGHTS (SEO BLOG) */}
        {hs.showBlog && homePosts.length > 0 && (
          <section className="mx-auto max-w-[1220px] px-4 py-16 sm:px-6 sm:py-20">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
              <h2 className="text-[30px] sm:text-[42px] font-semibold leading-[1.08] text-[#241142]">
                {hs.blogTitle}
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6B3BB3] hover:underline"
              >
                <span>{hs.blogCtaLabel}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {homePosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-[#3E206D]/12 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(36,17,66,0.09)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3EAF9]">
                    <img
                      src={post.coverImage || "/images/studio-direction.jpg"}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-medium text-[#3E206D] shadow-sm">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <h3 className="text-[18px] font-semibold leading-snug text-[#241142] group-hover:text-[#6B3BB3] transition-colors">
                      {post.title}
                    </h3>
                    <div className="mt-4 flex items-center justify-between text-[12px] text-[#5A4C70]">
                      <span>{post.readTime}</span>
                      <span className="font-medium text-[#6B3BB3]">Read →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 6. STRATEGY MEETING BOOKING */}
        {hs.showBooking && (
          <div className="bg-[#F3EAF9]/60">
            <BookingSection contact={contact} settings={settings} />
          </div>
        )}
      </main>

      <SiteFooter settings={settings} />
    </div>
  );
}
