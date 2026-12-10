import { Check } from "lucide-react";
import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { ORBIT_DIRECTORS } from "@/data/orbitMasterData";

export default function LeadershipPage() {
  return (
    <SubpageShell
      subnavTitle="Leadership & Board of Directors"
      subnavBadge="Orbit Group Promoters"
      subnavLinks={[
        { label: "Board of Directors", href: "#directors" },
        { label: "About Orbit", href: "/about" },
        { label: "CSR Trusteeship", href: "/csr" },
        { label: "Careers", href: "/careers" },
      ]}
    >
      <section className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] sm:py-[92px]">
          <div className="max-w-[760px] space-y-4">
            <div className="h-[3px] w-20 bg-gradient-to-r from-[#f15822] to-[#533afd]" />
            <h1 className="text-[38px] sm:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#061b31]">
              Leadership
            </h1>
            <p className="text-[16.5px] text-[#50617a] leading-[1.55]">
              Orbit Lifescience prides itself not only on innovative products,
              but on the vision, integrity, and decades of executive experience
              guiding our relationships across 152+ global pharmaceutical partners.
            </p>
          </div>
        </div>
      </section>

      <section id="directors" className="bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] space-y-10">
          {ORBIT_DIRECTORS.map((dir) => (
            <div
              key={dir.name}
              className="rounded-[12px] border border-[#e5edf5] bg-white shadow-[0_8px_28px_rgba(6,27,49,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-4 bg-[#f4f6fa] border-b lg:border-b-0 lg:border-r border-[#eef2f7] flex items-center justify-center p-6">
                <img
                  src={dir.photo}
                  alt={dir.name}
                  className="w-full max-w-[340px] aspect-[7/5] object-cover object-top rounded-[8px] shadow-sm"
                />
              </div>

              <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-center space-y-4">
                <div>
                  <h2 className="text-[26px] font-normal text-[#061b31]">
                    {dir.name}
                  </h2>
                  <div className="text-[15px] font-medium text-[#533afd] mt-0.5">
                    {dir.title} · {dir.roleFocus}
                  </div>
                </div>

                <p className="text-[15px] text-[#50617a] leading-[1.6]">
                  {dir.bio}
                </p>

                <ul className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {dir.highlights.map((h) => (
                    <li
                      key={h}
                      className="p-3 rounded-[10px] bg-[#f8fafd] border border-[#eef2f7] text-[13px] text-[#061b31] leading-[1.4] flex gap-2"
                    >
                      <Check size={16} strokeWidth={2} className="text-[#533afd] shrink-0 mt-[2px]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
