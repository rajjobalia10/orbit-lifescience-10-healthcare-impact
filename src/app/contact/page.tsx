"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HoverArrow } from "@/components/StripePrimitives";
import { ORBIT_BRAND } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function ContactPage() {
  const edition = getActiveEdition();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("India");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState("Principal-to-Principal (P2P) Manufacturing");
  const [notes, setNotes] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#061b31] relative overflow-hidden">
      {/* Diagonal Stripe-Style Ribbon Backdrop behind Centered Wizard Card (Exact /in/contact/sales Blueprint!) */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[65%] h-[680px] opacity-35 blur-2xl"
        style={{
          background: `linear-gradient(135deg, ${edition.ribbonPalette[0]}, ${edition.ribbonPalette[1]}, ${edition.ribbonPalette[2]})`,
          clipPath: "polygon(32% 0, 100% 0, 100% 85%, 0 35%)",
        }}
      />

      {/* Minimal Focused Top Bar (Matches live stripe.com/in/contact/sales) */}
      <header className="relative z-10 h-[76px] border-b border-[#eef2f7] bg-white/85 backdrop-blur-md">
        <div className="max-w-[1264px] mx-auto h-full px-4 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center">
            <img
              src={ORBIT_BRAND.logoHeader}
              alt="Orbit Lifescience"
              className="h-[38px] w-auto object-contain"
            />
          </Link>
          <Link
            href="/in-licensing"
            className="h-[36px] px-4 rounded-[4px] border border-[#e5edf5] bg-white text-[13.5px] font-medium text-[#533afd] inline-flex items-center hover:border-[#bac8da]"
          >
            Browse 300+ Products
          </Link>
        </div>
      </header>

      {/* Centered Elevated 3-Step Multi-Step Wizard Card */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-14">
        <div className="w-full max-w-[640px] bg-white rounded-[10px] border border-[#e5edf5] shadow-[0_30px_70px_-15px_rgba(6,27,49,0.16)] overflow-hidden">
          {/* 3-Step Progress Stepper */}
          <div className="grid grid-cols-3 border-b border-[#eef2f7] text-[13px] font-medium">
            {[
              { n: 1, label: "1. Work email" },
              { n: 2, label: "2. Partnership scope" },
              { n: 3, label: "3. Confirmation" },
            ].map((s) => {
              const active = step === s.n;
              const done = step > s.n;
              return (
                <div
                  key={s.n}
                  className={`py-3.5 px-4 text-center border-b-2 transition-colors ${
                    active
                      ? "border-[#533afd] text-[#533afd]"
                      : done
                      ? "border-[#15803d] text-[#15803d]"
                      : "border-transparent text-[#7d8ba4]"
                  }`}
                >
                  {done ? "✓ " : ""}
                  {s.label}
                </div>
              );
            })}
          </div>

          <div className="p-8 sm:p-12">
            {step === 1 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(2);
                }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-[26px] sm:text-[30px] font-normal text-[#061b31] tracking-[-0.018em]">
                    Let&apos;s connect you with the right Orbit desk
                  </h1>
                  <p className="text-[15px] text-[#64748d] mt-1">
                    Share a few quick details for P2P manufacturing, In-Licensing, or GMP APIs.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-12 sm:items-center gap-2">
                    <label className="sm:col-span-4 text-[14px] font-medium text-[#061b31]">
                      Work email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@pharma-company.com"
                      className="sm:col-span-8 h-[46px] px-3.5 rounded-[4px] border border-[#d4dee9] text-[14.5px] focus:outline-none focus:border-[#533afd] focus:ring-2 focus:ring-[#533afd]/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 sm:items-center gap-2">
                    <label className="sm:col-span-4 text-[14px] font-medium text-[#061b31]">
                      Country / Market
                    </label>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="sm:col-span-8 h-[46px] px-3.5 rounded-[4px] border border-[#d4dee9] bg-white text-[14.5px] focus:outline-none focus:border-[#533afd]"
                    >
                      <option>India</option>
                      <option>European Union</option>
                      <option>Southeast Asia (ASEAN)</option>
                      <option>Middle East &amp; GCC</option>
                      <option>Latin America (LATAM)</option>
                      <option>CIS &amp; Eastern Europe</option>
                      <option>Africa</option>
                      <option>United States / North America</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="stripe-arrow-trigger h-[46px] px-6 rounded-[4px] bg-[#533afd] hover:bg-[#4032c8] text-white text-[15px] font-medium inline-flex items-center cursor-pointer"
                  >
                    <span>Continue</span>
                    <HoverArrow />
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(3);
                }}
                className="space-y-5"
              >
                <div>
                  <h2 className="text-[24px] font-normal text-[#061b31]">
                    Tell us about your therapeutic requirements
                  </h2>
                  <p className="text-[14px] text-[#64748d] mt-0.5">
                    Routed directly to Opera House, Mumbai ({ORBIT_BRAND.emailClient}).
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[13.5px] font-medium text-[#061b31] mb-1">
                      Company / Organization Name
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your Pharmaceutical / Healthcare Organization"
                      className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#d4dee9] text-[14px]"
                    />
                  </div>

                  <div>
                    <label className="block text-[13.5px] font-medium text-[#061b31] mb-1">
                      Primary Partnership Area
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full h-[44px] px-3.5 rounded-[4px] border border-[#d4dee9] bg-white text-[14px]"
                    >
                      <option>Principal-to-Principal (P2P) Manufacturing</option>
                      <option>In-Licensing &amp; Novel Drug Delivery (NDDS)</option>
                      <option>GMP Bulk APIs &amp; Intermediates (41 Classes)</option>
                      <option>International Out-Licensing &amp; CTD Exports</option>
                      <option>Dermo-Cosmetics, Gynecology &amp; Medical Devices</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[13.5px] font-medium text-[#061b31] mb-1">
                      Molecules, Therapeutic Lines, or Target Markets
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify molecules, dosage forms, or required dossier format..."
                      className="w-full p-3.5 rounded-[4px] border border-[#d4dee9] text-[14px]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[14px] text-[#50617a] hover:text-[#061b31] cursor-pointer"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    className="stripe-arrow-trigger h-[46px] px-6 rounded-[4px] bg-[#533afd] hover:bg-[#4032c8] text-white text-[15px] font-medium inline-flex items-center cursor-pointer"
                  >
                    <span>Submit inquiry</span>
                    <HoverArrow />
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="space-y-5 text-center py-4">
                <div className="w-12 h-12 rounded-full bg-[#dcfce7] text-[#15803d] text-[22px] font-bold flex items-center justify-center mx-auto">
                  ✓
                </div>
                <h2 className="text-[26px] font-normal text-[#061b31]">
                  Inquiry received by Orbit Mumbai HQ
                </h2>
                <p className="text-[15px] text-[#50617a] leading-[1.55] max-w-[460px] mx-auto">
                  Thank you, <strong className="text-[#061b31]">{company || email}</strong>. Our{" "}
                  <strong className="text-[#061b31]">{interest}</strong> desk for{" "}
                  <strong className="text-[#061b31]">{country}</strong> will respond promptly.
                </p>
                <div className="pt-2">
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center h-[42px] px-5 rounded-[4px] bg-[#533afd] text-white text-[14px] font-medium"
                  >
                    Return to Homepage
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Direct Mumbai HQ Coordinates Footer Strip inside Card */}
          <div className="px-8 py-5 bg-[#f8fafd] border-t border-[#eef2f7] text-[12.5px] text-[#50617a] space-y-1">
            <div className="font-medium text-[#061b31]">
              {ORBIT_BRAND.legalName} — Corporate Office
            </div>
            <div>{ORBIT_BRAND.hqAddress}</div>
            <div>
              Phone: {ORBIT_BRAND.phones.join(" • ")} | Email:{" "}
              <a
                href={`mailto:${ORBIT_BRAND.emailClient}`}
                className="text-[#533afd] font-medium"
              >
                {ORBIT_BRAND.emailClient}
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-6 text-center text-[13px] text-[#64748d] border-t border-[#eef2f7] bg-white">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link href="/" className="hover:text-[#061b31]">
            Visit full website
          </Link>
          <Link href="/about" className="hover:text-[#061b31]">
            About Orbit Group
          </Link>
          <Link href="/leadership" className="hover:text-[#061b31]">
            Leadership
          </Link>
          <span>© 2026 {ORBIT_BRAND.legalName}</span>
        </div>
      </footer>
    </div>
  );
}
