"use client";

import React, { useState, useRef } from "react";
import { StripeButton, StripeLink } from "./StripePrimitives";
import { ORBIT_DIRECTORS } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

const P2P_SNIPPETS = [
  {
    id: "in-licensing",
    title: "In-Licensing Dossier",
    desc: "Deploy patented European & global novel formulations under your flagship brand.",
    code: "orbitAlliance.initialize({ model: 'in-licensing', dossiers: 37 });",
  },
  {
    id: "p2p-manufacturing",
    title: "P2P Brand Manufacturing",
    desc: "Scale WHO-GMP finished formulations across 350+ commercial brands.",
    code: "orbitAlliance.manufacture({ standard: 'WHO-GMP', skus: '300+' });",
  },
  {
    id: "api-sourcing",
    title: "GMP Bulk API Supply",
    desc: "Backward-integrated sterile & chronic APIs across 41 therapeutic classes.",
    code: "orbitImpex.supplyAPI({ classes: 41, grade: 'USP/EP/BP/IP' });",
  },
  {
    id: "global-exports",
    title: "44-Country Exports",
    desc: "Turnkey CTD/ACTD regulatory filings and cold-chain dispatch.",
    code: "orbitGlobal.export({ markets: 44, dossierFormat: 'CTD/ACTD' });",
  },
];

