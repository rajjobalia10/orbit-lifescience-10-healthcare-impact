import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeButton, StripeLink } from "@/components/StripePrimitives";
import { ORBIT_FORMULATION_SEGMENTS } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function FormulationPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="Finished Dosage Formulations"
      subnavBadge="300+ Commercial SKUs"
      subnavLinks={[
        { label: "Overview", href: "#overview" },
        { label: "12 Therapy Lines", href: "#segments" },
        { label: "P2P Manufacturing", href: "/enterprise" },
        { label: "In-Licensing", href: "/in-licensing" },
      ]}
    >
      <section id="overview" className="border-b border-[#eef2f7] bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] sm:py-[96px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fff1eb] text-[#d94814] text-[12.5px] font-medium">
                <span>Formulating Hope</span>
                <span>•</span>
                <span>12 Therapeutic Verticals</span>
              </div>
              <h1 className="text-[34px] sm:text-[46px] font-light leading-[1.08] tracking-[-0.024em] text-[#061b31]">
                <strong className="font-normal">
                  300+ finished formulations engineered for clinical efficacy.
                </strong>{" "}
                <span className="text-[#64748d]">
                  Spanning Generics, OTC, Biologicals, and Novel Fixed-Dose Combinations.
                </span>
              </h1>
              <p className="text-[16.5px] text-[#50617a] leading-[1.55] max-w-[600px]">
                Orbit Lifescience manufactures over 350 unique commercial brands for 60+ major national and multinational pharmaceutical companies—including 40 of the ORG IMS Top-100 Indian Pharma leaders.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <StripeButton href="/contact" variant="primary">
                  Request Formulation Dossier
                </StripeButton>
                <StripeButton href="#segments" variant="secondary" arrow={false}>
                  Explore 12 Verticals
                </StripeButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[10px] border border-[#e5edf5] bg-white shadow-[0_24px_54px_rgba(6,27,49,0.14)] overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#f8fafd]">
                  <img
                    src={edition.media.heroVisual}
                    alt="Orbit Finished Formulations"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-5 grid grid-cols-3 gap-3 text-center border-t border-[#eef2f7]">
                  <div>
                    <div className="text-[20px] font-semibold text-[#061b31]">300+</div>
                    <div className="text-[11px] text-[#64748d]">Portfolio SKUs</div>
                  </div>
                  <div>
                    <div className="text-[20px] font-semibold text-[#061b31]">350+</div>
                    <div className="text-[11px] text-[#64748d]">Client Brands</div>
                  </div>
                  <div>
                    <div className="text-[20px] font-semibold text-[#061b31]">44</div>
                    <div className="text-[11px] text-[#64748d]">Export Nations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12 Therapeutic Cards Grid */}
      <section id="segments" className="bg-[#f8fafd]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px]">
          <div className="max-w-[700px] mb-12">
            <div className="text-[12.5px] font-mono uppercase tracking-wider text-[#533afd] mb-2">
              12 Therapeutic Segments
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-normal text-[#061b31] tracking-[-0.018em]">
              Market-ready dosage forms for domestic P2P &amp; international exports
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ORBIT_FORMULATION_SEGMENTS.map((seg, idx) => (
              <div
                key={seg.code}
                className="bg-white rounded-[8px] border border-[#e5edf5] p-6 flex flex-col justify-between hover:shadow-[0_14px_30px_-12px_rgba(6,27,49,0.12)] transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#f5f5ff] text-[#533afd]">
                      {seg.code}
                    </span>
                    <span className="text-[12px] font-medium text-[#15803d]">
                      {seg.skuCount}
                    </span>
                  </div>
                  <div className="h-[130px] w-full rounded-[6px] overflow-hidden bg-[#f8fafd] mb-4 border border-[#eef2f7]">
                    <img
                      src={edition.media.portfolioCarousel[idx % 7]}
                      alt={seg.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <h3 className="text-[18px] font-medium text-[#061b31]">
                    {seg.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#50617a] leading-[1.5]">
                    {seg.dosageForms}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#eef2f7]">
                  <StripeLink href="/contact">Request SKU list</StripeLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SubpageBottomCta heading="Launch your next flagship pharmaceutical brand with Orbit P2P" />
    </SubpageShell>
  );
}
