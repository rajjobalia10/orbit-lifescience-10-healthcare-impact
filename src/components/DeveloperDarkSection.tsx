import React from "react";
import { FlaskConical, Pill, ShieldCheck, Globe, Package, Factory, Microscope } from "lucide-react";
import { StripeButton, StripeLink } from "./StripePrimitives";
import { getActiveEdition } from "@/data/siteEditions";

const VALUE_CHAIN = [
  { icon: FlaskConical, title: "API synthesis", desc: "41 therapeutic classes through Orbit Impex" },
  { icon: Pill, title: "Formulation and NDDS", desc: "Tablets, films, patches and liposomal forms" },
  { icon: ShieldCheck, title: "QA and batch release", desc: "HPLC, GC-MS and dissolution testing" },
  { icon: Globe, title: "Registration and export", desc: "CTD and ACTD dossiers for 44 countries" },
];

const PATHWAYS = [
  {
    icon: Package,
    title: "License a ready product",
    desc: "Launch oral films, patches, dermo-cosmetics or devices under your own brand, with the dossier already prepared.",
    link: { label: "In-licensing", href: "/in-licensing" },
  },
  {
    icon: Factory,
    title: "Contract manufacturing",
    desc: "Make your brands on our WHO-GMP lines across 12 acute and chronic therapy areas.",
    link: { label: "Therapy areas", href: "/formulation" },
  },
  {
    icon: Microscope,
    title: "APIs and tech transfer",
    desc: "Request working standards, impurity profiles or custom synthesis scale-up from Orbit Impex.",
    link: { label: "API catalogue", href: "/api" },
  },
];

export default function DeveloperDarkSection() {
  const edition = getActiveEdition();

  return (
    <section className="w-full bg-[#0a1128] text-white overflow-hidden">
      <div className="stripe-guide-frame stripe-guide-rails-dark px-4 pt-[104px] sm:pt-[128px] pb-[96px]">
        <div className="max-w-[760px]">
          <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.1] tracking-[-0.025em] font-normal text-white">
            {edition.rdDarkHeadingBold}
          </h2>
          <p className="mt-4 max-w-[600px] text-[17px] sm:text-[18px] leading-[1.5] text-[#a3b5d6]">
            {edition.rdDarkHeadingMuted}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <StripeButton href="/operations" variant="primary">
              Our operations
            </StripeButton>
            <StripeButton href="/api" variant="darkOutline">
              API catalogue
            </StripeButton>
          </div>
        </div>

        {/* Value chain: four steps, one connecting line */}
        <div className="mt-20 relative">
          <div
            className="hidden lg:block absolute top-[27px] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#533afd]/0 via-[#7f7dfc]/60 to-[#533afd]/0"
            aria-hidden="true"
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {VALUE_CHAIN.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} className="relative flex flex-col items-start lg:items-center lg:text-center">
                  <span className="relative z-10 w-[54px] h-[54px] rounded-full bg-[#121c44] border border-white/15 inline-flex items-center justify-center text-[#b9b9f9] shadow-[0_0_0_6px_#0a1128]">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                  <span className="mt-5 text-[13px] text-[#7d8ba4] tabular-nums">Step {i + 1}</span>
                  <span className="mt-1 text-[16px] font-medium text-white">{step.title}</span>
                  <span className="mt-1.5 max-w-[220px] text-[14px] leading-[1.5] text-[#a3b5d6]">{step.desc}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="stripe-guide-frame stripe-guide-rails-dark px-4 py-[96px] sm:py-[112px]">
          <div className="max-w-[640px] mb-12">
            <h3 className="text-[24px] sm:text-[28px] leading-[1.2] tracking-[-0.02em] font-normal text-white">
              Three ways to work with us
            </h3>
            <p className="mt-3 text-[16px] leading-[1.5] text-[#a3b5d6]">
              Start with a finished product, your own formulation, or just the active ingredient.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {PATHWAYS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-[12px] border border-white/10 bg-white/[0.03] p-7 sm:p-8 flex flex-col transition-colors duration-200 hover:bg-white/[0.05] hover:border-white/20"
                >
                  <Icon size={24} strokeWidth={1.5} className="text-[#b9b9f9]" />
                  <h4 className="mt-6 text-[18px] font-medium text-white">{p.title}</h4>
                  <p className="mt-2 text-[15px] leading-[1.55] text-[#a3b5d6] flex-1">{p.desc}</p>
                  <div className="mt-6">
                    <StripeLink href={p.link.href} dark>
                      {p.link.label}
                    </StripeLink>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
