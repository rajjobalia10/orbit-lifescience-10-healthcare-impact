import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { getActiveEdition } from "@/data/siteEditions";

const ARTICLES = [
  {
    category: "Women's Health & Gynecology",
    title: "Post-menopausal gynecological wellness: Clinical signs and proactive care",
    summary:
      "Menopause marks twelve consecutive months without menstruation, typically around age 50. Understanding hormonal shifts, mucosal balance, and when unexpected post-menopausal symptoms warrant timely gynecological evaluation empowers healthier aging.",
  },
  {
    category: "Cardiovascular & CNS Health",
    title: "How mood and depression influence recovery in cardiovascular disease",
    summary:
      "Clinical literature demonstrates an intimate physiological link between post-cardiac mood disorders, heart-rate variability, and long-term adherence—underscoring integrated cardio-neurological care.",
  },
  {
    category: "Pharmaceutical Supply Chain",
    title: "A digital prescription for agile pharmaceutical manufacturing & distribution",
    summary:
      "Sustained double-digit therapeutic growth demands synchronized API sourcing, predictive WHO-GMP batch scheduling, and responsive P2P supply chain visibility.",
  },
];

export default function HealthHubPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="Orbit Health Hub"
      subnavBadge="Clinical & Industry Perspectives"
      subnavLinks={[
        { label: "Clinical Articles", href: "#articles" },
        { label: "Newsroom", href: "/news" },
        { label: "In-Licensing", href: "/in-licensing" },
      ]}
    >
      <section className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] max-w-[780px]">
          <div className="text-[12.5px] font-mono uppercase tracking-wider text-[#533afd] mb-2">
            Orbit Health Hub
          </div>
          <h1 className="text-[36px] sm:text-[46px] font-normal leading-[1.1] text-[#061b31]">
            Evidence-backed perspectives on clinical care and pharmaceutical innovation.
          </h1>
        </div>
      </section>

      <section id="articles" className="bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((art, i) => (
            <article
              key={art.title}
              className="rounded-[10px] border border-[#e5edf5] overflow-hidden flex flex-col justify-between bg-white shadow-sm"
            >
              <div>
                <div className="aspect-[16/10] w-full bg-[#eef2f7] overflow-hidden">
                  <img
                    src={edition.media.happeningsDeck[(i + 2) % 6]}
                    alt={art.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <span className="text-[11.5px] font-mono uppercase tracking-wider text-[#533afd]">
                    {art.category}
                  </span>
                  <h2 className="text-[19px] font-medium text-[#061b31] leading-snug">
                    {art.title}
                  </h2>
                  <p className="text-[14px] text-[#50617a] leading-[1.55]">
                    {art.summary}
                  </p>
                </div>
              </div>
              <div className="px-6 py-4 bg-[#fcfdff] border-t border-[#eef2f7] text-[12.5px] text-[#64748d]">
                Orbit Medical &amp; Scientific Editorial Desk
              </div>
            </article>
          ))}
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
