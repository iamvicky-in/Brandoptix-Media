"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BlogPost,
  BookingRequest,
  BookingStatus,
  CaseStudy,
  HomeSectionsConfig,
  NavLinkItem,
  ServiceItem,
  SiteContent,
  SocialReelItem,
  SocialShowcaseConfig,
  SubpagesContent,
  ThemeSettings,
  VideoShowcaseItem,
} from "@/lib/types";
import { BrandLogo } from "../BrandLogo";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  CheckIcon,
  PlusIcon,
  TrashIcon,
} from "../Icons";

interface AdminDashboardProps {
  initialContent: SiteContent;
  initialBookings: BookingRequest[];
}

type AdminTab =
  | "bookings"
  | "identity"
  | "customize"
  | "home"
  | "services"
  | "work"
  | "videos"
  | "blog"
  | "about";

const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  { href: "/services", label: "Services", enabled: true },
  { href: "/work", label: "Work", enabled: true },
  { href: "/blog", label: "Blog", enabled: true },
  { href: "/about", label: "About", enabled: true },
  { href: "/contact", label: "Contact", enabled: true },
];

const DEFAULT_HOME_SECTIONS: HomeSectionsConfig = {
  showBrandLogos: true,
  brandLogosTitle: "Trusted By Growing Brands",
  showServices: true,
  servicesTitle: "What We Do",
  servicesCtaLabel: "All Services",
  showWork: true,
  workTitle: "Selected Work",
  workCtaLabel: "All Case Studies",
  showTestimonials: true,
  testimonialsTitle: "Client Stories",
  showTestimonialVideos: true,
  showTestimonialQuotes: true,
  showSocialReels: true,
  showBlog: true,
  blogTitle: "Latest Growth Insights",
  blogCtaLabel: "All Articles",
  showBooking: true,
};

const DEFAULT_SOCIAL_SHOWCASE: SocialShowcaseConfig = {
  eyebrow: "Studio Reels",
  title: "Stories, shoots & campaign cuts from our desk.",
  description: "Click any reel cover to open the video directly.",
  ctaLabel: "Watch More Reels",
  ctaUrl: "https://www.instagram.com/brandoptix/",
  reelsEyebrow: "our reels",
  reels: [],
};

const DEFAULT_PAGES: SubpagesContent = {
  servicesEyebrow: "Our Services",
  servicesHeadline: "Built to capture attention and convert demand.",
  servicesSubheadline:
    "Explore each service below or click any video card to watch original campaign examples.",
  servicesVideosHeading: "Service Video Links (Opens Original)",
  workEyebrow: "Our Work",
  workHeadline: "Work That Drives Results",
  workSubheadline:
    "Click any case study card to read the full breakdown and measurable outcomes.",
  blogEyebrow: "Growth Journal & SEO Insights",
  blogHeadline: "Practical playbooks on paid ads, reels & brand growth.",
  blogSubheadline:
    "Actionable strategies, creative frameworks, and campaign lessons from the Brandoptix Media team.",
};

const DEFAULT_THEME: ThemeSettings = {
  plumDeep: "#3E206D",
  violetPrimary: "#6B3BB3",
  lavenderSoft: "#F3EAF9",
  lilacAccent: "#A087C7",
  showPreloader: true,
};

const BOOKING_STATUSES: BookingStatus[] = [
  "New",
  "Scheduled",
  "Completed",
  "Archived",
];

function InputLabel({ label }: { label: string }) {
  return (
    <label className="block text-[12px] font-medium text-[#161616] mb-1">
      {label}
    </label>
  );
}

const inputCls =
  "w-full rounded-[4px] border border-[#161616]/18 bg-[#FAF8FD] px-3 py-2 text-[13px] text-[#161616] focus:border-[#6B3BB3] focus:bg-white focus:outline-none";

