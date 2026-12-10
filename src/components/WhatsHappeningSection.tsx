"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Scale, LayoutGrid } from "lucide-react";
import { StripeButton, StripeLink, IconButton } from "./StripePrimitives";
import { getActiveEdition } from "@/data/siteEditions";

export default function WhatsHappeningSection() {
  const edition = getActiveEdition();
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = edition.happeningsSlides;
  const total = slides.length;
  const activeSlide = slides[activeIndex];
  const upcomingIndices = Array.from(
    { length: total - 1 },
    (_, offset) => (activeIndex + 1 + offset) % total
  );

  return (
    <section className="w-full bg-white">
      {/* PART A: WHAT'S HAPPENING STACKED DECK CAROUSEL */}
      <div className="stripe-guide-frame stripe-guide-rails px-4 pt-[88px] sm:pt-[112px] pb-[76px]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.1] tracking-[-0.025em] font-normal text-[#061b31]">
              What&apos;s happening
            </h2>
            <p className="mt-3 text-[17px] sm:text-[18px] leading-[1.5] text-[#50617a]">
              Recent launches and news from Orbit Lifescience.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <IconButton label="Previous" onClick={() => setActiveIndex((i) => (i - 1 + total) % total)}>
              <ChevronLeft size={18} strokeWidth={1.75} />
            </IconButton>
            <IconButton label="Next" onClick={() => setActiveIndex((i) => (i + 1) % total)}>
              <ChevronRight size={18} strokeWidth={1.75} />
            </IconButton>
          </div>
        </div>

        <div className="flex items-stretch gap-3 h-[300px] sm:h-[420px] lg:h-[450px]">
          <a
            href={activeSlide.href}
            className="group relative flex-1 min-w-0 rounded-[12px] overflow-hidden bg-[#e5edf5]"
          >
            <img
              src={edition.media.happeningsDeck[activeIndex]}
              alt={activeSlide.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <div className="absolute left-6 bottom-6">
              <span className="px-3 py-1.5 rounded-full bg-white text-[#061b31] font-medium text-[13px]">
                {activeSlide.badge}
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-stretch gap-2.5 shrink-0">
            {upcomingIndices.map((slideIdx, pos) => {
              const widths = [
                "w-[144px]",
                "w-[82px]",
                "w-[40px]",
                "w-[20px]",
                "w-[12px]",
              ];
              return (
                <button
                  key={slideIdx}
                  type="button"
                  aria-label={`Show ${slides[slideIdx].title}`}
                  onClick={() => setActiveIndex(slideIdx)}
                  className={`${widths[pos] || "w-[10px]"} h-full rounded-[10px] overflow-hidden relative cursor-pointer transition-all duration-300 opacity-80 hover:opacity-100`}
                >
                  <img
                    src={edition.media.happeningsDeck[slideIdx]}
                    alt=""
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <p className="max-w-[740px] text-[15.5px] sm:text-[16.5px] text-[#50617a] leading-[1.48]">
            <span className="font-medium text-[#061b31]">
              {activeSlide.title}
            </span>{" "}
            {activeSlide.desc}
          </p>

          <StripeButton
            href={activeSlide.href}
            variant="secondary"
            size="sm"
            className="self-start shrink-0"
          >
            {activeSlide.cta}
          </StripeButton>
        </div>
      </div>

      {/* PART B: SCIENTIFIC MONOGRAPH OF THE QUARTER (Stripe Book-of-the-Week Layout) */}
      <div className="border-t border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px]">
          <div className="mb-10">
            <h3 className="text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] font-normal text-[#061b31]">
              From the library
            </h3>
            <p className="mt-2 text-[17px] leading-[1.5] text-[#50617a]">
              Technical papers and clinical notes from our formulation team.
            </p>
          </div>

          <div className="relative rounded-[16px] bg-[#f8fafd] border border-[#eef2f7] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-[#29363b] p-8 sm:p-10 flex items-center justify-center min-h-[320px]">
              <div className="w-full max-w-[320px] rounded-[8px] overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.4)] border border-white/15 bg-white">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={edition.media.publicationFeature}
                    alt=""
                    className="w-full h-full object-cover object-center"
                  />
                </div>

              </div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-12 lg:p-14 flex flex-col justify-center">
              <h4 className="text-[20px] sm:text-[23px] font-normal text-[#061b31] tracking-[-0.015em]">
                {edition.monographTitle}
              </h4>
              <div className="text-[16px] sm:text-[18px] font-light text-[#64748d] mt-1">
                {edition.monographAuthor}
              </div>

              <p className="mt-5 text-[14.5px] text-[#50617a] leading-[1.6] max-w-[540px]">
                {edition.monographBlurb}
              </p>

              <div className="mt-7 pt-6 border-t border-[#e5edf5]">
                <p className="text-[13px] text-[#64748d] max-w-[460px] leading-[1.45]">
                  More from Orbit Lifescience:
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  <a
                    href="/api"
                    className="btn inline-flex items-center gap-2.5 h-[38px] px-4 rounded-full bg-white border border-[#d4dee9] hover:border-[#95a4ba] text-[14px] font-medium text-[#061b31]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#f15822]" />
                    <span>API catalogue</span>
                  </a>

                  <a
                    href="/health-hub"
                    className="btn inline-flex items-center gap-2.5 h-[38px] px-4 rounded-full bg-white border border-[#d4dee9] hover:border-[#95a4ba] text-[14px] font-medium text-[#061b31]"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#533afd]" />
                    <span>Health Hub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 7: READY TO PARTNER PRE-FOOTER CTA */}
      <div className="border-t border-[#eef2f7] bg-[#fcfdff]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-[28px] sm:text-[34px] font-normal text-[#061b31] tracking-[-0.02em] leading-[1.15]">
                Ready to talk?
              </h2>
              <p className="max-w-[460px] text-[16px] text-[#50617a] leading-[1.5]">
                {edition.enterpriseSectionCopy}
              </p>
              <div className="pt-2">
                <StripeButton href={edition.heroPrimaryCta.href} variant="primary">
                  {edition.heroPrimaryCta.label}
                </StripeButton>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <Scale size={24} strokeWidth={1.5} className="text-[#533afd]" />
              <h3 className="text-[15px] font-medium text-[#061b31]">
                Commercial models
              </h3>
              <p className="text-[14px] text-[#50617a] leading-[1.48]">
                P2P transfer pricing, exclusive territory licensing and export
                supply terms.
              </p>
              <StripeLink href="/pricing">See the models</StripeLink>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <LayoutGrid size={24} strokeWidth={1.5} className="text-[#533afd]" />
              <h3 className="text-[15px] font-medium text-[#061b31]">
                Product portfolio
              </h3>
              <p className="text-[14px] text-[#50617a] leading-[1.48]">
                41 API classes, 12 formulation segments and 37 registered
                novel products.
              </p>
              <StripeLink href="/in-licensing">Browse products</StripeLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
