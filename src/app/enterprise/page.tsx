import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeButton, StripeLink } from "@/components/StripePrimitives";
import { ORBIT_PARTNER_LOGOS } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function EnterprisePage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="Enterprise P2P & CDMO"
      subnavBadge="40 ORG IMS Top-100 Clients"
      subnavLinks={[
        { label: "Overview", href: "#overview" },
        { label: "Capability Pillars", href: "#pillars" },
        { label: "Customers", href: "/customers" },
        { label: "Licensing Models", href: "/pricing" },
      ]}
    >
      {/* Exact Stripe /enterprise Dark Hub Hero + Top News Ticker + Stacked Card Fan */}
      <section id="overview" className="bg-[#0a1128] text-white overflow-hidden">
        <div className="border-b border-white/10 bg-[#0d1738]/70">
          <div className="max-w-[1264px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#c0cee6]">
            <span>★ 40 of ORG IMS Top-100 Indian Pharma Clients</span>
            <span>★ 350+ Unique Client Brands Manufactured</span>
            <span>★ 44 Export Countries Supplied</span>
            <span>★ WHO-GMP Validated Operations</span>
          </div>
        </div>

        <div className="stripe-guide-frame stripe-guide-rails-dark px-4 py-[76px] sm:py-[104px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-[36px] sm:text-[48px] font-light leading-[1.06] tracking-[-0.025em]">
              Agile pharmaceutical infrastructure for{" "}
              <span className="bg-gradient-to-r from-[#f15822] via-[#fb923c] to-[#facc15] bg-clip-text text-transparent font-normal">
                enterprise
              </span>{" "}
              marketers.
            </h1>
            <p className="text-[16.5px] text-[#a3b5d6] leading-[1.55] max-w-[520px]">
              Through its core Principal-to-Principal (P2P) business model, Orbit Lifescience caters to the day-to-day manufacturing and innovation needs of over 60 major national and multinational pharmaceutical companies.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <StripeButton href="/contact" variant="white">
                Contact Enterprise BD
              </StripeButton>
              <StripeButton href="/pricing" variant="darkOutline" arrow={false}>
                Commercial Structures
              </StripeButton>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { tag: "Pillar 01", title: "P2P Brand Manufacturing", stat: "350+ Brands", desc: "Turnkey formulation, stability, packaging & release under your trademark." },
              { tag: "Pillar 02", title: "Exclusive In-Licensing", stat: "37 NDDS Assets", desc: "First-to-market oral films, Smart-Cap probiotics & iontophoretic patches." },
              { tag: "Pillar 03", title: "Backward-Integrated APIs", stat: "41 API Classes", desc: "Cost & supply security powered by Orbit Impex bulk actives." },
              { tag: "Pillar 04", title: "Global Export CDMO", stat: "44 Countries", desc: "Complete CTD/ACTD regulatory dossiers for emerging & regulated tenders." },
            ].map((c) => (
              <div
                key={c.title}
                className="p-5 rounded-[8px] bg-[#121c44] border border-white/10 space-y-2.5 shadow-lg"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[#92adff]">
                  <span>{c.tag}</span>
                  <span className="text-[#f6a36c]">{c.stat}</span>
                </div>
                <h3 className="text-[17px] font-medium text-white">{c.title}</h3>
                <p className="text-[13px] text-[#a3b5d6] leading-[1.45]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Partner Logo Grid */}
      <section className="bg-white border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-10">
          <div className="text-center text-[12.5px] font-mono uppercase tracking-wider text-[#64748d] mb-6">
            Trusted across India&apos;s leading pharmaceutical ecosystems
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 items-center">
            {ORBIT_PARTNER_LOGOS.slice(0, 8).map((p) => (
              <div key={p.name} className="flex items-center justify-center p-2">
                <img
                  src={p.src}
                  alt={p.name}
                  className="max-h-[34px] w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2:1 Asymmetric Capability Pillars (Exact Stripe /enterprise 712px + 344px ratio) */}
      <section id="pillars" className="bg-[#f8fafd]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px] space-y-12">
          {[
            {
              eyebrow: "Principal-to-Principal (P2P) Scale",
              title: "Launch high-margin therapeutic brands without plant capex",
              copy: "Orbit manages raw material qualification, formulation R&D, WHO-GMP tableting/encapsulation, blister artwork, and compendial release—giving your marketing divisions speed-to-market across West, South, and North India.",
              metric: "40 / 100",
              metricCaption: "ORG IMS Top-100 Indian Pharma companies partnered with Orbit",
              img: edition.media.enterpriseCases[0],
              href: "/formulation",
            },
            {
              eyebrow: "Differentiated Lifecycle Management",
              title: "Defend prescription share with Novel Drug Delivery Systems",
              copy: "Upgrade mature molecules into clinician-preferred formats—including chamber-isolated Smart-Cap liquids, flash-dissolve edible films, liposomal hematinics, and Proyurveda™ synbiotics.",
              metric: "37",
              metricCaption: "Novel formulations & medical devices registered by Orbit",
              img: edition.media.enterpriseCases[1],
              href: "/in-licensing",
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-8 bg-white rounded-[10px] border border-[#e5edf5] overflow-hidden grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="text-[12px] font-mono uppercase tracking-wider text-[#533afd]">
                      {pillar.eyebrow}
                    </div>
                    <h3 className="text-[23px] font-normal text-[#061b31] leading-[1.2]">
                      {pillar.title}
                    </h3>
                    <p className="text-[14.5px] text-[#50617a] leading-[1.55]">
                      {pillar.copy}
                    </p>
                  </div>
                  <StripeLink href={pillar.href}>Explore capabilities</StripeLink>
                </div>
                <div className="md:col-span-5 min-h-[240px] bg-[#eef2f7]">
                  <img
                    src={pillar.img}
                    alt={pillar.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="lg:col-span-4 bg-white rounded-[10px] border border-[#e5edf5] p-7 sm:p-9 flex flex-col justify-center">
                <div className="text-[44px] font-light text-[#533afd] leading-none tracking-tight">
                  {pillar.metric}
                </div>
                <p className="mt-3 text-[14.5px] text-[#50617a] leading-[1.45]">
                  {pillar.metricCaption}
                </p>
                <div className="mt-6 pt-5 border-t border-[#eef2f7]">
                  <StripeLink href="/customers">Read partner outcomes</StripeLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