export function AdminDashboard({
  initialContent,
  initialBookings,
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("bookings");
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [bookings, setBookings] = useState<BookingRequest[]>(initialBookings);
  const [bookingFilter, setBookingFilter] = useState<"All" | BookingStatus>("All");

  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );

  function showToast(type: "ok" | "err", msg: string) {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  }

  function updateContent(updater: (prev: SiteContent) => SiteContent) {
    setContent((prev) => updater(prev));
    setDirty(true);
  }

  async function saveAllChanges() {
    setSaving(true);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("err", data.error || "Could not save changes.");
        setSaving(false);
        return;
      }
      setContent(data);
      setDirty(false);
      showToast("ok", "Live website updated and published.");
      router.refresh();
    } catch {
      showToast("err", "Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  async function refreshBookings() {
    try {
      const res = await fetch("/api/bookings");
      if (res.ok) {
        const list = (await res.json()) as BookingRequest[];
        setBookings(list);
      }
    } catch {
      // ignore
    }
  }

  async function updateBooking(
    id: string,
    patch: { status?: BookingStatus; adminNotes?: string }
  ) {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) {
        showToast("err", "Could not update request.");
        return;
      }
      const updated = (await res.json()) as BookingRequest;
      setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
      showToast("ok", "Meeting request updated.");
    } catch {
      showToast("err", "Network error updating request.");
    }
  }

  async function deleteBooking(id: string) {
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
      if (res.ok) {
        setBookings((prev) => prev.filter((b) => b.id !== id));
        showToast("ok", "Request removed.");
      }
    } catch {
      showToast("err", "Could not delete request.");
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  }

  const newCount = bookings.filter((b) => b.status === "New").length;
  const visibleBookings =
    bookingFilter === "All"
      ? bookings
      : bookings.filter((b) => b.status === bookingFilter);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8FD]">
      {/* Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#161616]/12 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[70px] max-w-[1380px] items-center justify-between px-4 sm:px-8 gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo
              theme="light"
              compact
              logoUrl={content.settings.logoLightUrl}
            />
            <span className="hidden sm:inline-block rounded-[3px] bg-[#F3EAF9] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#6B3BB3]">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {activeTab !== "bookings" && (
              <button
                type="button"
                onClick={saveAllChanges}
                disabled={saving}
                className={`inline-flex items-center gap-1.5 rounded-[4px] px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
                  dirty
                    ? "bg-[#6B3BB3] text-white hover:bg-[#532A91]"
                    : "bg-[#161616] text-white hover:bg-[#2A2A2A]"
                }`}
              >
                <CheckIcon className="w-4 h-4" />
                <span>
                  {saving
                    ? "Saving..."
                    : dirty
                    ? "Save & Publish Changes"
                    : "Save Changes"}
                </span>
              </button>
            )}

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1 rounded-[4px] border border-[#161616]/18 px-3.5 py-2 text-[13px] font-medium text-[#161616] hover:bg-[#161616]/[0.04]"
            >
              <span>View Live Site</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-[4px] border border-[#161616]/15 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[#52505A] hover:text-[#161616] cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 flex items-center gap-1 overflow-x-auto border-t border-[#161616]/8">
          {(
            [
              { id: "bookings", label: "Meeting Requests", badge: newCount },
              { id: "identity", label: "Identity, SEO & Brands" },
              { id: "customize", label: "Nav, Pages & Theme" },
              { id: "home", label: "Home & Sections" },
              { id: "services", label: "Services" },
              { id: "work", label: "Work & Case Studies" },
              { id: "videos", label: "Reels & Videos" },
              { id: "blog", label: "Blog & SEO Posts" },
              { id: "about", label: "About, Team & Booking" },
            ] as { id: AdminTab; label: string; badge?: number }[]
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 whitespace-nowrap px-4 py-3 text-[13px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-[#6B3BB3]"
                    : "text-[#52505A] hover:text-[#161616]"
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.badge === "number" && tab.badge > 0 && (
                  <span className="rounded-full bg-[#6B3BB3] px-2 py-0.5 font-mono text-[10px] text-white">
                    {tab.badge}
                  </span>
                )}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#6B3BB3]" />
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50">
          <div
            className={`rounded-[6px] px-4 py-3 text-[13px] font-medium shadow-lg border ${
              toast.type === "ok"
                ? "bg-[#161616] text-white border-[#6B3BB3]"
                : "bg-red-600 text-white border-red-700"
            }`}
          >
            {toast.msg}
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-8 sm:px-8">
        {/* TAB 1: MEETING REQUESTS */}
        {activeTab === "bookings" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-[24px] font-medium text-[#161616]">
                  Strategy Meeting & Contact Requests
                </h1>
                <p className="text-[14px] text-[#52505A]">
                  All submissions from the Home and Contact booking forms appear here immediately.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(["All", ...BOOKING_STATUSES] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setBookingFilter(status)}
                    className={`rounded-[4px] px-3 py-1.5 text-[12px] font-medium cursor-pointer ${
                      bookingFilter === status
                        ? "bg-[#161616] text-white"
                        : "border border-[#161616]/15 bg-white text-[#52505A] hover:text-[#161616]"
                    }`}
                  >
                    {status}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={refreshBookings}
                  className="rounded-[4px] border border-[#6B3BB3]/40 bg-[#F3EAF9] px-3 py-1.5 font-mono text-[11px] text-[#6B3BB3] hover:bg-[#6B3BB3] hover:text-white transition-colors cursor-pointer"
                >
                  Refresh
                </button>
              </div>
            </div>

            {visibleBookings.length === 0 ? (
              <div className="rounded-[10px] border border-dashed border-[#161616]/20 bg-white p-12 text-center">
                <CalendarIcon className="mx-auto w-7 h-7 text-[#6B3BB3]" />
                <h2 className="mt-3 text-[18px] font-medium text-[#161616]">
                  No meeting requests yet
                </h2>
                <p className="mt-1 text-[14px] text-[#52505A]">
                  Requests submitted on <Link href="/contact#book" className="text-[#6B3BB3] underline">/contact</Link> or the homepage will show up here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {visibleBookings.map((req) => (
                  <BookingCard
                    key={req.id}
                    booking={req}
                    onUpdate={updateBooking}
                    onDelete={deleteBooking}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: IDENTITY & CONTACT */}
        {activeTab === "identity" && (
          <div className="max-w-4xl space-y-6">
            <SectionCard title="Brand Identity & Contact Details">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <InputLabel label="Brand Name" />
                  <input
                    className={inputCls}
                    value={content.settings.brandName}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, brandName: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Parent Attribution" />
                  <input
                    className={inputCls}
                    value={content.settings.parentAttribution}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          parentAttribution: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Studio Tagline" />
                  <input
                    className={inputCls}
                    value={content.settings.tagline}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, tagline: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2 grid gap-4 sm:grid-cols-3 pt-3 border-t border-[#161616]/10">
                  <div>
                    <InputLabel label="Header Logo (SVG / PNG / GIF)" />
                    <MediaUploadField
                      kind="image"
                      value={content.settings.logoLightUrl || ""}
                      onChange={(url) =>
                        updateContent((p) => ({
                          ...p,
                          settings: { ...p.settings, logoLightUrl: url },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Footer Dark Logo (SVG / PNG / GIF)" />
                    <MediaUploadField
                      kind="image"
                      value={content.settings.logoDarkUrl || ""}
                      onChange={(url) =>
                        updateContent((p) => ({
                          ...p,
                          settings: { ...p.settings, logoDarkUrl: url },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Loading Animation Logo (SVG / GIF / PNG)" />
                    <MediaUploadField
                      kind="image"
                      value={content.settings.preloaderLogoUrl || ""}
                      onChange={(url) =>
                        updateContent((p) => ({
                          ...p,
                          settings: { ...p.settings, preloaderLogoUrl: url },
                        }))
                      }
                    />
                  </div>
                </div>
                <div>
                  <InputLabel label="Contact Email" />
                  <input
                    className={inputCls}
                    value={content.settings.email}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, email: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Phone Number" />
                  <input
                    className={inputCls}
                    value={content.settings.phone}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, phone: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="WhatsApp Number (digits with country code)" />
                  <input
                    className={inputCls}
                    value={content.settings.whatsappNumber}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          whatsappNumber: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Studio Location" />
                  <input
                    className={inputCls}
                    value={content.settings.location}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, location: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Service Reach Copy" />
                  <input
                    className={inputCls}
                    value={content.settings.serviceReach}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          serviceReach: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Parent Company Website URL" />
                  <input
                    className={inputCls}
                    value={content.settings.parentWebsiteUrl}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          parentWebsiteUrl: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Client CRM Portal URL" />
                  <input
                    className={inputCls}
                    value={content.settings.crmLoginUrl}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, crmLoginUrl: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Social Channels & Ticker Bar">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <InputLabel label="Instagram URL" />
                  <input
                    className={inputCls}
                    value={content.settings.social.instagram}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          social: {
                            ...p.settings.social,
                            instagram: e.target.value,
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="LinkedIn URL" />
                  <input
                    className={inputCls}
                    value={content.settings.social.linkedin}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          social: {
                            ...p.settings.social,
                            linkedin: e.target.value,
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="YouTube URL" />
                  <input
                    className={inputCls}
                    value={content.settings.social.youtube}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          social: {
                            ...p.settings.social,
                            youtube: e.target.value,
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Facebook URL" />
                  <input
                    className={inputCls}
                    value={content.settings.social.facebook}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          social: {
                            ...p.settings.social,
                            facebook: e.target.value,
                          },
                        },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Marquee Ticker Items (one per line)" />
                  <LinesTextarea
                    rows={4}
                    className={inputCls}
                    items={content.settings.tickerItems}
                    onChangeItems={(items) =>
                      updateContent((p) => ({
                        ...p,
                        settings: {
                          ...p.settings,
                          tickerItems: items,
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </SectionCard>

            <SectionCard title="SEO & Search Engine Settings">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <InputLabel label="Website Canonical URL (e.g. https://media.brandoptix.in)" />
                  <input
                    className={inputCls}
                    value={content.seo?.siteUrl || "https://media.brandoptix.in"}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        seo: {
                          siteUrl: e.target.value,
                          defaultTitle: p.seo?.defaultTitle || "",
                          defaultDescription: p.seo?.defaultDescription || "",
                          keywords: p.seo?.keywords || [],
                          ogImage: p.seo?.ogImage || "/images/studio-direction.jpg",
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Social Share (OG) Image" />
                  <MediaUploadField
                    kind="image"
                    value={content.seo?.ogImage || "/images/studio-direction.jpg"}
                    onChange={(url) =>
                      updateContent((p) => ({
                        ...p,
                        seo: {
                          siteUrl: p.seo?.siteUrl || "https://media.brandoptix.in",
                          defaultTitle: p.seo?.defaultTitle || "",
                          defaultDescription: p.seo?.defaultDescription || "",
                          keywords: p.seo?.keywords || [],
                          ogImage: url,
                        },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Default SEO Title" />
                  <input
                    className={inputCls}
                    value={
                      content.seo?.defaultTitle ||
                      "Brandoptix Media — Digital Marketing & Creative Agency by Brandoptix"
                    }
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        seo: {
                          siteUrl: p.seo?.siteUrl || "https://media.brandoptix.in",
                          defaultTitle: e.target.value,
                          defaultDescription: p.seo?.defaultDescription || "",
                          keywords: p.seo?.keywords || [],
                          ogImage: p.seo?.ogImage || "/images/studio-direction.jpg",
                        },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Meta Description (150-160 characters ideal)" />
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={
                      content.seo?.defaultDescription ||
                      "Brandoptix Media by Brandoptix delivers performance marketing, social media management, and creative video production."
                    }
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        seo: {
                          siteUrl: p.seo?.siteUrl || "https://media.brandoptix.in",
                          defaultTitle: p.seo?.defaultTitle || "",
                          defaultDescription: e.target.value,
                          keywords: p.seo?.keywords || [],
                          ogImage: p.seo?.ogImage || "/images/studio-direction.jpg",
                        },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="SEO Keywords (comma-separated)" />
                  <CommaInput
                    className={inputCls}
                    items={content.seo?.keywords || []}
                    onChangeItems={(items) =>
                      updateContent((p) => ({
                        ...p,
                        seo: {
                          siteUrl: p.seo?.siteUrl || "https://media.brandoptix.in",
                          defaultTitle: p.seo?.defaultTitle || "",
                          defaultDescription: p.seo?.defaultDescription || "",
                          keywords: items,
                          ogImage: p.seo?.ogImage || "/images/studio-direction.jpg",
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title={`Brand Logo Section (${(content.clientBrands || []).length})`}
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateContent((p) => ({
                      ...p,
                      clientBrands: [
                        ...(p.clientBrands || []),
                        {
                          id: `br_${Date.now()}`,
                          name: "New Brand",
                          logoUrl: "",
                          url: "",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-[4px] bg-[#6B3BB3] px-3 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span>Add Brand</span>
                </button>
              }
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {(content.clientBrands || []).map((brand, bIdx) => (
                  <div
                    key={brand.id}
                    className="rounded-[6px] border border-[#161616]/12 bg-[#FAF8FD] p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-[#6B3BB3]">
                        BRAND {bIdx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            clientBrands: (p.clientBrands || []).filter(
                              (item) => item.id !== brand.id
                            ),
                          }))
                        }
                        className="text-[11px] text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <div>
                      <InputLabel label="Brand Name" />
                      <input
                        className={inputCls}
                        value={brand.name}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.clientBrands || [])];
                            next[bIdx] = { ...next[bIdx], name: e.target.value };
                            return { ...p, clientBrands: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Logo Image (PNG / SVG)" />
                      <MediaUploadField
                        kind="image"
                        value={brand.logoUrl || ""}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...(p.clientBrands || [])];
                            next[bIdx] = { ...next[bIdx], logoUrl: url };
                            return { ...p, clientBrands: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Website URL (optional)" />
                      <input
                        className={inputCls}
                        value={brand.url || ""}
                        placeholder="https://..."
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.clientBrands || [])];
                            next[bIdx] = { ...next[bIdx], url: e.target.value };
                            return { ...p, clientBrands: next };
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        )}

        {/* TAB 2B: NAV, SUBPAGES, THEME & JSON BACKUP */}
        {activeTab === "customize" && (
          <div className="max-w-5xl space-y-6">
            <div>
              <h1 className="text-[22px] font-medium text-[#161616]">
                Navigation, Pages &amp; Theme
              </h1>
              <p className="text-[13px] text-[#52505A]">
                Customize header links, header CTA button, subpage headings, Brandoptix color palette, preloader animation, and JSON backups.
              </p>
            </div>

            <SectionCard
              title={`Header Navigation Menu (${(content.settings.navLinks || DEFAULT_NAV_LINKS).length})`}
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateContent((p) => ({
                      ...p,
                      settings: {
                        ...p.settings,
                        navLinks: [
                          ...(p.settings.navLinks || DEFAULT_NAV_LINKS),
                          { href: "/services", label: "New Link", enabled: true },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-[4px] bg-[#6B3BB3] px-3 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span>Add Nav Link</span>
                </button>
              }
            >
              <div className="space-y-3">
                {(content.settings.navLinks || DEFAULT_NAV_LINKS).map((item, nIdx, arr) => (
                  <div
                    key={`${item.href}-${nIdx}`}
                    className="grid gap-3 sm:grid-cols-12 items-end rounded-[6px] border border-[#161616]/12 bg-[#FAF8FD] p-3"
                  >
                    <div className="sm:col-span-4">
                      <InputLabel label="Label" />
                      <input
                        className={inputCls}
                        value={item.label}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.settings.navLinks || DEFAULT_NAV_LINKS)];
                            next[nIdx] = { ...next[nIdx], label: e.target.value };
                            return { ...p, settings: { ...p.settings, navLinks: next } };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <InputLabel label="Route / URL" />
                      <input
                        className={inputCls}
                        value={item.href}
                        placeholder="/services"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.settings.navLinks || DEFAULT_NAV_LINKS)];
                            next[nIdx] = { ...next[nIdx], href: e.target.value };
                            return { ...p, settings: { ...p.settings, navLinks: next } };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-4 flex items-center justify-between gap-2 pb-1">
                      <label className="inline-flex items-center gap-2 text-[12px] font-medium text-[#161616] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.enabled}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...(p.settings.navLinks || DEFAULT_NAV_LINKS)];
                              next[nIdx] = { ...next[nIdx], enabled: e.target.checked };
                              return { ...p, settings: { ...p.settings, navLinks: next } };
                            })
                          }
                        />
                        <span>Visible</span>
                      </label>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={nIdx === 0}
                          onClick={() =>
                            updateContent((p) => {
                              const next = [...(p.settings.navLinks || DEFAULT_NAV_LINKS)];
                              const [moved] = next.splice(nIdx, 1);
                              next.splice(nIdx - 1, 0, moved);
                              return { ...p, settings: { ...p.settings, navLinks: next } };
                            })
                          }
                          className="rounded border border-[#161616]/15 bg-white px-2 py-1 text-[11px] disabled:opacity-40 cursor-pointer"
                          title="Move Left / Up"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          disabled={nIdx === arr.length - 1}
                          onClick={() =>
                            updateContent((p) => {
                              const next = [...(p.settings.navLinks || DEFAULT_NAV_LINKS)];
                              const [moved] = next.splice(nIdx, 1);
                              next.splice(nIdx + 1, 0, moved);
                              return { ...p, settings: { ...p.settings, navLinks: next } };
                            })
                          }
                          className="rounded border border-[#161616]/15 bg-white px-2 py-1 text-[11px] disabled:opacity-40 cursor-pointer"
                          title="Move Right / Down"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => {
                              const next = (p.settings.navLinks || DEFAULT_NAV_LINKS).filter(
                                (_, i) => i !== nIdx
                              );
                              return { ...p, settings: { ...p.settings, navLinks: next } };
                            })
                          }
                          className="rounded border border-red-200 bg-white px-2 py-1 text-[11px] text-red-600 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-[#161616]/10 grid gap-4 sm:grid-cols-3">
                <div>
                  <InputLabel label="Header Button Label" />
                  <input
                    className={inputCls}
                    value={content.settings.headerCtaLabel || "Book a Meeting"}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, headerCtaLabel: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Header Button Link" />
                  <input
                    className={inputCls}
                    value={content.settings.headerCtaHref || "/contact#book"}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, headerCtaHref: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Footer Attribution Text" />
                  <input
                    className={inputCls}
                    value={content.settings.footerPoweredBy || "Powered by Brandoptix"}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        settings: { ...p.settings, footerPoweredBy: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Subpages Headlines & Copy (/services, /work, /tools)">
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <h3 className="sm:col-span-2 text-[13px] font-semibold text-[#3E206D]">
                    Services Page (/services)
                  </h3>
                  <div>
                    <InputLabel label="Eyebrow" />
                    <input
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).servicesEyebrow}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: { ...(p.pages || DEFAULT_PAGES), servicesEyebrow: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Service Video Section Heading" />
                    <input
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).servicesVideosHeading}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: {
                            ...(p.pages || DEFAULT_PAGES),
                            servicesVideosHeading: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <InputLabel label="Headline" />
                    <input
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).servicesHeadline}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: { ...(p.pages || DEFAULT_PAGES), servicesHeadline: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <InputLabel label="Subheadline" />
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).servicesSubheadline}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: {
                            ...(p.pages || DEFAULT_PAGES),
                            servicesSubheadline: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#161616]/10 grid gap-4 sm:grid-cols-2">
                  <h3 className="sm:col-span-2 text-[13px] font-semibold text-[#3E206D]">
                    Work / Portfolio Page (/work)
                  </h3>
                  <div>
                    <InputLabel label="Eyebrow" />
                    <input
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).workEyebrow}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: { ...(p.pages || DEFAULT_PAGES), workEyebrow: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Headline" />
                    <input
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).workHeadline}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: { ...(p.pages || DEFAULT_PAGES), workHeadline: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <InputLabel label="Subheadline" />
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).workSubheadline}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: { ...(p.pages || DEFAULT_PAGES), workSubheadline: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#161616]/10 grid gap-4 sm:grid-cols-2">
                  <h3 className="sm:col-span-2 text-[13px] font-semibold text-[#3E206D]">
                    Blog Page (/blog)
                  </h3>
                  <div>
                    <InputLabel label="Eyebrow" />
                    <input
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).blogEyebrow || ""}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: { ...(p.pages || DEFAULT_PAGES), blogEyebrow: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Headline" />
                    <input
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).blogHeadline || ""}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: { ...(p.pages || DEFAULT_PAGES), blogHeadline: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <InputLabel label="Subheadline" />
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={(content.pages || DEFAULT_PAGES).blogSubheadline || ""}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          pages: { ...(p.pages || DEFAULT_PAGES), blogSubheadline: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title="Theme Colors & Preloader Animation"
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateContent((p) => ({
                      ...p,
                      theme: { ...DEFAULT_THEME },
                    }))
                  }
                  className="text-[12px] font-medium text-[#6B3BB3] hover:underline cursor-pointer"
                >
                  Reset Brandoptix Defaults
                </button>
              }
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {(
                  [
                    { key: "plumDeep", label: "Deep Plum (Dark Sections & Headers)" },
                    { key: "violetPrimary", label: "Primary Violet (Buttons & Highlights)" },
                    { key: "lavenderSoft", label: "Soft Lavender (Tint Backgrounds)" },
                    { key: "lilacAccent", label: "Lilac Accent (Secondary Borders & Glow)" },
                  ] as const
                ).map(({ key, label }) => {
                  const themeVal = (content.theme || DEFAULT_THEME)[key];
                  return (
                    <div key={key}>
                      <InputLabel label={label} />
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={themeVal}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              theme: { ...(p.theme || DEFAULT_THEME), [key]: e.target.value },
                            }))
                          }
                          className="h-9 w-12 shrink-0 cursor-pointer rounded border border-[#161616]/15 bg-white p-0.5"
                        />
                        <input
                          className={inputCls}
                          value={themeVal}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              theme: { ...(p.theme || DEFAULT_THEME), [key]: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </div>
                  );
                })}
                <div className="sm:col-span-2 pt-2">
                  <label className="inline-flex items-center gap-2.5 text-[13px] font-medium text-[#161616] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={(content.theme || DEFAULT_THEME).showPreloader}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          theme: {
                            ...(p.theme || DEFAULT_THEME),
                            showPreloader: e.target.checked,
                          },
                        }))
                      }
                    />
                    <span>Show Logo Loading Animation when visitors open the website</span>
                  </label>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Full Site Backup & JSON Restore">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(content, null, 2)], {
                      type: "application/json",
                    });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `brandoptix-site-backup-${new Date()
                      .toISOString()
                      .slice(0, 10)}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                    showToast("ok", "Site content backup downloaded.");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#3E206D] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#6B3BB3] cursor-pointer"
                >
                  <span>Download JSON Backup</span>
                </button>

                <label className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#161616]/18 bg-white px-4 py-2 text-[13px] font-medium text-[#161616] hover:bg-[#F3EAF9] cursor-pointer">
                  <span>Import JSON Backup</span>
                  <input
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = () => {
                        try {
                          const parsed = JSON.parse(String(reader.result)) as SiteContent;
                          if (!parsed || !parsed.settings || !parsed.hero) {
                            showToast("err", "Invalid site backup JSON format.");
                            return;
                          }
                          updateContent(() => parsed);
                          showToast(
                            "ok",
                            "Backup loaded into editor. Click Save & Publish Changes to go live."
                          );
                        } catch {
                          showToast("err", "Could not parse JSON file.");
                        }
                      };
                      reader.readAsText(file);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </SectionCard>
          </div>
        )}

        {/* TAB 3: HOME & SECTIONS */}
        {activeTab === "home" && (
          <div className="max-w-4xl space-y-6">
            <SectionCard title="Homepage Sections Visibility & Headings">
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { key: "showBrandLogos", label: "Show Client Brand Logos Section" },
                    { key: "showServices", label: "Show What We Do / Services Showcase" },
                    { key: "showWork", label: "Show Selected Work / Case Studies" },
                    { key: "showTestimonials", label: "Show Client Stories Section" },
                    { key: "showTestimonialVideos", label: "Show 9:16 Video Reels inside Stories" },
                    { key: "showTestimonialQuotes", label: "Show Written Quote Slider inside Stories" },
                    { key: "showSocialReels", label: "Show Our Social Media Reels Showcase" },
                    { key: "showBlog", label: "Show Latest Growth Insights (Blog)" },
                    { key: "showBooking", label: "Show Book a Meeting Section at Bottom" },
                  ].map(({ key, label }) => {
                    const hs = content.homeSections || DEFAULT_HOME_SECTIONS;
                    const checked = hs[key as keyof HomeSectionsConfig] as boolean;
                    return (
                      <label
                        key={key}
                        className="flex items-center gap-2.5 rounded-[4px] border border-[#161616]/10 bg-[#FAF8FD] px-3 py-2.5 text-[13px] text-[#161616] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            updateContent((p) => ({
                              ...p,
                              homeSections: {
                                ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                                [key]: e.target.checked,
                              },
                            }))
                          }
                        />
                        <span>{label}</span>
                      </label>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-[#161616]/10 grid gap-4 sm:grid-cols-2">
                  <div>
                    <InputLabel label="Brand Logos Section Heading" />
                    <input
                      className={inputCls}
                      value={(content.homeSections || DEFAULT_HOME_SECTIONS).brandLogosTitle}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          homeSections: {
                            ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                            brandLogosTitle: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Client Stories Section Heading" />
                    <input
                      className={inputCls}
                      value={(content.homeSections || DEFAULT_HOME_SECTIONS).testimonialsTitle}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          homeSections: {
                            ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                            testimonialsTitle: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Services Section Heading" />
                    <input
                      className={inputCls}
                      value={(content.homeSections || DEFAULT_HOME_SECTIONS).servicesTitle}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          homeSections: {
                            ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                            servicesTitle: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Services Section Link Label" />
                    <input
                      className={inputCls}
                      value={(content.homeSections || DEFAULT_HOME_SECTIONS).servicesCtaLabel}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          homeSections: {
                            ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                            servicesCtaLabel: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Case Studies Section Heading" />
                    <input
                      className={inputCls}
                      value={(content.homeSections || DEFAULT_HOME_SECTIONS).workTitle}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          homeSections: {
                            ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                            workTitle: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Case Studies Link Label" />
                    <input
                      className={inputCls}
                      value={(content.homeSections || DEFAULT_HOME_SECTIONS).workCtaLabel}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          homeSections: {
                            ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                            workCtaLabel: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Blog Section Heading" />
                    <input
                      className={inputCls}
                      value={(content.homeSections || DEFAULT_HOME_SECTIONS).blogTitle || ""}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          homeSections: {
                            ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                            blogTitle: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Blog Section Link Label" />
                    <input
                      className={inputCls}
                      value={(content.homeSections || DEFAULT_HOME_SECTIONS).blogCtaLabel || ""}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          homeSections: {
                            ...(p.homeSections || DEFAULT_HOME_SECTIONS),
                            blogCtaLabel: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            </SectionCard>

            <SectionCard title="Hero Section">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <InputLabel label="Eyebrow" />
                  <input
                    className={inputCls}
                    value={content.hero.eyebrow}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, eyebrow: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Hero Main Image (16:10)" />
                  <MediaUploadField
                    kind="image"
                    value={content.hero.heroImage}
                    onChange={(url) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, heroImage: url },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Hero Floating Corner Image (9:12)" />
                  <MediaUploadField
                    kind="image"
                    value={content.hero.secondaryHeroImage || "/images/reel-filming.jpg"}
                    onChange={(url) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, secondaryHeroImage: url },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Hero Headline" />
                  <input
                    className={inputCls}
                    value={content.hero.headline}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, headline: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Hero Subheadline" />
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={content.hero.subheadline}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, subheadline: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Primary CTA Label" />
                  <input
                    className={inputCls}
                    value={content.hero.primaryCtaLabel}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, primaryCtaLabel: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Secondary CTA Label" />
                  <input
                    className={inputCls}
                    value={content.hero.secondaryCtaLabel}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        hero: { ...p.hero, secondaryCtaLabel: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#161616]/10">
                <h3 className="text-[13px] font-semibold text-[#161616] mb-3">
                  Hero Proof Metrics
                </h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {content.hero.proofStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="rounded-[6px] border border-[#161616]/12 p-3 space-y-2"
                    >
                      <input
                        className={inputCls}
                        placeholder="Value"
                        value={stat.value}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.hero.proofStats];
                            next[idx] = { ...next[idx], value: e.target.value };
                            return { ...p, hero: { ...p.hero, proofStats: next } };
                          })
                        }
                      />
                      <input
                        className={inputCls}
                        placeholder="Label"
                        value={stat.label}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.hero.proofStats];
                            next[idx] = { ...next[idx], label: e.target.value };
                            return { ...p, hero: { ...p.hero, proofStats: next } };
                          })
                        }
                      />
                      <input
                        className={inputCls}
                        placeholder="Context"
                        value={stat.context}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.hero.proofStats];
                            next[idx] = { ...next[idx], context: e.target.value };
                            return { ...p, hero: { ...p.hero, proofStats: next } };
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#161616]/10">
                <h3 className="text-[13px] font-semibold text-[#161616] mb-3">
                  Hero Value Pillars
                </h3>
                <div className="grid gap-4 sm:grid-cols-3">
                  {content.hero.pillars.map((pil, idx) => (
                    <div
                      key={idx}
                      className="rounded-[6px] border border-[#161616]/12 p-3 space-y-2"
                    >
                      <input
                        className={inputCls}
                        value={pil.title}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.hero.pillars];
                            next[idx] = { ...next[idx], title: e.target.value };
                            return { ...p, hero: { ...p.hero, pillars: next } };
                          })
                        }
                      />
                      <textarea
                        rows={3}
                        className={inputCls}
                        value={pil.detail}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.hero.pillars];
                            next[idx] = { ...next[idx], detail: e.target.value };
                            return { ...p, hero: { ...p.hero, pillars: next } };
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </SectionCard>

            <SectionCard title="How We Operate (Philosophy & 4-Step Process)">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <InputLabel label="Section Eyebrow" />
                  <input
                    className={inputCls}
                    value={content.philosophy.eyebrow}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        philosophy: { ...p.philosophy, eyebrow: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Section Image" />
                  <MediaUploadField
                    kind="image"
                    value={content.philosophy.image}
                    onChange={(url) =>
                      updateContent((p) => ({
                        ...p,
                        philosophy: { ...p.philosophy, image: url },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Headline" />
                  <input
                    className={inputCls}
                    value={content.philosophy.headline}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        philosophy: { ...p.philosophy, headline: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Lead Paragraph" />
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={content.philosophy.lead}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        philosophy: { ...p.philosophy, lead: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {content.philosophy.steps.map((step, idx) => (
                  <div
                    key={step.index}
                    className="rounded-[6px] border border-[#161616]/12 p-3.5 space-y-2"
                  >
                    <span className="font-mono text-[11px] text-[#6B3BB3]">
                      STEP {step.index}
                    </span>
                    <input
                      className={inputCls}
                      value={step.title}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.philosophy.steps];
                          next[idx] = { ...next[idx], title: e.target.value };
                          return {
                            ...p,
                            philosophy: { ...p.philosophy, steps: next },
                          };
                        })
                      }
                    />
                    <textarea
                      rows={3}
                      className={inputCls}
                      value={step.description}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.philosophy.steps];
                          next[idx] = {
                            ...next[idx],
                            description: e.target.value,
                          };
                          return {
                            ...p,
                            philosophy: { ...p.philosophy, steps: next },
                          };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        )}

        {/* TAB 4: SERVICES */}
        {activeTab === "services" && (
          <div className="max-w-5xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-[22px] font-medium text-[#161616]">
                  Services ({content.services.length})
                </h1>
                <p className="text-[13px] text-[#52505A]">
                  Edit your Performance Marketing and Social & Creative service offerings.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const newSrv: ServiceItem = {
                    id: `srv_${Date.now()}`,
                    index: String(content.services.length + 1).padStart(2, "0"),
                    pillar: "Performance Marketing",
                    title: "New Service Offering",
                    summary: "Describe the strategic value of this service.",
                    platforms: ["Meta Ads", "Google Ads"],
                    deliverables: ["Audit & setup", "Weekly optimization"],
                    idealFor: "Growing businesses",
                    videos: [],
                  };
                  updateContent((p) => ({
                    ...p,
                    services: [...p.services, newSrv],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#6B3BB3] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#532A91] cursor-pointer"
              >
                <PlusIcon className="w-4 h-4" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="space-y-5">
              {content.services.map((srv, idx) => (
                <SectionCard
                  key={srv.id}
                  title={`${srv.index} · ${srv.title}`}
                  action={
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((p) => ({
                          ...p,
                          services: p.services.filter((s) => s.id !== srv.id),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-[12px] text-red-600 hover:underline cursor-pointer"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  }
                >
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <InputLabel label="Index (e.g., 01)" />
                      <input
                        className={inputCls}
                        value={srv.index}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.services];
                            next[idx] = { ...next[idx], index: e.target.value };
                            return { ...p, services: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Pillar" />
                      <select
                        className={inputCls}
                        value={srv.pillar}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.services];
                            next[idx] = {
                              ...next[idx],
                              pillar: e.target.value as ServiceItem["pillar"],
                            };
                            return { ...p, services: next };
                          })
                        }
                      >
                        <option value="Performance Marketing">
                          Performance Marketing
                        </option>
                        <option value="Social & Creative">
                          Social & Creative
                        </option>
                      </select>
                    </div>
                    <div>
                      <InputLabel label="Ideal For" />
                      <input
                        className={inputCls}
                        value={srv.idealFor}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.services];
                            next[idx] = { ...next[idx], idealFor: e.target.value };
                            return { ...p, services: next };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <InputLabel label="Showcase Image (Home Preview Card)" />
                      <MediaUploadField
                        kind="image"
                        value={srv.image || ""}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...p.services];
                            next[idx] = { ...next[idx], image: url };
                            return { ...p, services: next };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <InputLabel label="Service Title" />
                      <input
                        className={inputCls}
                        value={srv.title}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.services];
                            next[idx] = { ...next[idx], title: e.target.value };
                            return { ...p, services: next };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <InputLabel label="Summary" />
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={srv.summary}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.services];
                            next[idx] = { ...next[idx], summary: e.target.value };
                            return { ...p, services: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Platforms (comma-separated)" />
                      <CommaInput
                        className={inputCls}
                        items={srv.platforms}
                        onChangeItems={(items) =>
                          updateContent((p) => {
                            const next = [...p.services];
                            next[idx] = {
                              ...next[idx],
                              platforms: items,
                            };
                            return { ...p, services: next };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <InputLabel label="Deliverables (one per line)" />
                      <LinesTextarea
                        rows={4}
                        className={inputCls}
                        items={srv.deliverables}
                        onChangeItems={(items) =>
                          updateContent((p) => {
                            const next = [...p.services];
                            next[idx] = {
                              ...next[idx],
                              deliverables: items,
                            };
                            return { ...p, services: next };
                          })
                        }
                      />
                    </div>

                    {/* Service Video Link Cards */}
                    <div className="sm:col-span-3 pt-4 border-t border-[#161616]/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[13px] font-semibold text-[#161616]">
                            Service Video Cards ({(srv.videos || []).length})
                          </span>
                          <p className="text-[11px] text-[#52505A]">
                            Clicking these cards on the Services page redirects to the original video link.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => {
                              const next = [...p.services];
                              const currentVideos = next[idx].videos || [];
                              next[idx] = {
                                ...next[idx],
                                videos: [
                                  ...currentVideos,
                                  {
                                    id: `sv_${Date.now()}`,
                                    title: "Campaign Video Sample",
                                    label: "Instagram / YouTube",
                                    videoUrl: "https://www.instagram.com/brandoptix/",
                                    thumbnailUrl: "/images/creative-production.jpg",
                                  },
                                ],
                              };
                              return { ...p, services: next };
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-[4px] bg-[#6B3BB3] px-3 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                        >
                          <PlusIcon className="w-3.5 h-3.5" />
                          <span>Add Video Card</span>
                        </button>
                      </div>

                      {(srv.videos || []).map((sv, vIdx) => (
                        <div
                          key={sv.id}
                          className="grid gap-3 sm:grid-cols-2 rounded-[6px] border border-[#161616]/12 bg-[#FAF8FD] p-3.5"
                        >
                          <div className="sm:col-span-2 flex items-center justify-between">
                            <span className="font-mono text-[11px] text-[#6B3BB3]">
                              VIDEO CARD {vIdx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateContent((p) => {
                                  const next = [...p.services];
                                  next[idx] = {
                                    ...next[idx],
                                    videos: (next[idx].videos || []).filter(
                                      (item) => item.id !== sv.id
                                    ),
                                  };
                                  return { ...p, services: next };
                                })
                              }
                              className="text-[11px] text-red-600 hover:underline cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                          <div>
                            <InputLabel label="Card Title" />
                            <input
                              className={inputCls}
                              value={sv.title}
                              onChange={(e) =>
                                updateContent((p) => {
                                  const next = [...p.services];
                                  const list = [...(next[idx].videos || [])];
                                  list[vIdx] = {
                                    ...list[vIdx],
                                    title: e.target.value,
                                  };
                                  next[idx] = { ...next[idx], videos: list };
                                  return { ...p, services: next };
                                })
                              }
                            />
                          </div>
                          <div>
                            <InputLabel label="Label / Platform" />
                            <input
                              className={inputCls}
                              value={sv.label}
                              onChange={(e) =>
                                updateContent((p) => {
                                  const next = [...p.services];
                                  const list = [...(next[idx].videos || [])];
                                  list[vIdx] = {
                                    ...list[vIdx],
                                    label: e.target.value,
                                  };
                                  next[idx] = { ...next[idx], videos: list };
                                  return { ...p, services: next };
                                })
                              }
                            />
                          </div>
                          <div>
                            <InputLabel label="Thumbnail Image" />
                            <MediaUploadField
                              kind="image"
                              value={sv.thumbnailUrl}
                              onChange={(url) =>
                                updateContent((p) => {
                                  const next = [...p.services];
                                  const list = [...(next[idx].videos || [])];
                                  list[vIdx] = {
                                    ...list[vIdx],
                                    thumbnailUrl: url,
                                  };
                                  next[idx] = { ...next[idx], videos: list };
                                  return { ...p, services: next };
                                })
                              }
                            />
                          </div>
                          <div>
                            <InputLabel label="Original Video URL (Redirect Target)" />
                            <input
                              className={inputCls}
                              value={sv.videoUrl}
                              onChange={(e) =>
                                updateContent((p) => {
                                  const next = [...p.services];
                                  const list = [...(next[idx].videos || [])];
                                  list[vIdx] = {
                                    ...list[vIdx],
                                    videoUrl: e.target.value,
                                  };
                                  next[idx] = { ...next[idx], videos: list };
                                  return { ...p, services: next };
                                })
                              }
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </SectionCard>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: WORK / CASE STUDIES */}
        {activeTab === "work" && (
          <div className="max-w-5xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-[22px] font-medium text-[#161616]">
                  Work & Case Studies ({content.caseStudies.length})
                </h1>
                <p className="text-[13px] text-[#52505A]">
                  Add real client campaigns, outcomes, and toggle which appear on the Home page.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const item: CaseStudy = {
                    id: `cs_${Date.now()}`,
                    slug: `case-study-${Date.now()}`,
                    title: "New Campaign Case Study",
                    clientType: "Client Name / Industry",
                    category: "Full-Funnel Growth",
                    year: "2026",
                    summary: "Concise overview of the campaign and result.",
                    challenge: "Key bottleneck faced by the client.",
                    execution: "What Brandoptix Media built and shipped.",
                    outcomes: [
                      { metric: "3.2x", label: "Campaign Outcome" },
                      { metric: "45%", label: "Efficiency Gain" },
                    ],
                    image: "/images/studio-direction.jpg",
                    featured: true,
                  };
                  updateContent((p) => ({
                    ...p,
                    caseStudies: [item, ...p.caseStudies],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#6B3BB3] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#532A91] cursor-pointer"
              >
                <PlusIcon className="w-4 h-4" />
                <span>Add Case Study</span>
              </button>
            </div>

            <div className="space-y-5">
              {content.caseStudies.map((cs, idx) => (
                <SectionCard
                  key={cs.id}
                  title={cs.title}
                  action={
                    <div className="flex items-center gap-4">
                      <label className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#161616] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={cs.featured}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.caseStudies];
                              next[idx] = {
                                ...next[idx],
                                featured: e.target.checked,
                              };
                              return { ...p, caseStudies: next };
                            })
                          }
                        />
                        <span>Feature on Home</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            caseStudies: p.caseStudies.filter(
                              (item) => item.id !== cs.id
                            ),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-[12px] text-red-600 hover:underline cursor-pointer"
                      >
                        <TrashIcon className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  }
                >
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <InputLabel label="Project Title" />
                      <input
                        className={inputCls}
                        value={cs.title}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.caseStudies];
                            next[idx] = { ...next[idx], title: e.target.value };
                            return { ...p, caseStudies: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Category" />
                      <select
                        className={inputCls}
                        value={cs.category}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.caseStudies];
                            next[idx] = {
                              ...next[idx],
                              category: e.target.value as CaseStudy["category"],
                            };
                            return { ...p, caseStudies: next };
                          })
                        }
                      >
                        <option value="Performance Marketing">
                          Performance Marketing
                        </option>
                        <option value="Social & Creative">
                          Social & Creative
                        </option>
                        <option value="Full-Funnel Growth">
                          Full-Funnel Growth
                        </option>
                      </select>
                    </div>
                    <div>
                      <InputLabel label="Client Name / Industry" />
                      <input
                        className={inputCls}
                        value={cs.clientType}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.caseStudies];
                            next[idx] = {
                              ...next[idx],
                              clientType: e.target.value,
                            };
                            return { ...p, caseStudies: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Year" />
                      <input
                        className={inputCls}
                        value={cs.year}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.caseStudies];
                            next[idx] = { ...next[idx], year: e.target.value };
                            return { ...p, caseStudies: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Cover Image" />
                      <MediaUploadField
                        kind="image"
                        value={cs.image}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...p.caseStudies];
                            next[idx] = { ...next[idx], image: url };
                            return { ...p, caseStudies: next };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <InputLabel label="Summary" />
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={cs.summary}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.caseStudies];
                            next[idx] = { ...next[idx], summary: e.target.value };
                            return { ...p, caseStudies: next };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-3 grid gap-4 sm:grid-cols-2">
                      <div>
                        <InputLabel label="Challenge" />
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={cs.challenge}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.caseStudies];
                              next[idx] = {
                                ...next[idx],
                                challenge: e.target.value,
                              };
                              return { ...p, caseStudies: next };
                            })
                          }
                        />
                      </div>
                      <div>
                        <InputLabel label="Execution" />
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={cs.execution}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.caseStudies];
                              next[idx] = {
                                ...next[idx],
                                execution: e.target.value,
                              };
                              return { ...p, caseStudies: next };
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="sm:col-span-3">
                      <InputLabel label="Outcome Highlights (Metric | Label per line)" />
                      <OutcomesTextarea
                        rows={3}
                        className={inputCls}
                        outcomes={cs.outcomes}
                        onChangeOutcomes={(outcomes) =>
                          updateContent((p) => {
                            const next = [...p.caseStudies];
                            next[idx] = { ...next[idx], outcomes };
                            return { ...p, caseStudies: next };
                          })
                        }
                      />
                    </div>
                  </div>
                </SectionCard>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5B: VIDEOS & REELS */}
        {activeTab === "videos" && (
          <div className="max-w-5xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-[22px] font-medium text-[#161616]">
                  Videos & Reels ({content.videos.length})
                </h1>
                <p className="text-[13px] text-[#52505A]">
                  Attach client testimonial videos, brand films, or reels (supports YouTube, Vimeo, Google Drive, MP4, or Instagram links).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const vid: VideoShowcaseItem = {
                    id: `vid_${Date.now()}`,
                    title: "New Video Showcase",
                    category: "Client Testimonial",
                    clientOrLabel: "Client / Project Name",
                    duration: "0:06",
                    videoUrl: "/videos/brandoptix-showreel.mp4",
                    thumbnailUrl: "/images/creative-production.jpg",
                    featured: true,
                  };
                  updateContent((p) => ({
                    ...p,
                    videos: [vid, ...p.videos],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#6B3BB3] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#532A91] cursor-pointer"
              >
                <PlusIcon className="w-4 h-4" />
                <span>Add Video</span>
              </button>
            </div>

            <div className="space-y-5">
              {content.videos.map((vid, idx) => (
                <SectionCard
                  key={vid.id}
                  title={vid.title}
                  action={
                    <div className="flex items-center gap-4">
                      <label className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#161616] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={vid.featured}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...p.videos];
                              next[idx] = {
                                ...next[idx],
                                featured: e.target.checked,
                              };
                              return { ...p, videos: next };
                            })
                          }
                        />
                        <span>Feature on Home</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            videos: p.videos.filter((v) => v.id !== vid.id),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-[12px] text-red-600 hover:underline cursor-pointer"
                      >
                        <TrashIcon className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  }
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <InputLabel label="Video Title" />
                      <input
                        className={inputCls}
                        value={vid.title}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.videos];
                            next[idx] = { ...next[idx], title: e.target.value };
                            return { ...p, videos: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Category" />
                      <select
                        className={inputCls}
                        value={vid.category}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.videos];
                            next[idx] = {
                              ...next[idx],
                              category: e.target
                                .value as VideoShowcaseItem["category"],
                            };
                            return { ...p, videos: next };
                          })
                        }
                      >
                        <option value="Client Testimonial">
                          Client Testimonial
                        </option>
                        <option value="Brand Work">Brand Work</option>
                        <option value="Reels & Ads">Reels & Ads</option>
                      </select>
                    </div>
                    <div>
                      <InputLabel label="Client / Project Label" />
                      <input
                        className={inputCls}
                        value={vid.clientOrLabel}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.videos];
                            next[idx] = {
                              ...next[idx],
                              clientOrLabel: e.target.value,
                            };
                            return { ...p, videos: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Thumbnail Image" />
                      <MediaUploadField
                        kind="image"
                        value={vid.thumbnailUrl}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...p.videos];
                            next[idx] = {
                              ...next[idx],
                              thumbnailUrl: url,
                            };
                            return { ...p, videos: next };
                          })
                        }
                      />
                    </div>
                    <div>
                      <InputLabel label="Duration Badge (e.g., 0:45)" />
                      <input
                        className={inputCls}
                        value={vid.duration || ""}
                        placeholder="0:45"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.videos];
                            next[idx] = {
                              ...next[idx],
                              duration: e.target.value,
                            };
                            return { ...p, videos: next };
                          })
                        }
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <InputLabel label="Video File or URL (Upload MP4/WebM or paste YouTube / Instagram Reel / Vimeo link)" />
                      <MediaUploadField
                        kind="video"
                        value={vid.videoUrl}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...p.videos];
                            next[idx] = {
                              ...next[idx],
                              videoUrl: url,
                            };
                            return { ...p, videos: next };
                          })
                        }
                      />
                    </div>
                  </div>
                </SectionCard>
              ))}
            </div>

            {/* Brandoptix Social Media Reels Showcase */}
            <div className="pt-8 border-t border-[#161616]/12 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[20px] font-medium text-[#161616]">
                    Our Social Media Reels Showcase (
                    {(content.socialShowcase?.reels || []).length} reels)
                  </h2>
                  <p className="text-[13px] text-[#52505A]">
                    Manage the staggered 9:16 social media reel covers on the homepage. Clicking any cover redirects visitors directly to its link.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const newReel: SocialReelItem = {
                      id: `sreel_${Date.now()}`,
                      title: "New Brandoptix Reel",
                      caption: "Studio Session · 9:16",
                      videoUrl: "https://www.instagram.com/brandoptix/",
                      thumbnailUrl: "/images/reel-filming.jpg",
                    };
                    updateContent((p) => {
                      const base = p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE;
                      return {
                        ...p,
                        socialShowcase: {
                          ...base,
                          reels: [...(base.reels || []), newReel],
                        },
                      };
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#6B3BB3] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#532A91] cursor-pointer"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Add Social Reel</span>
                </button>
              </div>

              <SectionCard title="Section Headline & Button">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <InputLabel label="Eyebrow Pill" />
                    <input
                      className={inputCls}
                      value={(content.socialShowcase || DEFAULT_SOCIAL_SHOWCASE).eyebrow}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          socialShowcase: {
                            ...(p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE),
                            eyebrow: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Reels Arrow Label (e.g. our reels)" />
                    <input
                      className={inputCls}
                      value={
                        (content.socialShowcase || DEFAULT_SOCIAL_SHOWCASE)
                          .reelsEyebrow
                      }
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          socialShowcase: {
                            ...(p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE),
                            reelsEyebrow: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <InputLabel label="Section Heading" />
                    <input
                      className={inputCls}
                      value={
                        (content.socialShowcase || DEFAULT_SOCIAL_SHOWCASE).title
                      }
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          socialShowcase: {
                            ...(p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE),
                            title: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <InputLabel label="Short Description" />
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={
                        (content.socialShowcase || DEFAULT_SOCIAL_SHOWCASE)
                          .description
                      }
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          socialShowcase: {
                            ...(p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE),
                            description: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Button Label (optional — leave blank to hide)" />
                    <input
                      className={inputCls}
                      value={
                        (content.socialShowcase || DEFAULT_SOCIAL_SHOWCASE).ctaLabel
                      }
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          socialShowcase: {
                            ...(p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE),
                            ctaLabel: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <InputLabel label="Button Redirect URL" />
                    <input
                      className={inputCls}
                      value={(content.socialShowcase || DEFAULT_SOCIAL_SHOWCASE).ctaUrl}
                      onChange={(e) =>
                        updateContent((p) => ({
                          ...p,
                          socialShowcase: {
                            ...(p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE),
                            ctaUrl: e.target.value,
                          },
                        }))
                      }
                    />
                  </div>
                </div>
              </SectionCard>

              <div className="space-y-4">
                {(content.socialShowcase?.reels || []).map((reel, rIdx) => (
                  <SectionCard
                    key={reel.id}
                    title={`Reel ${rIdx + 1} · ${reel.title}`}
                    action={
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => {
                            const base =
                              p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE;
                            return {
                              ...p,
                              socialShowcase: {
                                ...base,
                                reels: (base.reels || []).filter(
                                  (item) => item.id !== reel.id
                                ),
                              },
                            };
                          })
                        }
                        className="inline-flex items-center gap-1 text-[12px] text-red-600 hover:underline cursor-pointer"
                      >
                        <TrashIcon className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    }
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <InputLabel label="Reel Title" />
                        <input
                          className={inputCls}
                          value={reel.title}
                          onChange={(e) =>
                            updateContent((p) => {
                              const base =
                                p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE;
                              const next = [...(base.reels || [])];
                              next[rIdx] = {
                                ...next[rIdx],
                                title: e.target.value,
                              };
                              return {
                                ...p,
                                socialShowcase: { ...base, reels: next },
                              };
                            })
                          }
                        />
                      </div>
                      <div>
                        <InputLabel label="Caption (optional)" />
                        <input
                          className={inputCls}
                          value={reel.caption || ""}
                          onChange={(e) =>
                            updateContent((p) => {
                              const base =
                                p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE;
                              const next = [...(base.reels || [])];
                              next[rIdx] = {
                                ...next[rIdx],
                                caption: e.target.value,
                              };
                              return {
                                ...p,
                                socialShowcase: { ...base, reels: next },
                              };
                            })
                          }
                        />
                      </div>
                      <div>
                        <InputLabel label="9:16 Cover Image" />
                        <MediaUploadField
                          kind="image"
                          value={reel.thumbnailUrl}
                          onChange={(url) =>
                            updateContent((p) => {
                              const base =
                                p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE;
                              const next = [...(base.reels || [])];
                              next[rIdx] = { ...next[rIdx], thumbnailUrl: url };
                              return {
                                ...p,
                                socialShowcase: { ...base, reels: next },
                              };
                            })
                          }
                        />
                      </div>
                      <div>
                        <InputLabel label="Redirect Link URL (opens when user clicks cover)" />
                        <input
                          className={inputCls}
                          value={reel.videoUrl}
                          placeholder="https://www.instagram.com/reel/... or any URL"
                          onChange={(e) =>
                            updateContent((p) => {
                              const base =
                                p.socialShowcase || DEFAULT_SOCIAL_SHOWCASE;
                              const next = [...(base.reels || [])];
                              next[rIdx] = { ...next[rIdx], videoUrl: e.target.value };
                              return {
                                ...p,
                                socialShowcase: { ...base, reels: next },
                              };
                            })
                          }
                        />
                      </div>
                    </div>
                  </SectionCard>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ABOUT, TEAM, TESTIMONIALS, FAQ & BOOKING CONFIG */}
        {activeTab === "about" && (
          <div className="max-w-5xl space-y-6">
            <SectionCard title="About Story & Brandoptix Parent Section">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <InputLabel label="Eyebrow" />
                  <input
                    className={inputCls}
                    value={content.about.eyebrow}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, eyebrow: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Studio Image" />
                  <MediaUploadField
                    kind="image"
                    value={content.about.studioImage}
                    onChange={(url) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, studioImage: url },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="About Headline" />
                  <input
                    className={inputCls}
                    value={content.about.headline}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, headline: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Story Lead" />
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={content.about.storyLead}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, storyLead: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Story Body" />
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={content.about.storyBody}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, storyBody: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Parent Company Section Title" />
                  <input
                    className={inputCls}
                    value={content.about.parentNoteTitle}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, parentNoteTitle: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Parent Company Section Body" />
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={content.about.parentNoteBody}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, parentNoteBody: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title={`Team Members (${content.about.team.length})`}
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateContent((p) => ({
                      ...p,
                      about: {
                        ...p.about,
                        team: [
                          ...p.about.team,
                          {
                            id: `tm_${Date.now()}`,
                            name: "New Team Member",
                            role: "Role",
                            specialty: "Core specialty",
                          },
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-[4px] bg-[#6B3BB3] px-3 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span>Add Member</span>
                </button>
              }
            >
              <div className="mb-4 grid gap-4 sm:grid-cols-2 border-b border-[#161616]/10 pb-4">
                <div>
                  <InputLabel label="Team Section Eyebrow" />
                  <input
                    className={inputCls}
                    value={content.about.teamSectionEyebrow || "Studio Team"}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, teamSectionEyebrow: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Team Section Title" />
                  <input
                    className={inputCls}
                    value={content.about.teamSectionTitle || "The people behind your campaigns."}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        about: { ...p.about, teamSectionTitle: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {content.about.team.map((tm, idx) => (
                  <div
                    key={tm.id}
                    className="rounded-[6px] border border-[#161616]/12 p-3.5 space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[11px] text-[#6B3BB3]">
                        MEMBER {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            about: {
                              ...p.about,
                              team: p.about.team.filter((m) => m.id !== tm.id),
                            },
                          }))
                        }
                        className="text-[11px] text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      className={inputCls}
                      placeholder="Name"
                      value={tm.name}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.about.team];
                          next[idx] = { ...next[idx], name: e.target.value };
                          return { ...p, about: { ...p.about, team: next } };
                        })
                      }
                    />
                    <input
                      className={inputCls}
                      placeholder="Role"
                      value={tm.role}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.about.team];
                          next[idx] = { ...next[idx], role: e.target.value };
                          return { ...p, about: { ...p.about, team: next } };
                        })
                      }
                    />
                    <input
                      className={inputCls}
                      placeholder="Specialty"
                      value={tm.specialty}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.about.team];
                          next[idx] = {
                            ...next[idx],
                            specialty: e.target.value,
                          };
                          return { ...p, about: { ...p.about, team: next } };
                        })
                      }
                    />
                    <div className="pt-1">
                      <InputLabel label="Photo (optional)" />
                      <MediaUploadField
                        kind="image"
                        value={tm.photoUrl || ""}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...p.about.team];
                            next[idx] = { ...next[idx], photoUrl: url };
                            return { ...p, about: { ...p.about, team: next } };
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title={`Testimonials (${content.testimonials.length})`}
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateContent((p) => ({
                      ...p,
                      testimonials: [
                        ...p.testimonials,
                        {
                          id: `tst_${Date.now()}`,
                          quote: "Client feedback quote...",
                          author: "Client Name",
                          role: "Founder",
                          company: "Company",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-[4px] bg-[#6B3BB3] px-3 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span>Add Testimonial</span>
                </button>
              }
            >
              <div className="space-y-4">
                {content.testimonials.map((t, idx) => (
                  <div
                    key={t.id}
                    className="rounded-[6px] border border-[#161616]/12 p-4 space-y-2.5"
                  >
                    <div className="flex justify-between">
                      <span className="font-mono text-[11px] text-[#6B3BB3]">
                        QUOTE {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            testimonials: p.testimonials.filter(
                              (item) => item.id !== t.id
                            ),
                          }))
                        }
                        className="text-[11px] text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={t.quote}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.testimonials];
                          next[idx] = { ...next[idx], quote: e.target.value };
                          return { ...p, testimonials: next };
                        })
                      }
                    />
                    <div className="grid gap-3 sm:grid-cols-3">
                      <input
                        className={inputCls}
                        placeholder="Author"
                        value={t.author}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.testimonials];
                            next[idx] = { ...next[idx], author: e.target.value };
                            return { ...p, testimonials: next };
                          })
                        }
                      />
                      <input
                        className={inputCls}
                        placeholder="Role"
                        value={t.role}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.testimonials];
                            next[idx] = { ...next[idx], role: e.target.value };
                            return { ...p, testimonials: next };
                          })
                        }
                      />
                      <input
                        className={inputCls}
                        placeholder="Company"
                        value={t.company}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...p.testimonials];
                            next[idx] = { ...next[idx], company: e.target.value };
                            return { ...p, testimonials: next };
                          })
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title={`FAQ Items (${content.faqs.length})`}
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateContent((p) => ({
                      ...p,
                      faqs: [
                        ...p.faqs,
                        {
                          id: `faq_${Date.now()}`,
                          question: "New question?",
                          answer: "Clear answer...",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-[4px] bg-[#6B3BB3] px-3 py-1.5 text-[12px] font-medium text-white cursor-pointer"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              }
            >
              <div className="space-y-3">
                {content.faqs.map((faq, idx) => (
                  <div
                    key={faq.id}
                    className="rounded-[6px] border border-[#161616]/12 p-3.5 space-y-2"
                  >
                    <div className="flex justify-between">
                      <span className="font-mono text-[11px] text-[#6B3BB3]">
                        FAQ {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            faqs: p.faqs.filter((f) => f.id !== faq.id),
                          }))
                        }
                        className="text-[11px] text-red-600 hover:underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <input
                      className={inputCls}
                      value={faq.question}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.faqs];
                          next[idx] = { ...next[idx], question: e.target.value };
                          return { ...p, faqs: next };
                        })
                      }
                    />
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={faq.answer}
                      onChange={(e) =>
                        updateContent((p) => {
                          const next = [...p.faqs];
                          next[idx] = { ...next[idx], answer: e.target.value };
                          return { ...p, faqs: next };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Strategy Meeting & Booking Form Options">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <InputLabel label="Booking Section Headline" />
                  <input
                    className={inputCls}
                    value={content.contact.headline}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        contact: { ...p.contact, headline: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Meeting Duration Label" />
                  <input
                    className={inputCls}
                    value={content.contact.meetingDuration}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        contact: {
                          ...p.contact,
                          meetingDuration: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Meeting Card Title" />
                  <input
                    className={inputCls}
                    value={content.contact.meetingTitle}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        contact: { ...p.contact, meetingTitle: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Meeting Description" />
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={content.contact.meetingDescription}
                    onChange={(e) =>
                      updateContent((p) => ({
                        ...p,
                        contact: {
                          ...p.contact,
                          meetingDescription: e.target.value,
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Time Slots (one per line)" />
                  <LinesTextarea
                    rows={5}
                    className={inputCls}
                    items={content.contact.availableTimeSlots}
                    onChangeItems={(items) =>
                      updateContent((p) => ({
                        ...p,
                        contact: {
                          ...p.contact,
                          availableTimeSlots: items,
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <InputLabel label="Service Dropdown Options (one per line)" />
                  <LinesTextarea
                    rows={5}
                    className={inputCls}
                    items={content.contact.serviceOptions}
                    onChangeItems={(items) =>
                      updateContent((p) => ({
                        ...p,
                        contact: {
                          ...p.contact,
                          serviceOptions: items,
                        },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <InputLabel label="Budget Dropdown Options (one per line)" />
                  <LinesTextarea
                    rows={4}
                    className={inputCls}
                    items={content.contact.budgetOptions}
                    onChangeItems={(items) =>
                      updateContent((p) => ({
                        ...p,
                        contact: {
                          ...p.contact,
                          budgetOptions: items,
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </SectionCard>
          </div>
        )}

        {/* TAB 7: BLOG & SEO POSTS */}
        {activeTab === "blog" && (
          <div className="max-w-5xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-[22px] font-medium text-[#161616]">
                  Blog &amp; SEO Articles ({(content.blogPosts || []).length})
                </h1>
                <p className="text-[13px] text-[#52505A]">
                  Publish SEO-optimized blog posts with custom meta titles, meta descriptions, keywords, and automatic XML sitemap indexing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const today = new Date().toISOString().slice(0, 10);
                  const newPost: BlogPost = {
                    id: `blog_${Date.now()}`,
                    slug: `growth-insight-${Date.now().toString(36)}`,
                    title: "New Growth Marketing Article",
                    category: "Performance Marketing",
                    excerpt:
                      "Concise summary of the strategy covered in this article.",
                    content:
                      "## Key Strategy Overview\n\nWrite clear, helpful paragraphs here.\n\n- Actionable takeaway one\n- Actionable takeaway two",
                    coverImage: "/images/studio-direction.jpg",
                    authorName: "Brandoptix Media Team",
                    authorRole: "Growth Strategy",
                    publishedAt: today,
                    readTime: "4 min read",
                    seoTitle: "",
                    seoDescription: "",
                    tags: ["Digital Marketing", "Brandoptix Media"],
                    featured: true,
                    published: true,
                  };
                  updateContent((p) => ({
                    ...p,
                    blogPosts: [newPost, ...(p.blogPosts || [])],
                  }));
                }}
                className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#6B3BB3] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#532A91] cursor-pointer"
              >
                <PlusIcon className="w-4 h-4" />
                <span>New Blog Post</span>
              </button>
            </div>

            <div className="space-y-5">
              {(content.blogPosts || []).map((post, pIdx) => (
                <SectionCard
                  key={post.id}
                  title={post.title || `Article ${pIdx + 1}`}
                  action={
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="text-[12px] text-[#6B3BB3] hover:underline"
                      >
                        Preview Post →
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((p) => ({
                            ...p,
                            blogPosts: (p.blogPosts || []).filter(
                              (item) => item.id !== post.id
                            ),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-[12px] text-red-600 hover:underline cursor-pointer"
                      >
                        <TrashIcon className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  }
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <InputLabel label="Article Title (H1)" />
                      <input
                        className={inputCls}
                        value={post.title}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = { ...next[pIdx], title: e.target.value };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-[12px] font-medium text-[#161616]">
                          URL Slug (/blog/...)
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((p) => {
                              const next = [...(p.blogPosts || [])];
                              const autoSlug = next[pIdx].title
                                .toLowerCase()
                                .replace(/[^a-z0-9\s-]/g, "")
                                .trim()
                                .replace(/\s+/g, "-")
                                .slice(0, 72);
                              next[pIdx] = {
                                ...next[pIdx],
                                slug: autoSlug || next[pIdx].slug,
                              };
                              return { ...p, blogPosts: next };
                            })
                          }
                          className="text-[11px] font-medium text-[#6B3BB3] hover:underline cursor-pointer"
                        >
                          Generate from Title
                        </button>
                      </div>
                      <input
                        className={inputCls}
                        value={post.slug}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = { ...next[pIdx], slug: e.target.value };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div>
                      <InputLabel label="Category" />
                      <input
                        className={inputCls}
                        value={post.category}
                        placeholder="Performance Marketing"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              category: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div>
                      <InputLabel label="Publish Date (YYYY-MM-DD)" />
                      <input
                        type="date"
                        className={inputCls}
                        value={post.publishedAt}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              publishedAt: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div>
                      <InputLabel label="Read Time (e.g. 4 min read)" />
                      <input
                        className={inputCls}
                        value={post.readTime}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              readTime: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div>
                      <InputLabel label="Author Name" />
                      <input
                        className={inputCls}
                        value={post.authorName}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              authorName: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div>
                      <InputLabel label="Author Role" />
                      <input
                        className={inputCls}
                        value={post.authorRole}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              authorRole: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <InputLabel label="Cover Image (16:9 / 16:10)" />
                      <MediaUploadField
                        kind="image"
                        value={post.coverImage}
                        onChange={(url) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = { ...next[pIdx], coverImage: url };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <InputLabel label="Excerpt / Short Summary" />
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={post.excerpt}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              excerpt: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <InputLabel label="Article Content (Use ## Heading for sections and - Item for bullet lists, separated by blank lines)" />
                      <textarea
                        rows={8}
                        className={inputCls}
                        value={post.content}
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              content: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <InputLabel label="SEO Keywords / Tags (comma-separated)" />
                      <CommaInput
                        className={inputCls}
                        items={post.tags || []}
                        onChangeItems={(items) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = { ...next[pIdx], tags: items };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div>
                      <InputLabel label="Custom SEO Title (optional override)" />
                      <input
                        className={inputCls}
                        value={post.seoTitle || ""}
                        placeholder="Defaults to Article Title"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              seoTitle: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div>
                      <InputLabel
                        label={`SEO Meta Description (${(
                          post.seoDescription ||
                          post.excerpt ||
                          ""
                        ).length} chars · 150-160 ideal)`}
                      />
                      <input
                        className={inputCls}
                        value={post.seoDescription || ""}
                        placeholder="Defaults to Excerpt"
                        onChange={(e) =>
                          updateContent((p) => {
                            const next = [...(p.blogPosts || [])];
                            next[pIdx] = {
                              ...next[pIdx],
                              seoDescription: e.target.value,
                            };
                            return { ...p, blogPosts: next };
                          })
                        }
                      />
                    </div>

                    <div className="sm:col-span-2 flex flex-wrap items-center gap-6 pt-2">
                      <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#161616] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={post.published !== false}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...(p.blogPosts || [])];
                              next[pIdx] = {
                                ...next[pIdx],
                                published: e.target.checked,
                              };
                              return { ...p, blogPosts: next };
                            })
                          }
                        />
                        <span>Published (live on /blog and /sitemap.xml)</span>
                      </label>

                      <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[#161616] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={post.featured}
                          onChange={(e) =>
                            updateContent((p) => {
                              const next = [...(p.blogPosts || [])];
                              next[pIdx] = {
                                ...next[pIdx],
                                featured: e.target.checked,
                              };
                              return { ...p, blogPosts: next };
                            })
                          }
                        />
                        <span>Featured on Homepage</span>
                      </label>
                    </div>
                  </div>
                </SectionCard>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function MediaUploadField({
  kind,
  value,
  onChange,
}: {
  kind: "image" | "video";
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const inputId = React.useId();

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError("");
    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", kind);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setUploadError(data.error || "Upload failed.");
      } else {
        onChange(data.url);
      }
    } catch {
      setUploadError("Network error while uploading file.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        {kind === "image" && value && (
          <img
            src={value}
            alt=""
            className="h-9 w-12 shrink-0 rounded-[4px] border border-[#161616]/12 object-cover bg-[#F3EAF9]"
          />
        )}
        <input
          className={inputCls}
          value={value}
          placeholder={
            kind === "image"
              ? "/uploads/images/... or https://..."
              : "/videos/... or YouTube / Instagram Reel URL"
          }
          onChange={(e) => onChange(e.target.value)}
        />
        <label
          htmlFor={inputId}
          className={`shrink-0 rounded-[4px] border border-[#6B3BB3]/35 bg-[#F3EAF9] px-3 py-2 text-[12px] font-medium text-[#3E206D] hover:bg-[#6B3BB3] hover:text-white transition-colors cursor-pointer ${
            uploading ? "opacity-60 pointer-events-none" : ""
          }`}
        >
          {uploading
            ? "Uploading..."
            : kind === "image"
            ? "Upload Image"
            : "Upload Video"}
        </label>
        <input
          id={inputId}
          type="file"
          accept={
            kind === "image"
              ? "image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
              : "video/mp4,video/webm,video/quicktime"
          }
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
      {uploadError && (
        <p className="text-[11px] text-red-600">{uploadError}</p>
      )}
    </div>
  );
}

function LinesTextarea({
  items,
  onChangeItems,
  rows = 4,
  className,
}: {
  items: string[];
  onChangeItems: (items: string[]) => void;
  rows?: number;
  className?: string;
}) {
  const [text, setText] = useState(() => items.join("\n"));

  return (
    <textarea
      rows={rows}
      className={className}
      value={text}
      onChange={(e) => {
        const nextText = e.target.value;
        setText(nextText);
        onChangeItems(
          nextText
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean)
        );
      }}
    />
  );
}

function CommaInput({
  items,
  onChangeItems,
  className,
}: {
  items: string[];
  onChangeItems: (items: string[]) => void;
  className?: string;
}) {
  const [text, setText] = useState(() => items.join(", "));

  return (
    <input
      className={className}
      value={text}
      onChange={(e) => {
        const nextText = e.target.value;
        setText(nextText);
        onChangeItems(
          nextText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        );
      }}
    />
  );
}

function OutcomesTextarea({
  outcomes,
  onChangeOutcomes,
  rows = 3,
  className,
}: {
  outcomes: { metric: string; label: string }[];
  onChangeOutcomes: (outcomes: { metric: string; label: string }[]) => void;
  rows?: number;
  className?: string;
}) {
  const [text, setText] = useState(() =>
    outcomes.map((o) => `${o.metric} | ${o.label}`).join("\n")
  );

  return (
    <textarea
      rows={rows}
      className={className}
      value={text}
      onChange={(e) => {
        const nextText = e.target.value;
        setText(nextText);
        onChangeOutcomes(
          nextText
            .split("\n")
            .map((line) => {
              const [metric, ...rest] = line.split("|");
              return {
                metric: (metric || "").trim(),
                label: rest.join("|").trim(),
              };
            })
            .filter((o) => o.metric || o.label)
        );
      }}
    />
  );
}

function SectionCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[8px] border border-[#161616]/12 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#161616]/10">
        <h2 className="text-[16px] font-semibold text-[#161616]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function BookingCard({
  booking,
  onUpdate,
  onDelete,
}: {
  booking: BookingRequest;
  onUpdate: (
    id: string,
    patch: { status?: BookingStatus; adminNotes?: string }
  ) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [notes, setNotes] = useState(booking.adminNotes || "");
  const statusStyles: Record<BookingStatus, string> = {
    New: "bg-[#6B3BB3] text-white",
    Scheduled: "bg-emerald-100 text-emerald-800 border border-emerald-200",
    Completed: "bg-[#161616] text-white",
    Archived: "bg-[#161616]/10 text-[#52505A]",
  };

  const formattedDate = new Date(booking.createdAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="rounded-[8px] border border-[#161616]/12 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#161616]/10">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`rounded-[3px] px-2.5 py-0.5 font-mono text-[11px] uppercase ${statusStyles[booking.status]}`}
            >
              {booking.status}
            </span>
            <span className="font-mono text-[11px] text-[#52505A]">
              {booking.id} · Submitted {formattedDate}
            </span>
          </div>
          <h3 className="mt-2 text-[19px] font-medium text-[#161616]">
            {booking.name}{" "}
            <span className="text-[#52505A] font-normal">
              — {booking.businessName} ({booking.businessType})
            </span>
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={booking.status}
            onChange={(e) =>
              onUpdate(booking.id, { status: e.target.value as BookingStatus })
            }
            className="rounded-[4px] border border-[#161616]/20 bg-[#FAF8FD] px-3 py-1.5 text-[12px] font-medium text-[#161616] focus:border-[#6B3BB3] focus:outline-none"
          >
            {BOOKING_STATUSES.map((s) => (
              <option key={s} value={s}>
                Status: {s}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onDelete(booking.id)}
            className="rounded-[4px] border border-red-200 p-2 text-red-600 hover:bg-red-50 cursor-pointer"
            title="Delete request"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-[13px]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52505A]">
            Preferred Meeting Slot
          </span>
          <p className="mt-1 font-medium text-[#6B3BB3]">
            {booking.preferredDate} · {booking.preferredTime}
          </p>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52505A]">
            Service Interest
          </span>
          <p className="mt-1 font-medium text-[#161616]">
            {booking.serviceInterest}
          </p>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52505A]">
            Monthly Budget
          </span>
          <p className="mt-1 font-medium text-[#161616]">
            {booking.monthlyBudget}
          </p>
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52505A]">
            Direct Contact
          </span>
          <div className="mt-1 flex flex-col">
            <a
              href={`mailto:${booking.email}`}
              className="text-[#161616] hover:text-[#6B3BB3] underline"
            >
              {booking.email}
            </a>
            <a
              href={`tel:${booking.phone.replace(/[^+\d]/g, "")}`}
              className="text-[#52505A] hover:text-[#6B3BB3]"
            >
              {booking.phone}
            </a>
          </div>
        </div>
      </div>

      {booking.message && (
        <div className="mt-4 rounded-[5px] bg-[#FAF8FD] border border-[#161616]/8 p-3.5 text-[13px] text-[#161616]/90">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#52505A] block mb-1">
            Client Brief
          </span>
          {booking.message}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-[#161616]/10 flex flex-col sm:flex-row gap-2 sm:items-center">
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add internal team notes (e.g., Google Meet link sent, follow-up date)..."
          className="flex-1 rounded-[4px] border border-[#161616]/15 bg-[#FAF8FD] px-3 py-2 text-[13px] text-[#161616] focus:border-[#6B3BB3] focus:bg-white focus:outline-none"
        />
        <button
          type="button"
          onClick={() => onUpdate(booking.id, { adminNotes: notes })}
          className="rounded-[4px] border border-[#161616]/20 bg-white px-4 py-2 text-[12px] font-medium text-[#161616] hover:border-[#6B3BB3] hover:text-[#6B3BB3] cursor-pointer"
        >
          Save Note
        </button>
      </div>
    </div>
  );
}
