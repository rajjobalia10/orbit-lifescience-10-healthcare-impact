import { Check } from "lucide-react";
import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeButton } from "@/components/StripePrimitives";
import { ORBIT_API_PORTFOLIO } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function ApiPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="GMP Active Ingredients (APIs)"
      subnavBadge="41 Therapeutic Classes"
      subnavLinks={[
        { label: "Overview", href: "#overview" },
        { label: "41 API Classes", href: "#catalog" },
        { label: "Pharmacopoeia QA", href: "#qa" },
        { label: "Formulations", href: "/formulation" },
      ]}
    >
      {/* Stripe Product Hero (2-col split: 540px left copy + right floating UI/photo card) */}
      <section id="overview" className="border-b border-[#eef2f7] bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] sm:py-[96px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="eyebrow text-[#533afd]">APIs</div>
              <h1 className="text-[38px] sm:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#061b31]">
GMP APIs you can count on.
</h1>
<p className="mt-5 max-w-[620px] text-[17px] sm:text-[19px] leading-[1.5] text-[#50617a]">
Comprehensive bulk active portfolio across 41 acute and chronic therapy classes.
</p>
              <p className="text-[16.5px] text-[#50617a] leading-[1.55] max-w-[600px]">
                Established in 2000, Orbit Impex and Orbit Lifescience supply high-purity Active Pharmaceutical Ingredients and advanced intermediates to 152+ formulation companies across 44 regulated and emerging countries.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <StripeButton href="/contact" variant="primary">
                  Request DMF &amp; Sample Quote
                </StripeButton>
                <StripeButton href="#catalog" variant="secondary" arrow={false}>
                  Browse Molecule Table
                </StripeButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[10px] border border-[#e5edf5] bg-white shadow-[0_24px_54px_rgba(6,27,49,0.14)] overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#f8fafd]">
                  <img
                    src={edition.media.bentoPrimary}
                    alt="Orbit GMP API Synthesis"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="tabular-nums text-[#533afd] font-semibold">
                      PHARMACOPOEIA GRADES
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#dcfce7] text-[#15803d] font-medium">
                      USP / EP / BP / IP / JP
                    </span>
                  </div>
                  <p className="text-[13px] text-[#50617a] leading-[1.45]">
                    Every batch is released with full COA, impurity profile, polymorph XRPD confirmation, and ICH stability documentation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Value Props Strip (Exact Stripe /payments 4x270px grid) */}
          <div className="mt-16 pt-12 border-t border-[#eef2f7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "41 Therapeutic Classes", desc: "From sterile hospital carbapenems and antivirals to SERMs, gliptins, and neuro-actives." },
              { title: "WHO-GMP Approved Units", desc: "Manufactured across audited reaction and cleanroom crystallization facilities." },
              { title: "Polymorph & Chiral Control", desc: "Strict particle-size distribution (PSD) and crystal-form consistency (e.g., Clopidogrel Form I & II)." },
              { title: "Global Export Dossiers", desc: "Complete open/closed-part DMF, TSE/BSE-free, and residual-solvent declarations." },
            ].map((v) => (
              <div key={v.title} className="space-y-2">
                <div className="w-2 h-5 rounded-full bg-[#533afd]" />
                <h3 className="text-[16px] font-medium text-[#061b31]">{v.title}</h3>
                <p className="text-[14px] text-[#50617a] leading-[1.5]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Molecule Directory Table */}
      <section id="catalog" className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px]">
          <div className="max-w-[680px] mb-10">
            <div className="text-[12.5px] eyebrow text-[#533afd] mb-2">
              API catalogue
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-normal text-[#061b31] tracking-[-0.018em]">
              Active Pharmaceutical Ingredients by therapeutic segment
            </h2>
          </div>

          <div className="bg-white rounded-[10px] border border-[#e5edf5] shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[14px]">
                <thead>
                  <tr className="bg-[#f8fafd] border-b border-[#e5edf5] text-[#061b31]">
                    <th className="py-3.5 px-5 font-medium">Therapeutic Class</th>
                    <th className="py-3.5 px-5 font-medium">Representative GMP Molecules</th>
                    <th className="py-3.5 px-5 font-medium">Quality Standard</th>
                    <th className="py-3.5 px-5 font-medium">Compendia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eef2f7]">
                  {ORBIT_API_PORTFOLIO.map((item) => (
                    <tr key={item.category} className="hover:bg-[#fcfdff]">
                      <td className="py-4 px-5 font-medium text-[#061b31] whitespace-nowrap">
                        {item.category}
                      </td>
                      <td className="py-4 px-5 text-[#50617a] leading-[1.5]">
                        {item.molecules}
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <span className="px-2.5 py-1 rounded bg-[#dcfce7] text-[#15803d] text-[12px] font-medium">
                          {item.grade}
                        </span>
                      </td>
                      <td className="py-4 px-5 tabular-nums text-[12.5px] text-[#533afd] whitespace-nowrap">
                        {item.pharmacopoeia}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Analytical & Regulatory QA Block */}
      <section id="qa" className="bg-[#0a1128] text-white">
        <div className="stripe-guide-frame stripe-guide-rails-dark px-4 py-[76px] sm:py-[92px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="text-[12px] eyebrow text-[#92adff]">
              Documentation
            </div>
            <h2 className="text-[28px] sm:text-[34px] font-light leading-[1.15]">
              Every drum is fully traceable.
            </h2>
            <ul className="space-y-2.5 text-[14.5px] text-[#c0cee6]">
              <li className="flex gap-2"><Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0 mt-[2px]" /><span>High-Performance Liquid Chromatography (HPLC) &amp; GC residual solvent reports</span></li>
              <li className="flex gap-2"><Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0 mt-[2px]" /><span>ICH Q3A/Q3C/Q3D elemental &amp; genotoxic impurity compliance</span></li>
              <li className="flex gap-2"><Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0 mt-[2px]" /><span>Micronized &amp; compacted grades tailored to client tableting specs</span></li>
              <li className="flex gap-2"><Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0 mt-[2px]" /><span>Dedicated sea &amp; air cold-chain export dispatch from Mumbai</span></li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[10px] overflow-hidden border border-white/15 aspect-[16/10]">
              <img
                src={edition.media.operationsFacility}
                alt="Analytical QA Lab"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <SubpageBottomCta heading="Need working standards, COAs, or commercial API pricing?" />
    </SubpageShell>
  );
}
