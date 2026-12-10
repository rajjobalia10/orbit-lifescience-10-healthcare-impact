"use client";

import { Plus, Check } from "lucide-react";
import React, { useState } from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeButton } from "@/components/StripePrimitives";

const COMMERCIAL_MODELS = [
  {
    name: "Principal-to-Principal (P2P) Manufacturing",
    accent: "from-[#533afd] to-[#a855f7]",
    desc: "Turnkey commercial batch manufacturing across Orbit's 300+ validated formulations under your own brand trademark, complete with stability & COA.",
    metric: "350+ Brands",
    sub: "Flexible MOQs, 90-day tech transfer",
    href: "/contact",
  },
  {
    name: "Exclusive In-Licensing & Co-Marketing",
    accent: "from-[#f15822] to-[#f59e0b]",
    desc: "Territory-exclusive commercialization rights to Orbit's 37 registered novel assets (Smart-Cap, Liposomal, Oral Films, Iontophoretic Patches & Devices).",
    metric: "Milestone + Supply",
    sub: "Upfront dossier access + long-term GMP supply agreement",
    href: "/contact",
  },
  {
    name: "GMP Bulk API & Intermediate Supply",
    accent: "from-[#0284c7] to-[#14b8a6]",
    desc: "Direct drum-to-multi-ton supply across 41 therapeutic API classes from Orbit Impex with open/closed DMF and working standards.",
    metric: "41 API Classes",
    sub: "USP / EP / BP / IP pharmacopoeial grades",
    href: "/api",
  },
  {
    name: "International Out-Licensing & CTD Exports",
    accent: "from-[#db2777] to-[#9333ea]",
    desc: "Country-specific CTD / ACTD registration dossiers and finished pack exports across 44 countries in ASEAN, LATAM, CIS, MENA & Africa.",
    metric: "44 Countries",
    sub: "FOB / CIF cold-chain & ambient export logistics",
    href: "/contact",
  },
];

const FAQS = [
  {
    q: "How quickly can Orbit initiate a Principal-to-Principal (P2P) brand launch?",
    a: "For our 300+ existing validated formulations, artwork approval, packaging procurement, and commercial batch release typically complete within 60 to 90 days.",
  },
  {
    q: "Does Orbit provide complete CTD / ACTD dossiers for international registration?",
    a: "Yes. Our Mumbai Regulatory Affairs team supplies country-specific CTD/ACTD dossiers including ICH Zone IVb real-time and accelerated stability data for 44 export markets.",
  },
  {
    q: "Can we secure exclusive territory marketing rights for Orbit's in-licensed NDDS products?",
    a: "Yes. Orbit structures exclusive and semi-exclusive marketing alliances across India and international territories for our 37 registered novel drug delivery and medical device products.",
  },
  {
    q: "Are Orbit's API and formulation partner facilities WHO-GMP approved?",
    a: "Yes. Orbit Impex and Orbit Lifescience operate exclusively with inspected, WHO-GMP approved manufacturing units governed by standardized Quality Control SOPs.",
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <SubpageShell
      subnavTitle="Licensing & Commercial Models"
      subnavBadge="P2P • In-Licensing • APIs"
      subnavLinks={[
        { label: "Engagement Models", href: "#models" },
        { label: "Enterprise Custom", href: "#custom" },
        { label: "FAQ", href: "#faq" },
      ]}
    >
      {/* Exact Stripe /in/pricing Centered Two-Tone Hero */}
      <section className="bg-white border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[100px] text-center">
          <h1 className="max-w-[900px] mx-auto text-[38px] sm:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#061b31]">
Commercial models that fit how you work.
</h1>
<p className="mt-5 max-w-[620px] text-[17px] sm:text-[19px] leading-[1.5] text-[#50617a] mx-auto">
Partner via P2P brand manufacturing, exclusive in-licensing, or bulk GMP API supply.
</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <StripeButton href="/contact" variant="primary">
              Request terms
            </StripeButton>
            <StripeButton href="/in-licensing" variant="secondary" arrow={false}>
              Explore 300+ Products
            </StripeButton>
          </div>
        </div>
      </section>

      {/* 4 Stacked Horizontal Split Cards with 10px Left Gradient Accent Bar (Exact Stripe /pricing layout!) */}
      <section id="models" className="bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] space-y-5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[26px] sm:text-[30px] font-normal text-[#061b31]">
              Four ways to partner
            </h2>
          </div>

          {COMMERCIAL_MODELS.map((m) => (
            <div
              key={m.name}
              className="relative rounded-[12px] border border-[#e5edf5] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-8 p-7 sm:p-9 space-y-4">
                <h3 className="text-[21px] font-medium text-[#061b31]">{m.name}</h3>
                <p className="text-[15px] text-[#50617a] leading-[1.5] max-w-[640px]">
                  {m.desc}
                </p>
                <div className="pt-1">
                  <StripeButton href={m.href} variant="primary" size="sm">
                    Discuss terms
                  </StripeButton>
                </div>
              </div>

              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#eef2f7] bg-[#fcfdff] p-7 sm:p-9 flex flex-col justify-center">
                <div className="text-[28px] font-normal text-[#061b31] tracking-tight">
                  {m.metric}
                </div>
                <div className="text-[13.5px] text-[#50617a] mt-1.5 leading-[1.45]">
                  {m.sub}
                </div>
              </div>
            </div>
          ))}

          {/* Enterprise Multi-Brand Portfolio Banner */}
          <div
            id="custom"
            className="mt-8 rounded-[8px] border border-[#d6d9fc] bg-[#f5f5ff]/60 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-3">
              <div className="eyebrow text-[#533afd]">
                Enterprise
              </div>
              <h3 className="text-[22px] font-medium text-[#061b31]">
                Custom portfolio &amp; M&amp;A structuring with Orbit Financial Capital
              </h3>
              <p className="text-[14.5px] text-[#50617a] leading-[1.5]">
                Designing a multi-SKU division launch or cross-border joint venture? Our executive directors structure dedicated capacity blocks and volume-tiered transfer pricing.
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3 text-[13.5px] text-[#061b31]">
              <div className="flex items-center gap-2"><Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0" />Dedicated capacity blocks</div>
              <div className="flex items-center gap-2"><Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0" />Multi-SKU volume tiers</div>
              <div className="flex items-center gap-2"><Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0" />Territory exclusivity</div>
              <div className="flex items-center gap-2"><Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0" />Co-development R&amp;D</div>
            </div>
          </div>
        </div>
      </section>

      {/* 1:2 Split FAQ Accordion (Exact Stripe /in/pricing FAQ layout) */}
      <section id="faq" className="bg-[#f8fafd] border-t border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-[26px] sm:text-[30px] font-normal text-[#061b31] leading-[1.15]">
              Frequently asked questions
            </h2>
            <p className="text-[17px] text-[#50617a] mt-2">
              Learn more about partnering with Orbit.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#d4dee9] divide-y divide-[#d4dee9]">
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[16.5px] font-medium text-[#061b31]">
                      {item.q}
                    </span>
                    <span className={`icon-btn !w-[32px] !h-[32px] shrink-0 transition-transform duration-200 ${open ? "rotate-45" : ""}`} aria-hidden="true">
                      <Plus size={16} strokeWidth={1.75} />
                    </span>
                  </button>
                  {open && (
                    <p className="mt-3 text-[14.5px] text-[#50617a] leading-[1.55] pr-10">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
