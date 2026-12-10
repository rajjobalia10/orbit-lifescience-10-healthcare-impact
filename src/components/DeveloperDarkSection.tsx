"use client";

import React, { useState } from "react";
import { StripeButton, StripeLink } from "./StripePrimitives";
import { getActiveEdition } from "@/data/siteEditions";

const DOSSIER_METHODS = [
  "compileCTDDossier",
  "validateZoneIVb",
  "releaseGMPBatch",
  "registerInLicense",
  "dispatchColdChain",
];

export default function DeveloperDarkSection() {
  const edition = getActiveEdition();
  const [selectedMethod, setSelectedMethod] = useState("validateZoneIVb");

  return (
    <section className="w-full bg-[#0a1128] text-white overflow-hidden">
      {/* BLOCK 1: INTEGRATED GMP & LICENSING ARCHITECTURE DIAGRAM */}
      <div className="stripe-guide-frame stripe-guide-rails-dark px-4 pt-[96px] sm:pt-[116px] pb-[84px]">
        <div className="max-w-[940px] space-y-6">
          <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.13] tracking-[-0.02em] font-light">
            <span className="font-normal text-white">
              {edition.rdDarkHeadingBold}
            </span>{" "}
            <span className="text-[#839bc8] font-light">
              {edition.rdDarkHeadingMuted}
            </span>
          </h2>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <StripeButton href="/operations" variant="primary">
              Explore WHO-GMP Operations
            </StripeButton>
            <StripeButton href="/api" variant="darkOutline" arrow={false}>
              Browse 41 API Classes
            </StripeButton>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/10 max-w-[660px]">
          <h3 className="text-[19px] sm:text-[22px] leading-[1.35] tracking-[-0.01em] font-light">
            <span className="font-normal text-white">
              Connect molecule synthesis to commercial brand scale.
            </span>{" "}
            <span className="text-[#839bc8]">
              Orchestrate raw-material sourcing, GMP bulk APIs, novel delivery
              formulation, and regulatory CTD filings across 44 global markets.
            </span>
          </h3>
        </div>

        {/* Dotted-Matrix Pharma Value-Chain Architecture Diagram (Exact Stripe Developer Layout) */}
        <div
          className="mt-10 relative py-10 px-4 sm:px-10 overflow-hidden rounded-[10px] border border-[#23356e]/50"
          style={{
            backgroundImage:
              "radial-gradient(rgba(131, 155, 200, 0.2) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        >
          <div className="max-w-[920px] mx-auto flex flex-col items-center">
            {/* Top 5 Pharmacopoeia / Regulatory Standards Slots */}
            <div className="w-full max-w-[520px] p-2.5 rounded-[8px] bg-[#10193d] border border-[#23356e]/70 grid grid-cols-5 gap-2 text-center font-mono text-[10px] text-[#92adff]">
              <div className="py-1.5 rounded-[4px] border border-dashed border-[#3b4f94]">
                WHO-GMP
              </div>
              <div className="py-1.5 rounded-[4px] border border-dashed border-[#3b4f94]">
                USP / EP
              </div>
              <div className="py-1.5 rounded-[4px] border border-dashed border-[#3b4f94]">
                BP / IP
              </div>
              <div className="py-1.5 rounded-[4px] border border-dashed border-[#3b4f94]">
                CTD / ACTD
              </div>
              <div className="py-1.5 rounded-[4px] border border-dashed border-[#3b4f94]">
                ZONE IVb
              </div>
            </div>

            <div className="w-full max-w-[360px] flex justify-between px-8">
              <div className="flex flex-col items-center">
                <div className="h-7 border-l border-dashed border-[#5d64fe]/70" />
                <span className="px-3.5 py-1.5 rounded-[5px] bg-[#533afd] text-white text-[12px] font-medium shadow-[0_0_20px_rgba(83,58,253,0.45)]">
                  Orbit Impex APIs
                </span>
                <div className="h-6 border-l border-dashed border-[#5d64fe]/70" />
              </div>

              <div className="flex flex-col items-center">
                <div className="h-7 border-l border-dashed border-[#5d64fe]/70" />
                <span className="px-3.5 py-1.5 rounded-[5px] bg-[#533afd] text-white text-[12px] font-medium shadow-[0_0_20px_rgba(83,58,253,0.45)]">
                  NDDS &amp; R&amp;D Lab
                </span>
                <div className="h-6 border-l border-dashed border-[#5d64fe]/70" />
              </div>
            </div>

            <div className="w-full max-w-[260px] border-t border-dashed border-[#5d64fe]/60 -mb-px" />

            {/* Middle Row */}
            <div className="w-full flex flex-col md:flex-row items-center justify-center gap-0">
              <div className="p-2.5 rounded-[8px] bg-[#111b42] border border-[#23356e]/80 grid grid-cols-3 gap-2 shrink-0 text-[9.5px] font-mono font-bold">
                <div className="w-10 h-10 rounded-[6px] bg-[#f15822] text-white flex items-center justify-center">
                  OSD
                </div>
                <div className="w-10 h-10 rounded-[6px] bg-[#13b5ea] text-white flex items-center justify-center">
                  FILM
                </div>
                <div className="w-10 h-10 rounded-[6px] bg-[#2563eb] text-white flex items-center justify-center">
                  LIPO
                </div>
                <div className="w-10 h-10 rounded-[6px] border border-dashed border-[#3b4f94] text-[#839bc8] flex items-center justify-center">
                  CAP
                </div>
                <div className="w-10 h-10 rounded-[6px] bg-white text-[#061b31] flex items-center justify-center">
                  DERM
                </div>
                <div className="w-10 h-10 rounded-[6px] bg-[#10b981] text-white flex items-center justify-center">
                  PRO
                </div>
              </div>

              <div className="hidden md:block w-8 border-t border-dashed border-[#5d64fe]/70" />

              <a
                href="/in-licensing"
                className="my-2 md:my-0 px-3.5 py-2 rounded-[5px] bg-[#533afd] hover:bg-[#665efd] text-white text-[12px] font-medium whitespace-nowrap shadow-[0_0_24px_rgba(83,58,253,0.45)]"
              >
                In-Licensing Hub
              </a>

              <div className="hidden md:block w-9 border-t border-dashed border-[#5d64fe]/70" />

              {/* Center Glowing Orbit Core */}
              <div className="w-[82px] h-[74px] rounded-[10px] bg-gradient-to-br from-[#f15822] via-[#533afd] to-[#141642] border border-[#7f7dfc]/50 shadow-[0_0_40px_rgba(83,58,253,0.45)] flex flex-col items-center justify-center shrink-0">
                <span className="text-[15px] font-bold tracking-tight text-white">
                  Orbit
                </span>
                <span className="text-[9px] text-white/80 font-mono">
                  WHO-GMP
                </span>
              </div>

              <div className="hidden md:block w-9 border-t border-dashed border-[#5d64fe]/70" />

              <a
                href="/enterprise"
                className="my-2 md:my-0 px-3.5 py-2 rounded-[5px] bg-[#533afd] hover:bg-[#665efd] text-white text-[12px] font-medium whitespace-nowrap shadow-[0_0_24px_rgba(83,58,253,0.45)]"
              >
                P2P Manufacturing
              </a>

              <div className="hidden md:block w-16 border-t border-dashed border-[#5d64fe]/70" />

              <div className="px-3 h-10 rounded-[6px] bg-white text-[#061b31] font-mono font-bold text-[11px] flex items-center justify-center shadow shrink-0">
                44 NATIONS
              </div>
            </div>

            <div className="h-7 border-l border-dashed border-[#5d64fe]/70" />

            <div className="px-4 py-1.5 rounded-[5px] bg-[#533afd] text-white text-[12px] font-medium shadow-[0_0_24px_rgba(83,58,253,0.45)]">
              Quality Assurance &amp; Batch Release
            </div>

            <div className="h-5 border-l border-dashed border-[#5d64fe]/60" />
            <div className="w-[180px] border-t border-dashed border-[#3b4f94]" />
            <div className="flex items-center justify-center gap-3 mt-2 font-mono text-[9.5px] text-[#839bc8]">
              {["HPLC", "GC-MS", "DISS", "COA"].map((lbl) => (
                <div
                  key={lbl}
                  className="w-[42px] h-[36px] rounded-[5px] border border-dashed border-[#3b4f94]/90 bg-[#0d1638]/50 flex items-center justify-center"
                >
                  {lbl}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BLOCK 2: SCALE WITH CONFIDENCE METRICS */}
      <div className="border-t border-white/10">
        <div className="stripe-guide-frame stripe-guide-rails-dark px-4 py-[80px] sm:py-[96px]">
          <div className="max-w-[620px] mb-10">
            <h3 className="text-[19px] sm:text-[22px] leading-[1.35] tracking-[-0.01em] font-light">
              <span className="font-normal text-white">
                Scale therapeutic franchises with confidence.
              </span>{" "}
              <span className="text-[#839bc8]">
                Consistent pharmacopoeial purity, rapid tech-transfer lead times,
                and uninterrupted supply across peak seasonal healthcare demand.
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
            <div>
              <div className="text-[40px] sm:text-[50px] font-light leading-none tracking-[-0.025em] bg-gradient-to-r from-[#f6b28f] via-[#e891b9] to-[#c471ed] bg-clip-text text-transparent tabular-nums">
                {edition.scaleStats[0].value}
              </div>
              <div className="mt-2.5 text-[14px] text-white/90">
                {edition.scaleStats[0].desc}
              </div>
            </div>

            <div>
              <div className="text-[40px] sm:text-[50px] font-light leading-none tracking-[-0.025em] bg-gradient-to-r from-[#c471ed] to-[#9a8cff] bg-clip-text text-transparent tabular-nums">
                {edition.scaleStats[1].value}
              </div>
              <div className="mt-2.5 text-[14px] text-white/90">
                {edition.scaleStats[1].desc}
              </div>
            </div>

            <div>
              <div className="text-[40px] sm:text-[50px] font-light leading-none tracking-[-0.025em] bg-gradient-to-r from-[#8b78ff] to-[#637dff] bg-clip-text text-transparent tabular-nums">
                {edition.scaleStats[2].value}
              </div>
              <div className="mt-2.5 text-[14px] text-white/90">
                {edition.scaleStats[2].desc}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BLOCK 3: CHOOSE YOUR PARTNERSHIP PATH (3 VISUAL CARDS) */}
      <div className="border-t border-white/10">
        <div className="stripe-guide-frame stripe-guide-rails-dark px-4 py-[84px] sm:py-[104px]">
          <div className="max-w-[660px] mb-12">
            <h3 className="text-[19px] sm:text-[22px] leading-[1.35] tracking-[-0.01em] font-light">
              <span className="font-normal text-white">
                Choose a partnership pathway.
              </span>{" "}
              <span className="text-[#839bc8]">
                Whether launching a turnkey private brand, licensing a European
                novel asset, or sourcing GMP bulk APIs, Orbit adapts to your business.
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* PATH 1: Turnkey Ready-to-Brand In-Licensing */}
            <div className="flex flex-col justify-between space-y-5">
              <div className="h-[265px] rounded-[8px] bg-[#121c44] border border-[#23356e]/80 p-5 flex flex-col justify-between">
                <div className="space-y-2.5 text-[11px]">
                  <div className="bg-white text-[#061b31] rounded-[6px] p-3 font-medium shadow">
                    Need a clinically differentiated iron or probiotic brand in 90 days?
                  </div>
                  <div className="bg-[#1e2c63] text-white/95 rounded-[6px] p-3 ml-4">
                    Deploy Fortiferrum Liposomal Iron or Smart-Cap Bacillus Clausii with full FSSAI/DCGI dossier.
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] font-mono text-[#92adff]">
                  <span>37 REGISTERED ASSETS</span>
                  <span>TURNKEY LAUNCH</span>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-[14.5px] text-[#a3b5d6] leading-[1.5]">
                  <span className="font-medium text-white">
                    In-License a novel brand.
                  </span>{" "}
                  Commercialize patented oral films, transdermal patches,
                  dermo-cosmetics, and medical devices under your brand.
                </p>
                <StripeLink href="/in-licensing" dark>
                  Explore In-Licensing
                </StripeLink>
              </div>
            </div>

            {/* PATH 2: 12 Therapeutic Formulation Grid */}
            <div className="flex flex-col justify-between space-y-5">
              <div className="h-[265px] rounded-[8px] bg-[#121c44] border border-[#23356e]/80 p-5 grid grid-cols-3 gap-2.5 content-center text-center font-mono text-[11px] font-semibold">
                {[
                  { t: "CARDIO", c: "bg-[#4f28ff] text-white" },
                  { t: "DIABETIC", c: "bg-white text-[#061b31]" },
                  { t: "CNS", c: "bg-[#7f54b3] text-white" },
                  { t: "GASTRO", c: "bg-[#10b981] text-white" },
                  { t: "NSAIDS", c: "bg-[#f15822] text-white" },
                  { t: "ANTIBIOTIC", c: "bg-white text-[#061b31]" },
                  { t: "DERMA", c: "bg-[#ec4899] text-white" },
                  { t: "GYNEC", c: "bg-[#2563eb] text-white" },
                  { t: "AYURVEDA", c: "bg-[#eab308] text-[#061b31]" },
                ].map((b) => (
                  <div
                    key={b.t}
                    className={`h-[54px] rounded-[8px] shadow flex items-center justify-center ${b.c}`}
                  >
                    {b.t}
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <p className="text-[14.5px] text-[#a3b5d6] leading-[1.5]">
                  <span className="font-medium text-white">
                    P2P Contract Manufacturing.
                  </span>{" "}
                  Scale across 12 acute and chronic therapeutic formulation lines
                  trusted by 40 ORG IMS Top-100 companies.
                </p>
                <StripeLink href="/formulation" dark>
                  See 12 Therapy Lines
                </StripeLink>
              </div>
            </div>

            {/* PATH 3: Digital Dossier & Tech-Transfer Specification Console */}
            <div className="flex flex-col justify-between space-y-5">
              <div className="h-[265px] rounded-[8px] bg-[#10183b] border border-[#23356e]/80 overflow-hidden flex flex-col justify-between font-mono text-[11px]">
                <div className="relative p-4 space-y-1 text-[#c0cee6]">
                  <div>
                    <span className="text-[#6480b2] mr-3">1</span>
                    <span className="text-[#92adff]">const</span> dossier ={" "}
                    <span className="text-[#c4b5fd]">orbitGMP</span>(
                  </div>
                  <div>
                    <span className="text-[#6480b2] mr-3">2</span>
                    <span className="text-[#f6b28f]">
                      &nbsp;&nbsp;&apos;WHO-GMP-MUMBAI-400004&apos;
                    </span>
                  </div>
                  <div>
                    <span className="text-[#6480b2] mr-3">3</span>);
                  </div>
                  <div>
                    <span className="text-[#6480b2] mr-3">4</span>
                    <span className="text-[#92adff]">await</span> dossier.
                  </div>

                  <div className="absolute left-[122px] top-[76px] w-[158px] rounded-[5px] bg-[#1a2554] border border-[#384d8f] shadow-xl py-1 z-10 text-[10px]">
                    {DOSSIER_METHODS.map((fn) => (
                      <button
                        key={fn}
                        type="button"
                        onClick={() => setSelectedMethod(fn)}
                        className={`w-full px-2.5 py-0.5 text-left block cursor-pointer ${
                          selectedMethod === fn
                            ? "bg-[#2f4185] text-white"
                            : "text-[#a3b5d6] hover:bg-white/5"
                        }`}
                      >
                        {fn}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="h-[20px] bg-[#182352] px-2 flex items-center justify-between text-[9.5px]">
                    <span className="px-1.5 bg-[#92adff] text-[#0a1128] font-bold rounded-[2px]">
                      CTD-SPEC
                    </span>
                    <span className="text-[#839bc8]">USP / EP / IP • 100%</span>
                  </div>
                  <div className="p-3 bg-[#1d1760] text-[10px] space-y-0.5 text-[#d4deef]">
                    <div>$ orbit-qa verify --pharmacopoeia USP-EP-IP</div>
                    <div className="text-[#a8bfff]">
                      &gt; Ready! COA &amp; DMF package validated.
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <p className="text-[14.5px] text-[#a3b5d6] leading-[1.5]">
                  <span className="font-medium text-white">
                    Custom API &amp; Tech-Transfer.
                  </span>{" "}
                  Request working standards, impurity profiles, and custom synthesis
                  scale-up directly from Orbit Impex.
                </p>
                <StripeLink href="/api" dark>
                  Inspect API Specs
                </StripeLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
