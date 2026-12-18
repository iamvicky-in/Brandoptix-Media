"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./Icons";
import { SiteSettings } from "@/lib/types";

interface SiteHeaderProps {
  settings: SiteSettings;
}

const DEFAULT_NAV = [
  { href: "/", label: "Home", enabled: false },
  { href: "/services", label: "Services", enabled: true },
  { href: "/work", label: "Work", enabled: true },
  { href: "/blog", label: "Blog", enabled: true },
  { href: "/about", label: "About", enabled: true },
  { href: "/contact", label: "Contact", enabled: true },
];

export function SiteHeader({ settings }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = (settings.navLinks && settings.navLinks.length > 0
    ? settings.navLinks
    : DEFAULT_NAV
  ).filter((item) => item.enabled !== false);

  const ctaLabel = settings.headerCtaLabel || "Book a Call";
  const ctaHref = settings.headerCtaHref || "/contact#book";

  return (
    <header className="sticky top-0 z-40 border-b border-[#3E206D]/10 bg-white/92 backdrop-blur-lg">
      <div className="mx-auto flex h-[76px] max-w-[1220px] items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="focus:outline-none"
          aria-label={settings.brandName}
        >
          <BrandLogo
            theme="light"
            compact
            logoUrl={settings.logoLightUrl}
            sizeClass="h-11 sm:h-[50px] w-auto max-w-[220px]"
          />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-[14px] font-medium rounded-full transition-colors ${
                  active
                    ? "bg-[#F3EAF9] text-[#3E206D]"
                    : "text-[#241142]/75 hover:text-[#3E206D] hover:bg-[#F3EAF9]/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href={ctaHref}
            className="group inline-flex items-center gap-2 rounded-full bg-[#3E206D] px-5 py-2.5 text-[13px] font-medium text-white transition-all hover:bg-[#6B3BB3]"
          >
            <span>{ctaLabel}</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#A087C7]/30 text-white">
              <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-xl border border-[#3E206D]/15 p-2 text-[#3E206D]"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#3E206D]/10 bg-white px-4 py-4">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 text-[15px] font-medium rounded-xl ${
                    active
                      ? "bg-[#F3EAF9] text-[#3E206D]"
                      : "text-[#241142]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 pt-3 border-t border-[#3E206D]/10">
            <Link
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6B3BB3] px-4 py-3 text-[14px] font-medium text-white"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
