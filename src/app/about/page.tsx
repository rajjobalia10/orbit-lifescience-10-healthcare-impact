import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeLink } from "@/components/StripePrimitives";
import { ORBIT_BRAND, ORBIT_DIRECTORS } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function AboutPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="About Orbit Lifescience"
      subnavBadge="Orbit Group • 40+ Year Legacy"
      subnavLinks={[
        { label: "Mission & Vision", href: "#mission" },
        { label: "Group Entities", href: "#entities" },
        { label: "Board of Directors", href: "/leadership" },
        { label: "CSR Impact", href: "/csr" },
      ]}
    >
      {/* Exact Stripe /newsroom/information Mission & Offices Hero + Fast Facts 4x270px Strip */}
      <section id="mission" className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="h-[3px] w-20 bg-gradient-to-r from-[#f15822] via-[#ec4899] to-[#533afd]" />
              <div className="text-[13px] font-medium text-[#533afd]">
                About Orbit Lifescience Pvt. Ltd.
              </div>
              <h1 className="text-[34px] sm:text-[44px] font-normal leading-[1.1] tracking-[-0.022em] text-[#061b31]">
                Delivering health for all through four decades of pharmaceutical innovation.
              </h1>
              <p className="text-[15.5px] text-[#50617a] leading-[1.58]">
                Launched in early 2004 as a flagship business unit of the Orbit Group (building upon Orbit Impex, established in 2000), Orbit Lifescience Pvt. Ltd. is one of India&apos;s fastest-growing organizations in In-Licensing, Out-Licensing, Principal-to-Principal (P2P) manufacturing, and Finished Formulation exports.
              </p>
              <p className="text-[14.5px] text-[#50617a] leading-[1.55]">
                <strong className="text-[#061b31]">Corporate Headquarters:</strong>{" "}
                {ORBIT_BRAND.hqAddress}
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[10px] overflow-hidden border border-[#e5edf5] shadow-[0_24px_54px_rgba(6,27,49,0.14)] aspect-[16/10] bg-white">
                <img
                  src={edition.media.aboutOffice}
                  alt="Orbit Lifescience Corporate Office"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Fast Facts 4-Column Stat Strip */}
          <div className="mt-16 pt-10 border-t border-[#e5edf5] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { v: "35+ Yrs", l: "Orbit Group pharmaceutical & chemical experience" },
              { v: "300+", l: "Products across Generics, OTC, Biologicals & NDDS" },
              { v: "44", l: "Countries supplied globally" },
              { v: "40 / 100", l: "ORG IMS Top-100 Indian Pharma customers" },
            ].map((f) => (
              <div key={f.l}>
                <div className="text-[34px] font-light text-[#061b31] leading-none">
                  {f.v}
                </div>
                <div className="mt-2 text-[13.5px] text-[#50617a]">{f.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="bg-white border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-[10px] border border-[#e5edf5] bg-[#fcfdff] space-y-3">
            <div className="text-[12px] font-mono uppercase tracking-wider text-[#f15822]">
              Our Mission
            </div>
            <h2 className="text-[22px] font-normal text-[#061b31] leading-[1.35]">
              &ldquo;{ORBIT_BRAND.mission}&rdquo;
            </h2>
          </div>
          <div className="p-8 rounded-[10px] border border-[#e5edf5] bg-[#fcfdff] space-y-3">
            <div className="text-[12px] font-mono uppercase tracking-wider text-[#533afd]">
              Our Vision
            </div>
            <h2 className="text-[22px] font-normal text-[#061b31] leading-[1.35]">
              &ldquo;{ORBIT_BRAND.vision}&rdquo;
            </h2>
          </div>
        </div>
      </section>

      {/* Orbit Group Entities */}
      <section id="entities" className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px]">
          <h2 className="text-[28px] font-normal text-[#061b31] mb-8">
            The Orbit Group ecosystem
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ORBIT_BRAND.groupEntities.map((ent) => (
              <div
                key={ent.name}
                className="bg-white rounded-[8px] border border-[#e5edf5] p-7 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[18px] font-medium text-[#061b31]">
                    {ent.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded bg-[#f5f5ff] text-[#533afd] font-mono text-[11px]">
                    {ent.established}
                  </span>
                </div>
                <p className="text-[14px] text-[#50617a] leading-[1.55]">
                  {ent.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Preview Row (Authentic Director Photos) */}
      <section className="bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px]">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-[28px] font-normal text-[#061b31]">
                Board of Directors
              </h2>
              <p className="text-[15px] text-[#50617a] mt-1">
                Stewardship driving Orbit&apos;s domestic and global expansion.
              </p>
            </div>
            <StripeLink href="/leadership">View full biographies</StripeLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ORBIT_DIRECTORS.map((d) => (
              <div
                key={d.name}
                className="rounded-[10px] border border-[#e5edf5] overflow-hidden bg-white"
              >
                <div className="aspect-[7/5] w-full bg-[#f4f6fa] overflow-hidden border-b border-[#eef2f7]">
                  <img
                    src={d.photo}
                    alt={d.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-[18px] font-medium text-[#061b31]">
                    {d.name}
                  </h3>
                  <div className="text-[13.5px] text-[#533afd] font-medium mt-0.5">
                    {d.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
