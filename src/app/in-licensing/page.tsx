import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeButton, StripeLink } from "@/components/StripePrimitives";
import { ORBIT_INLICENSING_CATALOG } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function InLicensingPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="In-Licensing & Novel Delivery (NDDS)"
      subnavBadge="37 Registered Innovations"
      subnavLinks={[
        { label: "Overview", href: "#overview" },
        { label: "Specialty Franchises", href: "#franchises" },
        { label: "Commercial Models", href: "/pricing" },
        { label: "Contact BD", href: "/contact" },
      ]}
    >
      <section id="overview" className="border-b border-[#eef2f7] bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] sm:py-[96px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f5f5ff] text-[#533afd] text-[12.5px] font-medium">
                <span>Orbit&apos;s Unique Product Collection</span>
                <span>•</span>
                <span>10 Specialty Verticals</span>
              </div>
              <h1 className="text-[34px] sm:text-[46px] font-light leading-[1.08] tracking-[-0.024em] text-[#061b31]">
                <strong className="font-normal">
                  Differentiated in-licensed therapies &amp; novel drug delivery systems.
                </strong>{" "}
                <span className="text-[#64748d]">
                  Adding health and smiles across Gynecology, Dermatology, Nutraceuticals, Devices, and Proyurveda™.
                </span>
              </h1>
              <p className="text-[16.5px] text-[#50617a] leading-[1.55] max-w-[600px]">
                Orbit scouts, registers, and scales patented international formulations—including Smart-Cap probiotics, liposomal minerals, oral thin films, iontophoretic patches, and CE medical devices—for commercialization across India and 44 export nations.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <StripeButton href="/contact" variant="primary">
                  Inquire for Territory Rights
                </StripeButton>
                <StripeButton href="/pricing" variant="secondary" arrow={false}>
                  Licensing Models
                </StripeButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[10px] border border-[#e5edf5] bg-white shadow-[0_24px_54px_rgba(6,27,49,0.14)] overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#f8fafd]">
                  <img
                    src={edition.media.bentoConnect}
                    alt="Orbit In-Licensing Innovations"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="text-[12px] font-mono text-[#533afd] font-semibold">
                    37 NOVEL PRODUCTS REGISTERED
                  </div>
                  <p className="text-[13.5px] text-[#50617a] leading-[1.45]">
                    Available via exclusive brand licensing, co-marketing, or turnkey P2P private-label supply.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6 Comprehensive In-Licensing Verticals */}
      <section id="franchises" className="bg-[#f8fafd]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px]">
          <div className="max-w-[720px] mb-12">
            <h2 className="text-[28px] sm:text-[34px] font-normal text-[#061b31] tracking-[-0.018em]">
              Explore Orbit&apos;s ready-to-commercialize specialty product collection
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ORBIT_INLICENSING_CATALOG.map((cat, idx) => (
              <div
                key={cat.segment}
                className="bg-white rounded-[10px] border border-[#e5edf5] overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="h-[190px] w-full overflow-hidden bg-[#eef2f7] relative">
                    <img
                      src={edition.media.portfolioCarousel[idx % 7]}
                      alt={cat.segment}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                    <div className="absolute left-6 bottom-4 text-white">
                      <h3 className="text-[21px] font-medium">{cat.segment}</h3>
                      <p className="text-[13px] text-white/85">{cat.tagline}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="text-[11.5px] font-mono uppercase tracking-wider text-[#64748d] mb-3">
                      Flagship Registered Products ({cat.products.length})
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cat.products.map((prod) => (
                        <span
                          key={prod}
                          className="px-3 py-1.5 rounded-[5px] bg-[#f8fafd] border border-[#e5edf5] text-[13px] text-[#061b31] font-medium"
                        >
                          {prod}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#fcfdff] border-t border-[#eef2f7] flex items-center justify-between">
                  <span className="text-[12.5px] text-[#64748d]">
                    Dossier &amp; samples ready
                  </span>
                  <StripeLink href="/contact">Request licensing term-sheet</StripeLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SubpageBottomCta heading="Partner on exclusive in-licensed brands for your medical field force" />
    </SubpageShell>
  );
}
