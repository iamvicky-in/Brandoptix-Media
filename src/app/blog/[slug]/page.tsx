import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteContent } from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";

export const dynamic = "force-dynamic";

function headingToId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteContent();
  const post = (content.blogPosts || []).find(
    (p) => (p.slug === slug || p.id === slug) && p.published !== false
  );

  if (!post) {
    return { title: "Article Not Found" };
  }

  const baseUrl = (
    content.seo?.siteUrl || "https://media.brandoptix.in"
  ).replace(/\/+$/, "");
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const image = post.coverImage || "/images/studio-direction.jpg";

  return {
    title,
    description,
    keywords: post.tags || [],
    authors: [{ name: post.authorName }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `${baseUrl}/blog/${post.slug}`,
      title,
      description,
      publishedTime: post.publishedAt,
      authors: [post.authorName],
      tags: post.tags,
      images: [
        {
          url: image,
          width: 1200,
          height: 675,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const content = await getSiteContent();
  const { settings, seo } = content;
  const posts = (content.blogPosts || []).filter((p) => p.published !== false);

  const post = posts.find((p) => p.slug === slug || p.id === slug);
  if (!post) notFound();

  const baseUrl = (seo?.siteUrl || "https://media.brandoptix.in").replace(
    /\/+$/,
    ""
  );
  const related = posts.filter((p) => p.id !== post.id).slice(0, 3);

  const blocks = post.content
    .split(/\r?\n\r?\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const tocHeadings = blocks
    .filter((b) => b.startsWith("## "))
    .map((b) => {
      const label = b.replace(/^##\s+/, "").trim();
      return { id: headingToId(label), label };
    });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    image: post.coverImage?.startsWith("http")
      ? post.coverImage
      : `${baseUrl}${post.coverImage || "/images/studio-direction.jpg"}`,
    datePublished: post.publishedAt,
    dateModified: content.updatedAt || post.publishedAt,
    author: {
      "@type": "Person",
      name: post.authorName,
      jobTitle: post.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: settings.brandName,
      url: baseUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`,
    },
    keywords: (post.tags || []).join(", "),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${baseUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${baseUrl}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SeoJsonLd data={articleSchema} />
      <SeoJsonLd data={breadcrumbSchema} />
      <SiteHeader settings={settings} />

      <main className="flex-1">
        <article className="mx-auto max-w-[920px] px-4 pt-12 pb-16 sm:px-6 sm:pt-16">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[13px] text-[#5A4C70]"
          >
            <Link href="/" className="hover:text-[#3E206D]">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#3E206D]">
              Blog
            </Link>
            <span>/</span>
            <span className="truncate max-w-[260px] text-[#241142] font-medium">
              {post.title}
            </span>
          </nav>

          {/* Header Metadata */}
          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#F3EAF9] px-3.5 py-1 text-[12px] font-medium text-[#3E206D]">
                {post.category}
              </span>
              <span className="text-[13px] text-[#5A4C70]">
                <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              </span>
              <span className="text-[13px] text-[#5A4C70]">·</span>
              <span className="text-[13px] text-[#5A4C70]">{post.readTime}</span>
            </div>

            <h1 className="mt-4 text-[30px] sm:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#241142]">
              {post.title}
            </h1>

            <p className="mt-4 text-[17px] leading-relaxed text-[#5A4C70]">
              {post.excerpt}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#3E206D] text-white flex items-center justify-center text-[13px] font-semibold">
                {post.authorName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#241142]">
                  {post.authorName}
                </p>
                <p className="text-[12px] text-[#5A4C70]">{post.authorRole}</p>
              </div>
            </div>
          </header>

          {/* Cover Visual */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#3E206D]/10 bg-[#F3EAF9] aspect-[16/9]">
            <img
              src={post.coverImage || "/images/studio-direction.jpg"}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Table of Contents (if multiple headings) */}
          {tocHeadings.length >= 2 && (
            <div className="mt-8 rounded-2xl border border-[#3E206D]/12 bg-[#F3EAF9]/55 p-5">
              <p className="text-[12px] font-semibold uppercase tracking-wider text-[#6B3BB3]">
                In This Article
              </p>
              <ul className="mt-3 space-y-1.5">
                {tocHeadings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="text-[14px] font-medium text-[#241142] hover:text-[#6B3BB3] transition-colors"
                    >
                      {h.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Body Content */}
          <div className="mt-9 space-y-5 text-[16px] leading-[1.78] text-[#2D2240]">
            {blocks.map((block, idx) => {
              if (block.startsWith("## ")) {
                const headingText = block.replace(/^##\s+/, "").trim();
                return (
                  <h2
                    key={idx}
                    id={headingToId(headingText)}
                    className="pt-4 text-[24px] sm:text-[28px] font-semibold leading-snug text-[#241142]"
                  >
                    {headingText}
                  </h2>
                );
              }
              if (block.startsWith("### ")) {
                return (
                  <h3
                    key={idx}
                    className="pt-2 text-[20px] font-semibold text-[#3E206D]"
                  >
                    {block.replace(/^###\s+/, "").trim()}
                  </h3>
                );
              }
              const lines = block.split(/\r?\n/).map((l) => l.trim());
              if (lines.every((l) => l.startsWith("- ") || l.startsWith("* "))) {
                return (
                  <ul key={idx} className="space-y-2.5 pl-1">
                    {lines.map((line, lIdx) => (
                      <li key={lIdx} className="flex items-start gap-3">
                        <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#6B3BB3]" />
                        <span>{line.replace(/^[-*]\s+/, "")}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return <p key={idx}>{block}</p>;
            })}
          </div>

          {/* Keywords / Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-[#3E206D]/10 pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#3E206D]/15 bg-[#FAF8FD] px-3 py-1 text-[12px] font-medium text-[#3E206D]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* CTA Card */}
          <div className="mt-12 brand-surface-dark rounded-3xl p-7 sm:p-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[22px] sm:text-[28px] font-semibold text-white">
                Ready to apply this to your brand?
              </h2>
              <p className="mt-1.5 max-w-md text-[14px] text-[#F3EAF9]/80">
                Talk to Brandoptix Media about paid acquisition, creative reels, and full-funnel growth.
              </p>
            </div>
            <Link
              href="/contact#book"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#241142] hover:bg-[#A087C7] transition-colors"
            >
              <span>Book a Strategy Call</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </article>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="border-t border-[#3E206D]/10 bg-[#FAF8FD] py-14">
            <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-[24px] sm:text-[30px] font-semibold text-[#241142]">
                  More Growth Insights
                </h2>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#6B3BB3] hover:underline"
                >
                  <span>All Articles</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/blog/${item.slug}`}
                    className="group rounded-2xl border border-[#3E206D]/12 bg-white overflow-hidden transition-shadow hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] bg-[#F3EAF9] overflow-hidden">
                      <img
                        src={item.coverImage || "/images/studio-direction.jpg"}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] font-medium text-[#6B3BB3]">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 text-[16px] font-semibold text-[#241142] group-hover:text-[#6B3BB3]">
                        {item.title}
                      </h3>
                    </div>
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
