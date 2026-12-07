"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BlogPost } from "@/lib/types";
import { ArrowRightIcon } from "./Icons";

interface BlogExplorerProps {
  posts: BlogPost[];
}

export function BlogExplorer({ posts }: BlogExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));
    return ["All", ...unique];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catOk =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, selectedCategory, query]);

  if (!posts.length) {
    return (
      <div className="rounded-3xl border border-[#3E206D]/12 bg-[#F3EAF9]/40 p-10 text-center">
        <p className="text-[16px] font-medium text-[#241142]">
          Articles coming soon.
        </p>
        <p className="mt-1 text-[14px] text-[#5A4C70]">
          Publish SEO articles from the Admin Portal to populate your Growth Journal.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Category Pills & Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#3E206D] text-white"
                    : "bg-[#F3EAF9] text-[#3E206D] hover:bg-[#E7D8F6]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="w-full sm:w-64">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles or topics..."
            aria-label="Search blog articles"
            className="w-full rounded-full border border-[#3E206D]/18 bg-[#FAF8FD] px-4 py-2 text-[13px] text-[#241142] placeholder:text-[#5A4C70]/70 focus:border-[#6B3BB3] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#3E206D]/10 bg-[#FAF8FD] p-8 text-center text-[14px] text-[#5A4C70]">
          No articles match your search.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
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

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-2 text-[12px] text-[#5A4C70]">
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 text-[19px] font-semibold leading-snug text-[#241142] group-hover:text-[#6B3BB3] transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[#5A4C70]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#3E206D]/8 pt-4 text-[13px] font-medium text-[#3E206D]">
                  <span>{post.authorName}</span>
                  <span className="inline-flex items-center gap-1 text-[#6B3BB3] group-hover:translate-x-0.5 transition-transform">
                    Read <ArrowRightIcon className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
