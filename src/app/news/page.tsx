import React from "react";
import { SubpageShell, SubpageBottomCta } from "@/components/SubpageShell";
import { StripeLink } from "@/components/StripePrimitives";
import { getActiveEdition } from "@/data/siteEditions";

export default function NewsPage() {
  const edition = getActiveEdition();

  return (
    <SubpageShell
      subnavTitle="Newsroom & Announcements"
      subnavBadge="Orbit Lifescience"
      subnavLinks={[
        { label: "Latest Releases", href: "#releases" },
        { label: "Health Hub", href: "/health-hub" },
        { label: "About Orbit", href: "/about" },
      ]}
    >
      <section className="bg-[#f8fafd] border-b border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="px-2.5 py-1 rounded bg-[#e8e9ff] text-[#533afd] text-[12px] font-medium">
              Featured Press Release
            </span>
            <h1 className="text-[32px] sm:text-[42px] font-normal leading-[1.12] text-[#061b31]">
              Orbit continues to expand its product portfolio with the addition of 20+ new products.
            </h1>
            <p className="text-[15.5px] text-[#50617a] leading-[1.55]">
              Continuing its trajectory of ongoing therapeutic innovation, Orbit Lifescience expands its formulated and in-licensed portfolio across high-growth acute, chronic, dermatology, and nutraceutical segments.
            </p>
            <StripeLink href="/in-licensing">Explore new launches</StripeLink>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[10px] overflow-hidden border border-[#e5edf5] shadow-md aspect-[16/10] bg-white">
              <img
                src={edition.media.happeningsDeck[0]}
                alt="Orbit Portfolio Expansion"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="releases" className="bg-white">
        <div className="stripe-guide-frame stripe-guide-rails px-4 py-[72px] divide-y divide-[#eef2f7]">
          {edition.happeningsSlides.map((n) => (
            <div
              key={n.title}
              className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1 max-w-[760px]">
                <span className="text-[11.5px] font-mono uppercase tracking-wider text-[#533afd]">
                  {n.badge}
                </span>
                <h2 className="text-[19px] font-medium text-[#061b31]">
                  {n.title}
                </h2>
                <p className="text-[14px] text-[#50617a]">{n.desc}</p>
              </div>
              <StripeLink href={n.href}>{n.cta}</StripeLink>
            </div>
          ))}
        </div>
      </section>

      <SubpageBottomCta />
    </SubpageShell>
  );
}
