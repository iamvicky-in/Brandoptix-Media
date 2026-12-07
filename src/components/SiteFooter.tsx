import React from "react";
import Link from "next/link";
import { SiteSettings } from "@/lib/types";
import { BrandLogo } from "./BrandLogo";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { ArrowUpRightIcon } from "./Icons";

interface SiteFooterProps {
  settings: SiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto brand-surface-dark text-white">
      <div className="mx-auto max-w-[1220px] px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col gap-8 pb-10 border-b border-white/12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <BrandLogo theme="dark" logoUrl={settings.logoDarkUrl} />
            <p className="mt-4 max-w-md text-[14px] leading-relaxed text-[#F3EAF9]/75">
              {settings.tagline}. {settings.serviceReach}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact#book"
              className="group inline-flex items-center gap-2 rounded-full bg-[#6B3BB3] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#A087C7] hover:text-[#241142]"
            >
              <span>Book a Strategy Call</span>
              <ArrowUpRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={`mailto:${settings.email}`}
              className="inline-flex items-center rounded-full border border-white/20 px-5 py-3 text-[14px] text-white hover:bg-white/10 transition-colors"
            >
              {settings.email}
            </a>
          </div>
        </div>

        <div className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4 text-[14px]">
          <div>
            <p className="text-[12px] font-medium text-[#A087C7] mb-3">Pages</p>
            <ul className="space-y-2 text-[#F3EAF9]/85">
              {(settings.navLinks && settings.navLinks.length > 0
                ? settings.navLinks.filter((l) => l.enabled !== false)
                : [
                    { href: "/", label: "Home" },
                    { href: "/services", label: "Services" },
                    { href: "/work", label: "Work" },
                    { href: "/blog", label: "Blog" },
                    { href: "/about", label: "About" },
                    { href: "/contact", label: "Contact" },
                  ]
              ).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-medium text-[#A087C7] mb-3">Contact</p>
            <ul className="space-y-2 text-[#F3EAF9]/85">
              <li>
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
                  className="hover:text-white"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="text-[#F3EAF9]/60">{settings.location}</li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-medium text-[#A087C7] mb-3">Brandoptix</p>
            <ul className="space-y-2 text-[#F3EAF9]/85">
              <li>
                <a
                  href={settings.parentWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Brandoptix.in
                </a>
              </li>
              <li>
                <a
                  href={settings.crmLoginUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Client CRM Login
                </a>
              </li>
              <li>
                <Link href="/admin" className="text-[#F3EAF9] underline underline-offset-4 hover:text-white">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] font-medium text-[#A087C7] mb-3">Social</p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "Instagram", href: settings.social.instagram },
                { label: "LinkedIn", href: settings.social.linkedin },
                { label: "YouTube", href: settings.social.youtube },
                { label: "Facebook", href: settings.social.facebook },
              ]
                .filter((s) => Boolean(s.href))
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-white/10 px-3 py-1.5 text-[12px] text-white hover:bg-[#A087C7] hover:text-[#241142] transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#F3EAF9]/55">
          <span>
            © {year} {settings.brandName} {settings.parentAttribution}.
          </span>
          <span>{settings.footerPoweredBy || "Powered by Brandoptix"}</span>
        </div>
      </div>
      <FloatingWhatsApp whatsappNumber={settings.whatsappNumber} />
    </footer>
  );
}
