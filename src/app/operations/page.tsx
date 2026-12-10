import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeButton } from "@/components/StripePrimitives";
import { getActiveEdition } from "@/data/siteEditions";

const OPERATIONAL_PILLARS = [
  {
    title: "Scalable WHO-GMP Infrastructure",
    desc: "Inspected and approved manufacturing facilities capable of scaling seamlessly from pilot clinical batches to multi-million commercial unit runs across OSD, topicals, liquids, and bulk APIs.",
  },
  {
    title: "Standardized Quality Control SOPs",
    desc: "Harmonized compendial testing protocols across USP, BP, EP, and IP monographs—covering HPLC assay, related substances, dissolution kinetics, and microbial limits.",
  },
  {
    title: "Trained & Dedicated Safety Teams",
    desc: "Rigorous Environment, Health, and Safety (EHS) governance protecting operators, cleanroom HVAC cascades, and hazardous-chemistry containment.",
  },
  {
    title: "Extensive Automation & Precision Control",
    desc: "PLC-controlled granulation, high-speed rotary compression, automated Smart-Cap filling, and 100% camera-vision blister inspection.",
  },
  {
    title: "Continuous Process Innovation",
    desc: "Ongoing yield optimization, solvent recovery, and moisture-barrier packaging upgrades engineered for tropical ICH Zone IVb markets.",
  },
  {
    title: "Ongoing Audit & Inspection Review",
    desc: "Proactive internal QA audits, vendor re-qualifications, and complete batch-genealogy documentation ready for multinational client and regulatory inspections.",
  },
];

export default function OperationsPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="Operations & Quality Assurance"
      subnavBadge="WHO-GMP Certified Network"
      subnavLinks={[
        { label: "Operational Scale", href: "#scale" },
        { label: "6 Quality Pillars", href: "#pillars" },
        { label: "Global Presence", href: "#global" },
      ]}
    >
      <section id="scale" className="bg-white border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="text-[12.5px] font-mono uppercase tracking-wider text-[#533afd]">
              Orbiting Excellence in Operations
            </div>
            <h1 className="text-[34px] sm:text-[46px] font-light leading-[1.08] tracking-[-0.024em] text-[#061b31]">
              <strong className="font-normal">
                Next-Gen manufacturing and quality control operations.
              </strong>{" "}
              <span className="text-[#64748d]">
                Delivering complex GMP APIs and 300+ finished dosage formulations.
              </span>
            </h1>
            <p className="text-[16px] text-[#50617a] leading-[1.55] max-w-[600px]">
              Orbit&apos;s skilled technical experts and WHO-GMP approved facilities enable consistent, right-first-time pharmaceutical production for 152+ corporate partners across India and 44 export nations.
            </p>
            <div className="pt-1">
              <StripeButton href="/contact" variant="primary">
                Schedule a Technical / QA Audit
              </StripeButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[10px] overflow-hidden border border-[#e5edf5] shadow-[0_20px_50px_rgba(6,27,49,0.12)] aspect-[4/3] bg-[#f8fafd]">
              <img
                src={edition.media.operationsFacility}
                alt="Orbit WHO-GMP Operations"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="pillars" className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px]">
          <h2 className="text-[28px] sm:text-[34px] font-normal text-[#061b31] mb-10">
            Six pillars of Orbit&apos;s operational scale
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OPERATIONAL_PILLARS.map((p, i) => (
              <div
                key={p.title}
                className="bg-white rounded-[8px] border border-[#e5edf5] p-7 space-y-3"
              >
                <div className="w-8 h-8 rounded-[6px] bg-[#e8e9ff] text-[#533afd] font-mono text-[12px] font-bold flex items-center justify-center">
                  0{i + 1}
                </div>
                <h3 className="text-[18px] font-medium text-[#061b31]">
                  {p.title}
                </h3>
                <p className="text-[14px] text-[#50617a] leading-[1.55]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="global" className="bg-[#0a1128] text-white">
        <div className="stripe-guide-frame stripe-guide-rails-dark px-4 py-[76px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-[12px] font-mono uppercase tracking-wider text-[#92adff]">
              Global Export Footprint
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-light">
              Supplying 44 countries from our Mumbai operational nerve center.
            </h2>
            <p className="text-[15px] text-[#a3b5d6] leading-[1.55]">
              With established backward-integrated raw-material networks and multimodal air/sea logistics out of Nhava Sheva and Mumbai International Cargo Terminal, Orbit ensures reliable lead times across Asia, CIS, LATAM, MENA, Africa, and Europe.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="p-5 rounded-[8px] bg-[#121c44] border border-white/10">
              <div className="text-[32px] font-light text-white">44</div>
              <div className="text-[12.5px] text-[#a3b5d6] mt-1">Countries Supplied</div>
            </div>
            <div className="p-5 rounded-[8px] bg-[#121c44] border border-white/10">
              <div className="text-[32px] font-light text-white">WHO-GMP</div>
              <div className="text-[12.5px] text-[#a3b5d6] mt-1">Approved Units</div>
            </div>
          </div>
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
