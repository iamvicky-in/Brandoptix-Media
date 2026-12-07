"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "../BrandLogo";
import { ArrowRightIcon, LockIcon } from "../Icons";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Incorrect password.");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAF8FD] px-5 py-8">
      <div className="mx-auto w-full max-w-[460px] flex items-center justify-between">
        <Link href="/">
          <BrandLogo theme="light" />
        </Link>
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-wider text-[#52505A] hover:text-[#161616]"
        >
          ← Back to Site
        </Link>
      </div>

      <div className="mx-auto w-full max-w-[460px] rounded-[10px] border border-[#161616]/12 bg-white p-7 sm:p-9 shadow-[0_14px_40px_rgba(22,22,22,0.05)]">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] bg-[#F3EAF9] text-[#6B3BB3]">
          <LockIcon className="w-5 h-5" />
        </div>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B3BB3]">
          Brandoptix Media CMS
        </p>
        <h1 className="mt-1.5 text-[24px] font-medium text-[#161616]">
          Admin Portal Sign In
        </h1>
        <p className="mt-2 text-[14px] text-[#52505A]">
          Manage website copy, services, case studies, team members, and incoming strategy meeting requests.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <div className="rounded-[4px] border border-red-300 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-[13px] font-medium text-[#161616] mb-1.5">
              Admin Password
            </label>
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-[4px] border border-[#161616]/18 bg-[#FAF8FD] px-3.5 py-2.5 text-[14px] text-[#161616] focus:border-[#6B3BB3] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#6B3BB3] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#532A91] transition-colors disabled:opacity-60 cursor-pointer"
          >
            <span>{loading ? "Signing In..." : "Access Admin Portal"}</span>
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </form>
      </div>

      <p className="mx-auto text-center font-mono text-[11px] text-[#52505A]">
        Configured via ADMIN_PASSWORD in .env.local
      </p>
    </div>
  );
}
