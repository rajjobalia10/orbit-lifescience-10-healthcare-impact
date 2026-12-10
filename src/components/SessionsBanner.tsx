import React from "react";
import { StripeButton } from "./StripePrimitives";
import { getActiveEdition } from "@/data/siteEditions";

export default function SessionsBanner() {
  const edition = getActiveEdition();

  return (
    <section className="w-full bg-white">
      <div className="stripe-guide-frame stripe-guide-rails px-4 py-[56px] sm:py-[76px]">
        <div className="relative w-full min-h-[340px] sm:h-[390px] rounded-[16px] overflow-hidden bg-[#060b1e] flex flex-col justify-center p-7 sm:p-12 lg:p-14 shadow-[0_20px_50px_-15px_rgba(6,27,49,0.25)]">
          <img
            src={edition.media.conferenceBanner}
            alt=""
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
            <h2 className="text-[28px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.1] tracking-[-0.025em] text-white">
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

        </div>
      </div>
    </section>
  );
}
