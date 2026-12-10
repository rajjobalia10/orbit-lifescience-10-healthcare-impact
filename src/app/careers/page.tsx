import React from "react";
import { SubpageShell } from "@/components/SubpageShell";
import { StripeButton } from "@/components/StripePrimitives";
import { ORBIT_BRAND } from "@/data/orbitMasterData";

const OPEN_ROLES = [
  { role: "Manager — International Business Development & In-Licensing", dept: "Global Licensing", loc: "Opera House, Mumbai" },
  { role: "Senior Executive — Quality Assurance & WHO-GMP Audits", dept: "Operations & QA", loc: "Mumbai / Manufacturing Hubs" },
  { role: "Formulation Scientist — Novel Drug Delivery Systems (NDDS)", dept: "R&D & Tech Transfer", loc: "Mumbai" },
  { role: "Key Account Manager — Principal-to-Principal (P2P) Alliances", dept: "Enterprise Sales", loc: "Mumbai" },
];

export default function CareersPage() {
  return (
    <SubpageShell
      subnavTitle="Careers at Orbit Lifescience"
      subnavBadge="hr@orbitlifescience.com"
      subnavLinks={[
        { label: "Culture", href: "#culture" },
        { label: "Open Positions", href: "#roles" },
        { label: "Leadership", href: "/leadership" },
      ]}
    >
      <section id="culture" className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] max-w-[820px] space-y-5">
          <div className="text-[12.5px] font-mono uppercase tracking-wider text-[#533afd]">
            Build Your Career With Orbit
          </div>
          <h1 className="text-[36px] sm:text-[46px] font-normal leading-[1.1] text-[#061b31]">
            An organization built by people who believe in excellence.
          </h1>
          <p className="text-[16px] text-[#50617a] leading-[1.58]">
            When you work at Orbit Lifescience, you join an efficiency-driven team focused on delivering real health outcomes while giving every individual a stress-free, creative environment to realize their full potential. Passion, commitment, and continuous learning define who we hire.
          </p>
          <StripeButton href={`mailto:${ORBIT_BRAND.emailCareers}`} variant="primary">
            Apply via {ORBIT_BRAND.emailCareers}
          </StripeButton>
        </div>
      </section>

      <section id="roles" className="bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px]">
          <h2 className="text-[26px] font-normal text-[#061b31] mb-8">
            Featured opportunities
          </h2>
          <div className="border-t border-[#eef2f7] divide-y divide-[#eef2f7]">
            {OPEN_ROLES.map((r) => (
              <div
                key={r.role}
                className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="text-[17px] font-medium text-[#061b31]">
                    {r.role}
                  </div>
                  <div className="text-[13.5px] text-[#64748d] mt-0.5">
                    {r.dept} • {r.loc}
                  </div>
                </div>
                <StripeButton
                  href={`mailto:${ORBIT_BRAND.emailCareers}?subject=${encodeURIComponent(r.role)}`}
                  variant="secondary"
                  size="sm"
                >
                  Send CV
                </StripeButton>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
