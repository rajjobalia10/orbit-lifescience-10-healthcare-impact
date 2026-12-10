import { Check } from "lucide-react";
import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { ORBIT_BRAND, ORBIT_CSR_INITIATIVES } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

export default function CsrPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="Corporate Social Responsibility"
      subnavBadge="Ray of Hope"
      subnavLinks={[
        { label: "Philosophy", href: "#philosophy" },
        { label: "Dharampur Projects", href: "#projects" },
        { label: "Woman Care", href: "#womancare" },
      ]}
    >
      <section id="philosophy" className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[96px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-[12.5px] eyebrow text-[#f15822]">
              Social impact
            </div>
            <h1 className="text-[38px] sm:text-[52px] font-normal leading-[1.1] tracking-[-0.03em] text-[#061b31]">
              We believe there is a Ray of Hope for everyone.
            </h1>
            <p className="text-[16px] text-[#50617a] leading-[1.58]">
              &ldquo;{ORBIT_BRAND.csrMission}&rdquo; Orbit is a research-based
              pharmaceutical company whose mission is to improve the quality of
              human life by enabling people to do more, feel better, and live
              longer.
            </p>
            <p className="text-[14.5px] text-[#50617a] leading-[1.55]">
              {ORBIT_CSR_INITIATIVES.trusteeNote}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="rounded-[10px] overflow-hidden border border-[#e5edf5] shadow-md aspect-[16/10] bg-white">
              <img
                src={edition.media.csrImpact[0]}
                alt="Shrimad Rajchandra Hospital & Healthcare Impact"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="bg-white border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px]">
          <h2 className="text-[28px] font-normal text-[#061b31] mb-8">
            Association with {ORBIT_CSR_INITIATIVES.partnerName}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ORBIT_CSR_INITIATIVES.flagshipProjects.map((proj) => (
              <div
                key={proj.title}
                className="rounded-[10px] border border-[#e5edf5] p-7 bg-[#fcfdff] space-y-3"
              >
                <span className="px-2.5 py-0.5 rounded bg-[#e8e9ff] text-[#533afd] text-[11.5px] font-medium">
                  {proj.location}
                </span>
                <h3 className="text-[19px] font-medium text-[#061b31]">
                  {proj.title}
                </h3>
                <p className="text-[14px] text-[#50617a] leading-[1.55]">
                  {proj.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="womancare" className="bg-[#f8fafd]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-[10px] overflow-hidden border border-[#e5edf5] shadow-sm aspect-[16/10] bg-white">
              <img
                src={edition.media.csrImpact[1]}
                alt="Shrimad Rajchandra Gurukul & Woman Care"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-[28px] font-normal text-[#061b31]">
              Five women&apos;s care and education programmes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "Safe Motherhood Experience",
                "Specialised Health Education for Adolescent Girls",
                "Mahila Gruha Udyog Livelihood Empowerment",
                "Supporting Widows with Essential Supplies",
                "Promotion of Higher Education for Girls",
              ].map((w) => (
                <div
                  key={w}
                  className="p-4 rounded-[10px] bg-white border border-[#e5edf5] text-[14px] font-medium text-[#061b31] flex gap-2"
                >
                  <Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0 mt-[2px]" />
                  <span>{w}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
