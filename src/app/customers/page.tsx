import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeButton } from "@/components/StripePrimitives";
import { ORBIT_PARTNER_LOGOS } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function CustomersPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="Customers & Partner Alliances"
      subnavBadge="152 Companies Serviced"
      subnavLinks={[
        { label: "Overview", href: "#overview" },
        { label: "Partner Ecosystem", href: "#logos" },
        { label: "Alliance Case Studies", href: "#stories" },
      ]}
    >
      {/* Stripe /customers Asymmetric Hero + Photo Story Cards */}
      <section id="overview" className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h1 className="text-[34px] sm:text-[44px] font-normal leading-[1.1] tracking-[-0.022em] text-[#061b31]">
              Trusted by 100+ pharmaceutical leaders across India and the world.
            </h1>
            <p className="text-[16px] text-[#50617a] leading-[1.55]">
              Forty of the ORG IMS Top-100 Indian Pharmaceutical Companies—alongside global health innovators in 44 countries—partner with Orbit Lifescience for P2P manufacturing, GMP APIs, and novel product licensing.
            </p>
            <div className="flex flex-wrap gap-3">
              <StripeButton href="/contact" variant="primary">
                Become an Orbit Partner
              </StripeButton>
              <StripeButton href="#stories" variant="secondary" arrow={false}>
                View Case Studies
              </StripeButton>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { tag: "Top-100 Pharma", title: "350+ unique brands manufactured via P2P", img: edition.media.enterpriseCases[0] },
              { tag: "Dermo-Cosmetics", title: "Brillare Science scales clinical skin & scalp care", img: edition.media.enterpriseCases[2] },
              { tag: "Global Exports", title: "44 countries supplied with APIs & CTD packs", img: edition.media.enterpriseCases[1] },
            ].map((card) => (
              <div
                key={card.tag}
                className="relative h-[320px] rounded-[10px] overflow-hidden shadow-md group"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-2.5 py-1 rounded bg-white/95 text-[#061b31] text-[11px] font-semibold">
                    {card.tag}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white text-[14.5px] font-medium leading-snug">
                  {card.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Column Measurable Outcomes Strip */}
      <section className="bg-white border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { v: "40", l: "ORG IMS Top-100 Indian Pharma customers" },
            { v: "152", l: "Total pharmaceutical & healthcare companies serviced" },
            { v: "350+", l: "Unique client brands manufactured under P2P" },
            { v: "44", l: "Countries supplied across 5 continents" },
          ].map((s) => (
            <div key={s.l} className="border-l-2 border-[#533afd] pl-5">
              <div className="text-[36px] font-light text-[#061b31] leading-none">
                {s.v}
              </div>
              <div className="mt-2 text-[13.5px] text-[#50617a]">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Full 20-Logo Partner Wall */}
      <section id="logos" className="bg-white border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px]">
          <h2 className="text-[24px] font-normal text-[#061b31] mb-8">
            Our pharmaceutical partner ecosystem
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
            {ORBIT_PARTNER_LOGOS.map((p) => (
              <div
                key={p.src}
                className="h-[92px] rounded-[8px] border border-[#eef2f7] bg-[#fcfdff] p-4 flex items-center justify-center"
              >
                <img
                  src={p.src}
                  alt={p.name}
                  className="max-h-[46px] max-w-[140px] w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alliance Case Studies */}
      <section id="stories" className="bg-[#f8fafd]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              category: "Chronic Cardio-Metabolic P2P",
              title: "Accelerating bilayer FDC launches for Top-20 Indian marketers",
              challenge: "Leading domestic pharma houses needed stable Zone IVb bilayer combinations without tying up internal OSD lines.",
              outcome: "Orbit delivered turnkey formulation, blister design, and recurring commercial batches across West, South, and North hubs.",
            },
            {
              category: "European In-Licensing to India",
              title: "Commercializing Smart-Cap probiotics & liposomal iron nationwide",
              challenge: "Moisture-sensitive probiotic spores and conventional iron salts suffered from poor tropical stability and GI side-effects.",
              outcome: "Orbit registered and scaled Smart-Cap Bacillus Clausii and Fortiferrum liposomal iron for high physician adoption.",
            },
          ].map((cs) => (
            <div
              key={cs.title}
              className="bg-white rounded-[10px] border border-[#e5edf5] p-8 space-y-4"
            >
              <span className="text-[11.5px] font-mono uppercase tracking-wider text-[#533afd]">
                {cs.category}
              </span>
              <h3 className="text-[21px] font-normal text-[#061b31] leading-snug">
                {cs.title}
              </h3>
              <p className="text-[14px] text-[#50617a] leading-[1.55]">
                <strong className="text-[#061b31]">Challenge:</strong> {cs.challenge}
              </p>
              <p className="text-[14px] text-[#50617a] leading-[1.55]">
                <strong className="text-[#061b31]">Orbit Solution:</strong> {cs.outcome}
              </p>
            </div>
          ))}
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