export default function BusinessSizesSection() {
  const edition = getActiveEdition();
  const [openAccordion, setOpenAccordion] = useState(0);
  const [activeSnippet, setActiveSnippet] = useState(0);
  const [activeDirectorIdx, setActiveDirectorIdx] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  const activeDirector = ORBIT_DIRECTORS[activeDirectorIdx];
  const currentSnippet = P2P_SNIPPETS[activeSnippet];

  return (
    <section className="w-full bg-white">
      {/* SECTION INTRO */}
      <div className="stripe-guide-frame stripe-guide-rails px-4 pt-[92px] sm:pt-[120px] pb-[56px]">
        <div className="max-w-[760px]">
          <h2 className="text-[30px] sm:text-[37px] lg:text-[40px] leading-[1.12] tracking-[-0.02em] font-light">
            <span className="font-normal text-[#061b31]">
              {edition.enterpriseIntroBold}
            </span>{" "}
            <span className="text-[#64748d] font-light">
              {edition.enterpriseIntroMuted}
            </span>
          </h2>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4A: 4-ITEM ENTERPRISE ACCORDION + DEDICATED PHARMA DESKS              */}
      {/* ===================================================================== */}
      <div className="border-t border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[64px] sm:py-[84px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-6 space-y-6">
              <h3 className="max-w-[490px] text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.018em] font-normal text-[#061b31]">
                {edition.enterpriseSectionTitle}
              </h3>
              <StripeButton href="/enterprise" variant="primary">
                Orbit for Enterprise Pharma
              </StripeButton>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[16px] text-[#50617a] leading-[1.5]">
                {edition.enterpriseSectionCopy}
              </p>
            </div>
          </div>

          {/* 4-Item Interactive Accordion */}
          <div className="border-t border-dashed border-[#e5edf5] divide-y divide-dashed divide-[#e5edf5]">
            {edition.accordionItems.map((item, idx) => {
              const isOpen = openAccordion === idx;
              const badgeColors = [
                "bg-[#f15822] text-white",
                "bg-[#061b31] text-white",
                "bg-[#533afd] text-white",
                "bg-[#0f766e] text-white",
              ];
              return (
                <div key={item.name} className="py-5">
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(idx)}
                      className="flex items-center gap-4 text-left group cursor-pointer flex-1"
                    >
                      <span
                        className={`w-[40px] h-[40px] rounded-[6px] font-mono text-[11px] font-bold inline-flex items-center justify-center shrink-0 ${badgeColors[idx]}`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-[18px] sm:text-[20px] font-normal text-[#061b31] group-hover:text-[#533afd] transition-colors leading-[1.25]">
                        {item.headline}
                      </span>
                    </button>

                    {isOpen ? (
                      <StripeButton
                        href={item.href}
                        variant="secondary"
                        size="sm"
                        className="shrink-0"
                      >
                        Explore pillar
                      </StripeButton>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(idx)}
                        className="w-[38px] h-[38px] rounded-[4px] bg-[#e8e9ff] text-[#533afd] hover:bg-[#d6d9fc] inline-flex items-center justify-center text-[18px] shrink-0 cursor-pointer"
                      >
                        +
                      </button>
                    )}
                  </div>

                  {isOpen && (
                    <div className="mt-6 space-y-5">
                      <div className="w-full h-[280px] sm:h-[420px] lg:h-[480px] rounded-[8px] overflow-hidden bg-[#f8fafd] border border-[#eef2f7]">
                        <img
                          src={edition.media.enterpriseCases[idx]}
                          alt={item.headline}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-1 text-[14.5px] leading-[1.45]">
                        <div className="sm:col-span-3 text-[#50617a]">
                          <span className="font-medium text-[#061b31]">
                            {item.stat1Bold}
                          </span>{" "}
                          {item.stat1Rest}
                        </div>
                        <div className="sm:col-span-3 text-[#50617a]">
                          <span className="font-medium text-[#061b31]">
                            {item.stat2Bold}
                          </span>{" "}
                          {item.stat2Rest}
                        </div>
                        <div className="sm:col-span-6 text-[#50617a]">
                          <span className="font-medium text-[#061b31]">
                            Focus verticals:
                          </span>{" "}
                          {item.segments}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 3 Dedicated Orbit Specialist Desks */}
          <div className="mt-16 pt-4">
            <h4 className="text-[21px] sm:text-[23px] font-normal text-[#061b31] tracking-[-0.015em] mb-8">
              Accelerate commercialization with dedicated Orbit teams
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col justify-between space-y-3.5">
                <div className="space-y-3.5">
                  <div className="w-[40px] h-[40px] rounded-[6px] border border-[#e5edf5] bg-white text-[#533afd] flex items-center justify-center font-mono text-[14px] font-bold">
                    Rx
                  </div>
                  <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                    <span className="font-medium text-[#061b31]">
                      Regulatory &amp; Dossier Desk.
                    </span>{" "}
                    End-to-end CTD/ACTD compilation, DCGI/FSSAI registration,
                    and Zone IVb stability dossiers.
                  </p>
                </div>
                <StripeLink href="/operations">View Regulatory QA</StripeLink>
              </div>

              <div className="flex flex-col justify-between space-y-3.5">
                <div className="space-y-3.5">
                  <div className="w-[40px] h-[40px] rounded-[6px] border border-[#e5edf5] bg-white text-[#533afd] flex items-center justify-center font-mono text-[13px] font-bold">
                    P2P
                  </div>
                  <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                    <span className="font-medium text-[#061b31]">
                      Tech-Transfer Specialists.
                    </span>{" "}
                    Work with Orbit formulation engineers who scale and validate
                    complex batches on your behalf.
                  </p>
                </div>
                <StripeLink href="/enterprise">View P2P Model</StripeLink>
              </div>

              <div className="flex flex-col justify-between space-y-3.5">
                <div className="space-y-3.5">
                  <div className="w-[40px] h-[40px] rounded-[6px] border border-[#e5edf5] bg-white text-[#533afd] flex items-center justify-center font-mono text-[13px] font-bold">
                    GMP
                  </div>
                  <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                    <span className="font-medium text-[#061b31]">
                      Global Supply &amp; Cold-Chain.
                    </span>{" "}
                    Seamless export dispatch and ongoing pharmacovigilance
                    support across 44 countries.
                  </p>
                </div>
                <StripeLink href="/contact">Contact Supply Desk</StripeLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4B: 7-CARD PORTFOLIO CAROUSEL + ORBIT IMPEX & ORBIT FINANCIAL PROMOS  */}
      {/* ===================================================================== */}
      <div className="border-t border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[68px] sm:py-[88px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <h3 className="max-w-[460px] text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.018em] font-normal text-[#061b31]">
                {edition.carouselHeading}
              </h3>
              <StripeButton href="/in-licensing" variant="primary">
                Explore Product Suite
              </StripeButton>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[16px] text-[#50617a] leading-[1.5]">
                {edition.carouselCopy}
              </p>
            </div>
          </div>

          <div className="mt-8 mb-5 flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => scrollCarousel(-1)}
              className="w-[38px] h-[38px] rounded-[4px] border border-[#e5edf5] bg-white text-[#50617a] hover:text-[#061b31] inline-flex items-center justify-center cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => scrollCarousel(1)}
              className="w-[38px] h-[38px] rounded-[4px] bg-[#e8e9ff] text-[#533afd] hover:bg-[#d6d9fc] inline-flex items-center justify-center cursor-pointer"
            >
              →
            </button>
          </div>

          <div
            ref={carouselRef}
            className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
          >
            {edition.carouselCards.map((card, idx) => (
              <a
                key={`${card.tag}-${idx}`}
                href={card.href}
                className="group snap-start shrink-0 w-[285px] sm:w-[318px] flex flex-col"
              >
                <div className="relative h-[360px] w-full rounded-[8px] overflow-hidden bg-[#0b1021] border border-[#eef2f7]">
                  <img
                    src={edition.media.portfolioCarousel[idx]}
                    alt={card.tag}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
                  <div className="absolute left-5 bottom-4">
                    <span className="px-2.5 py-1 rounded bg-white/95 text-[#061b31] text-[12px] font-semibold tracking-tight shadow-sm">
                      {card.tag}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-[15px] text-[#061b31] leading-[1.4] font-normal">
                  {card.title}
                </p>
                <div className="mt-2.5">
                  <span className="inline-flex items-center text-[14.5px] font-medium text-[#533afd] group-hover:text-[#2e2b8c]">
                    <span>{card.cta}</span>
                    <span className="ml-1.5">›</span>
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* 2 Bottom Group Promo Cards: Orbit Impex & Orbit Financial Capital */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative rounded-[8px] border border-[#e5edf5] bg-[#f8fafd] p-7 sm:p-8 overflow-hidden flex flex-col justify-between min-h-[188px]">
              <div
                className="pointer-events-none absolute top-0 right-0 bottom-0 w-[190px]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 190 200" className="w-full h-full" preserveAspectRatio="none">
                  <polygon points="85,0 190,0 190,200 10,200" fill="#533afd" opacity="0.9" />
                  <polygon points="120,0 190,0 190,200 75,200" fill="#a855f7" opacity="0.85" />
                </svg>
              </div>
              <div className="relative z-10 max-w-[350px] space-y-4">
                <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                  <span className="font-medium text-[#061b31]">
                    Orbit Impex (Est. 2000).
                  </span>{" "}
                  Global manufacturing, raw-material sourcing, and supply of
                  complex GMP APIs &amp; intermediates across WHO-GMP approved units.
                </p>
                <StripeLink href="/api">Explore 41 API Classes</StripeLink>
              </div>
            </div>

            <div className="relative rounded-[8px] border border-[#e5edf5] bg-[#f8fafd] p-7 sm:p-8 overflow-hidden flex flex-col justify-between min-h-[188px]">
              <div
                className="pointer-events-none absolute top-0 right-0 bottom-0 w-[190px]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 190 200" className="w-full h-full" preserveAspectRatio="none">
                  <polygon points="85,0 190,0 190,200 10,200" fill="#f5cf60" />
                  <polygon points="120,0 190,0 190,200 95,200" fill="#f15822" />
                </svg>
              </div>
              <div className="relative z-10 max-w-[350px] space-y-4">
                <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                  <span className="font-medium text-[#061b31]">
                    Orbit Group &amp; M&amp;A Advisory.
                  </span>{" "}
                  Backed by Orbit Financial Capital for strategic healthcare
                  licensing, joint ventures, and corporate finance advisory.
                </p>
                <StripeLink href="/pricing">View Licensing Structures</StripeLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4C: BOARD OF DIRECTORS SHOWCASE (AUTHENTIC PHOTOS PRESERVED ON ALL 10)*/}
      {/* ===================================================================== */}
      <div className="border-t border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[68px] sm:py-[92px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-[12.5px] font-mono uppercase tracking-wider text-[#533afd]">
                Orbit Group Board of Directors
              </div>
              <h3 className="max-w-[470px] text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.018em] font-normal text-[#061b31]">
                Guided by four decades of pharmaceutical leadership
              </h3>
              <StripeButton href="/leadership" variant="primary">
                Meet Our Directors
              </StripeButton>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[16px] text-[#50617a] leading-[1.5]">
                Orbit Lifescience thrives under the vision and stewardship of
                experienced industry leaders combining 45+ years of chemical,
                pharmaceutical, and global licensing mastery.
              </p>
            </div>
          </div>

          {/* 3 Director Portrait Cards — Authentic Photos from orbitlifescience.com */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ORBIT_DIRECTORS.map((dir, idx) => (
              <div
                key={dir.name}
                onClick={() => setActiveDirectorIdx(idx)}
                className={`rounded-[10px] border transition-all cursor-pointer overflow-hidden flex flex-col justify-between bg-white ${
                  activeDirectorIdx === idx
                    ? "border-[#533afd] shadow-[0_18px_40px_-15px_rgba(83,58,253,0.18)]"
                    : "border-[#e5edf5] hover:border-[#bac8da]"
                }`}
              >
                <div>
                  <div className="aspect-[7/5] w-full bg-[#f4f6fa] overflow-hidden border-b border-[#eef2f7]">
                    <img
                      src={dir.photo}
                      alt={dir.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-[19px] font-medium text-[#061b31]">
                      {dir.name}
                    </div>
                    <div className="text-[13.5px] font-medium text-[#533afd] mt-0.5">
                      {dir.title}
                    </div>
                    <div className="text-[12.5px] text-[#64748d] mt-1">
                      {dir.roleFocus}
                    </div>
                    <p className="mt-4 text-[13.5px] text-[#50617a] leading-[1.55] line-clamp-4">
                      {dir.bio}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-2">
                  <StripeLink href="/leadership">Full biography</StripeLink>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive P2P / Licensing Workbench + Centered Borderless Executive Quote */}
          <div className="mt-16 rounded-[10px] border border-[#e5edf5] bg-[#f8fafd] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-[6px] border border-[#e5edf5]">
                {P2P_SNIPPETS.map((sn, idx) => (
                  <button
                    key={sn.id}
                    type="button"
                    onClick={() => setActiveSnippet(idx)}
                    className={`px-3 py-1.5 rounded-[4px] text-[12px] font-medium transition-colors cursor-pointer ${
                      activeSnippet === idx
                        ? "bg-[#533afd] text-white"
                        : "text-[#061b31] hover:bg-[#f5f5ff]"
                    }`}
                  >
                    {sn.title}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11.5px] text-[#533afd]">
                {currentSnippet.code}
              </span>
            </div>

            <div className="max-w-[780px] mx-auto text-center py-6">
              <blockquote className="text-[20px] sm:text-[24px] font-light text-[#061b31] leading-[1.38] tracking-[-0.012em]">
                &ldquo;{activeDirector.bio}&rdquo;
              </blockquote>
              <div className="mt-5 text-[14.5px] text-[#50617a]">
                <span className="font-medium text-[#061b31]">
                  {activeDirector.name},
                </span>{" "}
                {activeDirector.title}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
