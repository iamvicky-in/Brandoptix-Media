"use client";

import React, { useMemo, useState } from "react";
import { ContactPageContent, SiteSettings } from "@/lib/types";
import { ArrowUpRightIcon, CheckIcon } from "./Icons";
import { CountrySelector, usePhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

interface BookingSectionProps {
  contact: ContactPageContent;
  settings: SiteSettings;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
}

const fieldCls =
  "w-full rounded-xl border border-[#3E206D]/12 bg-[#FAF8FD] px-4 py-3 text-[14px] text-[#241142] placeholder:text-[#5A4C70]/55 transition-colors focus:border-[#6B3BB3] focus:bg-white focus:outline-none";

export function BookingSection({ contact, settings }: BookingSectionProps) {
  const defaultDate = useMemo(() => getDefaultDate(), []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [serviceInterest, setServiceInterest] = useState(
    contact.serviceOptions[0] || "Full-Funnel Growth (Paid Media + Creative)"
  );
  const [preferredDate, setPreferredDate] = useState(defaultDate);
  const [preferredTime, setPreferredTime] = useState(
    contact.availableTimeSlots[0] || "10:30 AM IST"
  );
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedRequest, setSubmittedRequest] = useState<{
    id: string;
    preferredDate: string;
    preferredTime: string;
  } | null>(null);


  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          businessName,
          businessType: "General Business",
          email,
          phone,
          serviceInterest,
          monthlyBudget: "Discuss on Call",
          preferredDate,
          preferredTime,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send request. Please try again.");
        setSubmitting(false);
        return;
      }

      setSubmittedRequest({
        id: data.id,
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
      });
      setName("");
      setBusinessName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch {
      setError("Network error while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const { inputValue, handlePhoneValueChange, country, setCountry } =
    usePhoneInput({
      defaultCountry: "in",
      value: phone,
      onChange: (data) => {
        setPhone(data.phone);
      },
    });

  return (
    <section
      id="book"
      className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center rounded-3xl bg-white p-6 sm:p-12 shadow-[0_14px_50px_rgba(62,32,109,0.07)] border border-[#3E206D]/10">
        {/* Left Simple Intro */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h2 className="text-[32px] sm:text-[40px] font-semibold leading-[1.1] text-[#241142]">
              Book a Meeting
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5A4C70]">
              Pick a convenient time slot and tell us what you need.
            </p>
          </div>

          <div className="space-y-3 pt-5 border-t border-[#3E206D]/10 text-[14px]">
            <a
              href={`mailto:${settings.email}`}
              className="block font-medium text-[#3E206D] hover:text-[#6B3BB3]"
            >
              {settings.email}
            </a>
            <a
              href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
              className="block font-medium text-[#3E206D] hover:text-[#6B3BB3]"
            >
              {settings.phone}
            </a>
            <div className="pt-2">
              <a
                href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
                  "Hi Brandoptix Media, I'd like to book a meeting."
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F3EAF9] px-4 py-2 text-[13px] font-medium text-[#3E206D] hover:bg-[#6B3BB3] hover:text-white transition-colors"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Clean Compact Form */}
        <div className="lg:col-span-7">
          {submittedRequest ? (
            <div className="rounded-2xl bg-[#F3EAF9] p-8 sm:p-10 text-center">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#3E206D] text-white">
                <CheckIcon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-[24px] font-semibold text-[#241142]">
                Meeting Requested!
              </h3>
              <p className="mt-2 text-[15px] text-[#5A4C70]">
                Booked for{" "}
                <strong className="font-medium text-[#241142]">
                  {submittedRequest.preferredDate}
                </strong>{" "}
                at{" "}
                <strong className="font-medium text-[#241142]">
                  {submittedRequest.preferredTime}
                </strong>
                . We&apos;ll confirm shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedRequest(null)}
                className="mt-6 rounded-full bg-[#3E206D] px-6 py-2.5 text-[13px] font-medium text-white hover:bg-[#6B3BB3] cursor-pointer"
              >
                Book Another Time
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
                  {error}
                </div>
              )}

              <div className="grid gap-3.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value.replace(/[^a-zA-A]/g, ""))
                  }
                  placeholder="Your Name *"
                  className={fieldCls}
                />

                <div className="relative w-full">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center">
                    <CountrySelector
                      selectedCountry={country.iso2}
                      onSelect={(country) => setCountry(country.iso2)}
                      buttonClassName="!border-0 !bg-transparent !p-0 !shadow-none !flex !flex-row !items-center !gap-1"
                    />
                  </div>

                  <input
                    type="tel"
                    required
                    value={inputValue}
                    onChange={handlePhoneValueChange}
                    placeholder="Phone / WhatsApp *"
                    className={`w-full pl-16 ${fieldCls}`}
                  />
                </div>

              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className={fieldCls}
                />
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Brand / Business (optional)"
                  className={fieldCls}
                />
              </div>

              {/* Simple Service Pills */}
              <div>
                <p className="text-[12px] font-medium text-[#5A4C70] mb-2">
                  Service
                </p>
                <div className="flex flex-wrap gap-2">
                  {contact.serviceOptions.map((opt) => {
                    const active = serviceInterest === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setServiceInterest(opt)}
                        className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[#3E206D] text-white"
                            : "bg-[#F3EAF9]/70 text-[#241142] hover:bg-[#F3EAF9]"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Simple Date & Time Row */}
              <div className="rounded-2xl bg-[#FAF8FD] p-4 space-y-3 border border-[#3E206D]/10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-[#5A4C70]">
                    Date & Time (IST)
                  </span>
                  <input
                    type="date"
                    min={defaultDate}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="rounded-lg border border-[#3E206D]/15 bg-white px-3 py-1.5 text-[13px] text-[#241142] focus:border-[#6B3BB3] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {contact.availableTimeSlots.map((slot) => {
                    const active = preferredTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-[#6B3BB3] text-white"
                            : "bg-white border border-[#3E206D]/12 text-[#241142] hover:border-[#6B3BB3]"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Quick note (optional)"
                className={fieldCls}
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6B3BB3] px-6 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-[#3E206D] disabled:opacity-60 cursor-pointer"
              >
                <span>{submitting ? "Booking..." : "Book Meeting"}</span>
                <ArrowUpRightIcon className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
