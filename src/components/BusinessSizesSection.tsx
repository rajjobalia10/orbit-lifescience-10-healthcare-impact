"use client";

import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight, Plus, FileCheck2, FlaskConical, Truck } from "lucide-react";
import { StripeButton, StripeLink, IconButton, HoverArrow } from "./StripePrimitives";
import { ORBIT_DIRECTORS } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function BusinessSizesSection() {
  const edition = getActiveEdition();
  const [openAccordion, setOpenAccordion] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  };


  return (
    <section className="w-full bg-white">
      {/* SECTION INTRO */}
      <div className="stripe-guide-frame stripe-guide-rails px-4 pt-[92px] sm:pt-[120px] pb-[56px]">
        <div className="max-w-[760px]">
          <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.1] tracking-[-0.025em] font-normal text-[#061b31]">
            {edition.enterpriseIntroBold}
          </h2>
          <p className="mt-4 max-w-[600px] text-[17px] sm:text-[18px] leading-[1.5] text-[#50617a]">
            {edition.enterpriseIntroMuted}
          </p>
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
                Orbit for enterprise
              </StripeButton>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[16px] text-[#50617a] leading-[1.5]">
                {edition.enterpriseSectionCopy}
              </p>
            </div>
          </div>

          {/* 4-Item Interactive Accordion */}
          <div className="border-t border-[#e5edf5] divide-y divide-[#e5edf5]">
            {edition.accordionItems.map((item, idx) => {
              const isOpen = openAccordion === idx;
              return (
                <div key={item.name} className="py-6">
                  <div className="flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(idx)}
                      className="flex items-center gap-4 text-left group cursor-pointer flex-1"
                    >
                      <span className={`w-[28px] text-[14px] tabular-nums shrink-0 transition-colors ${isOpen ? "text-[#533afd]" : "text-[#95a4ba]"}`}>
                        0{idx + 1}
                      </span>
                      <span className={`text-[18px] sm:text-[20px] font-normal transition-colors leading-[1.3] ${isOpen ? "text-[#061b31]" : "text-[#50617a] group-hover:text-[#061b31]"}`}>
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
                        Learn more
                      </StripeButton>
                    ) : (
                      <IconButton label={`Open: ${item.headline}`} onClick={() => setOpenAccordion(idx)} className="shrink-0">
                        <Plus size={16} strokeWidth={1.75} />
                      </IconButton>
                    )}
                  </div>

                  {isOpen && (
                    <div className="mt-6 space-y-5">
                      <div className="w-full h-[260px] sm:h-[380px] lg:h-[440px] rounded-[12px] overflow-hidden bg-[#f8fafd]">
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
                            Focus:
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
              Work directly with our specialist teams
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col justify-between space-y-3.5">
                <div className="space-y-3.5">
                  <FileCheck2 size={24} strokeWidth={1.5} className="text-[#533afd]" />
                  <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                    <span className="font-medium text-[#061b31]">
                      Regulatory &amp; Dossier Desk.
                    </span>{" "}
                    End-to-end CTD/ACTD compilation, DCGI/FSSAI registration,
                    and Zone IVb stability dossiers.
                  </p>
                </div>
                <StripeLink href="/operations">Regulatory and QA</StripeLink>
              </div>

              <div className="flex flex-col justify-between space-y-3.5">
                <div className="space-y-3.5">
                  <FlaskConical size={24} strokeWidth={1.5} className="text-[#533afd]" />
                  <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                    <span className="font-medium text-[#061b31]">
                      Tech-Transfer Specialists.
                    </span>{" "}
                    Work with Orbit formulation engineers who scale and validate
                    complex batches on your behalf.
                  </p>
                </div>
                <StripeLink href="/enterprise">How P2P works</StripeLink>
              </div>

              <div className="flex flex-col justify-between space-y-3.5">
                <div className="space-y-3.5">
                  <Truck size={24} strokeWidth={1.5} className="text-[#533afd]" />
                  <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                    <span className="font-medium text-[#061b31]">
                      Global Supply &amp; Cold-Chain.
                    </span>{" "}
                    Export dispatch and ongoing pharmacovigilance
                    support across 44 countries.
                  </p>
                </div>
                <StripeLink href="/contact">Contact the supply team</StripeLink>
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
                View all products
              </StripeButton>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[16px] text-[#50617a] leading-[1.5]">
                {edition.carouselCopy}
              </p>
            </div>
          </div>

          <div className="mt-8 mb-5 flex items-center justify-end gap-2">
            <IconButton label="Previous" onClick={() => scrollCarousel(-1)}>
              <ChevronLeft size={18} strokeWidth={1.75} />
            </IconButton>
            <IconButton label="Next" onClick={() => scrollCarousel(1)}>
              <ChevronRight size={18} strokeWidth={1.75} />
            </IconButton>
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
                <div className="relative h-[360px] w-full rounded-[12px] overflow-hidden bg-[#0b1021]">
                  <img
                    src={edition.media.portfolioCarousel[idx]}
                    alt={card.tag}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />

                </div>

                <div className="mt-4 eyebrow text-[#533afd]">{card.tag}</div>
                <p className="mt-1 text-[15px] text-[#061b31] leading-[1.45] font-normal">
                  {card.title}
                </p>
                <div className="mt-2.5">
                  <span className="stripe-arrow-trigger inline-flex items-center text-[14.5px] font-medium text-[#533afd] group-hover:text-[#2e2b8c]">
                    <span>{card.cta}</span>
                    <HoverArrow />
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* 2 Bottom Group Promo Cards: Orbit Impex & Orbit Financial Capital */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative rounded-[12px] border border-[#e5edf5] bg-[#f8fafd] p-7 sm:p-8 overflow-hidden flex flex-col justify-between min-h-[188px]">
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

            <div className="relative rounded-[12px] border border-[#e5edf5] bg-[#f8fafd] p-7 sm:p-8 overflow-hidden flex flex-col justify-between min-h-[188px]">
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
              <div className="eyebrow text-[#533afd]">Leadership</div>
              <h3 className="max-w-[470px] text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.018em] font-normal text-[#061b31]">
                Guided by four decades of pharmaceutical leadership
              </h3>
              <StripeButton href="/leadership" variant="primary">
                Meet the directors
              </StripeButton>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="text-[16px] text-[#50617a] leading-[1.5]">
                Orbit Lifescience is run by the Sheth family, who between them
                bring more than 45 years in chemicals, pharmaceuticals and
                international licensing.
              </p>
            </div>
          </div>

          {/* 3 Director Portrait Cards — Authentic Photos from orbitlifescience.com */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ORBIT_DIRECTORS.map((dir) => (
              <a
                key={dir.name}
                href="/leadership"
                className="group card-lift rounded-[12px] border border-[#e5edf5] overflow-hidden flex flex-col justify-between bg-white"
              >
                <div>
                  <div className="aspect-[7/5] w-full bg-[#f4f6fa] overflow-hidden">
                    <img
                      src={dir.photo}
                      alt={dir.name}
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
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
                <div className="px-6 pb-6 pt-1">
                  <span className="stripe-arrow-trigger inline-flex items-center text-[15px] font-medium text-[#533afd]">
                    Full biography
                    <HoverArrow />
                  </span>
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
