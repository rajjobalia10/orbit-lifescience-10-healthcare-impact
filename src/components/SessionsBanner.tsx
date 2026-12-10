import React from "react";
import { StripeButton } from "./StripePrimitives";
import { getActiveEdition } from "@/data/siteEditions";

export default function SessionsBanner() {
  const edition = getActiveEdition();

  return (
    <section className="w-full bg-white">
      <div className="stripe-guide-frame stripe-guide-rails px-4 py-[56px] sm:py-[76px]">
        <div className="relative w-full min-h-[340px] sm:h-[390px] rounded-[10px] overflow-hidden bg-[#060b1e] flex flex-col justify-between p-7 sm:p-12 lg:p-14 shadow-[0_20px_50px_-15px_rgba(6,27,49,0.25)]">
          <img
            src={edition.media.conferenceBanner}
            alt={edition.bannerTitle}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-70"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(6,14,34,0.92) 0%, rgba(6,14,34,0.72) 55%, rgba(6,14,34,0.25) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[600px]">
            <div className="text-[12px] font-mono uppercase tracking-widest text-[#f6a36c] mb-2.5">
              Orbit Lifescience • Strategic Spotlight
            </div>
            <h2 className="text-[28px] sm:text-[38px] lg:text-[42px] font-light leading-[1.08] tracking-[-0.022em] text-white">
              {edition.bannerTitle}
            </h2>
            <p className="mt-3 text-[15px] text-white/80 leading-[1.45]">
              {edition.bannerSubtitle}
            </p>
            <div className="mt-6">
              <StripeButton href={edition.bannerCta.href} variant="white" size="md">
                {edition.bannerCta.label}
              </StripeButton>
            </div>
          </div>

          <div className="relative z-10 mt-6 self-end flex items-center gap-2.5 text-white/95">
            <span className="text-[19px] font-semibold tracking-tight">Orbit</span>
            <span className="text-[19px] font-light tracking-tight text-white/80">
              lifescience
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
