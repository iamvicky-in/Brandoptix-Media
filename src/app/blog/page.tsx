import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EyebrowPill } from "@/components/EyebrowPill";
import { BlogExplorer } from "@/components/BlogExplorer";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ArrowUpRightIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const publishedPosts = (content.blogPosts || []).filter(
    (p) => p.published !== false
  );
  const tagPool = Array.from(
    new Set(publishedPosts.flatMap((p) => p.tags || []))
  );
  const baseKeywords = content.seo?.keywords || [];

  return {
    title: "Blog & Growth Insights",
    description:
      content.pages?.blogSubheadline ||
      "Actionable digital marketing, Meta Ads creative testing, reels production, and SEO growth articles by Brandoptix Media.",
    keywords: Array.from(new Set([...tagPool, ...baseKeywords])),
    alternates: { canonical: "/blog" },
    openGraph: {
      title: `Blog & Growth Insights | ${content.settings.brandName}`,
      description:
        content.pages?.blogSubheadline ||
        "Practical playbooks on paid ads, short-form reels, and scalable digital marketing.",
      type: "website",
    },
  };
}

export default async function BlogPage() {
  const content = await getSiteContent();
  const { settings, pages, seo } = content;
  const baseUrl = (seo?.siteUrl || "https://media.brandoptix.in").replace(
    /\/+$/,
    ""
  );

  const publishedPosts = (content.blogPosts || [])
    .filter((p) => p.published !== false)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${settings.brandName} Growth Journal`,
    description: pages?.blogSubheadline || seo?.defaultDescription,
    url: `${baseUrl}/blog`,
    publisher: {
      "@type": "Organization",
      name: settings.brandName,
      url: baseUrl,
    },
    blogPost: publishedPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      datePublished: post.publishedAt,
      url: `${baseUrl}/blog/${post.slug}`,
      author: {
        "@type": "Person",
        name: post.authorName,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SeoJsonLd data={blogSchema} />
      <SiteHeader settings={settings} />

      <main className="flex-1">
        <section className="mx-auto max-w-[1220px] px-4 pt-14 pb-10 sm:px-6 sm:pt-20">
          <EyebrowPill
            label={pages?.blogEyebrow || "Growth Journal & SEO Insights"}
          />
          <h1 className="mt-4 max-w-3xl text-[34px] sm:text-[48px] font-semibold leading-[1.08] text-[#241142]">
            {pages?.blogHeadline ||
              "Practical playbooks on paid ads, reels & brand growth."}
          </h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#5A4C70]">
            {pages?.blogSubheadline ||
              "Actionable strategies, creative frameworks, and campaign lessons from the Brandoptix Media team."}
          </p>
        </section>

        <section className="mx-auto max-w-[1220px] px-4 pb-20 sm:px-6">
          <BlogExplorer posts={publishedPosts} />
        </section>

        <section className="mx-auto max-w-[1220px] px-4 pb-20 sm:px-6">
          <div className="brand-surface-dark rounded-3xl p-8 sm:p-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[24px] sm:text-[32px] font-semibold text-white">
                Want us to build &amp; scale your growth engine?
              </h2>
              <p className="mt-2 max-w-lg text-[14px] text-[#F3EAF9]/80">
                Book a quick 20-minute strategy session with Brandoptix Media.
              </p>
            </div>
            <Link
              href="/contact#book"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#241142] hover:bg-[#A087C7] transition-colors"
            >
              <span>Book a Meeting</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter settings={settings} />
    </div>
  );
}
