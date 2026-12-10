import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Factory, Users } from "lucide-react";
import { StripeButton, StripeLink } from "@/components/StripePrimitives";

export function SubpageShell({
  subnavTitle,
  subnavBadge,
  subnavLinks,
  children,
}: {
  subnavTitle: string;
  subnavBadge?: string;
  subnavLinks: { label: string; href: string }[];
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#061b31]">
      <Header />

      {/* Exact Stripe Product/Subpage Sticky Sub-Nav Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#eef2f7]">
        <div className="max-w-[1264px] mx-auto px-4 h-[58px] flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-[15px] font-medium text-[#061b31]">
              {subnavTitle}
            </span>
            {false && subnavBadge && (
              <span className="px-2 py-0.5 rounded-full bg-[#f1f5f9] text-[#50617a] text-[11.5px] font-medium">
                {subnavBadge}
              </span>
            )}
          </div>

          <div className="flex items-center gap-5 text-[13.5px] text-[#50617a] shrink-0">
            {subnavLinks.map((lk) => (
              <Link
                key={lk.label}
                href={lk.href}
                className="hover:text-[#061b31] transition-colors duration-150 whitespace-nowrap"
              >
                {lk.label}
              </Link>
            ))}
            <StripeButton href="/contact" variant="primary" size="sm">
              Contact
            </StripeButton>
          </div>
        </div>
      </div>

      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function SubpageBottomCta({
  heading = "Ready to talk?",
  subtitle = "Our Mumbai team can share dossiers, samples and commercial terms.",
}: {
  heading?: string;
  subtitle?: string;
}) {
  return (
    <section className="border-t border-[#eef2f7] bg-[#fcfdff]">
      <div className="stripe-guide-frame stripe-guide-rails px-4 py-[76px] sm:py-[92px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-[28px] sm:text-[34px] font-normal text-[#061b31] tracking-[-0.025em] leading-[1.12]">
              {heading}
            </h2>
            <p className="max-w-[460px] text-[16px] text-[#50617a] leading-[1.5]">
              {subtitle}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <StripeButton href="/contact" variant="primary">
                Contact us
              </StripeButton>
              <StripeButton href="/pricing" variant="secondary" arrow={false}>
                Commercial models
              </StripeButton>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <Factory size={24} strokeWidth={1.5} className="text-[#533afd]" />
            <h3 className="text-[15px] font-medium text-[#061b31]">
              Operations
            </h3>
            <p className="text-[14px] text-[#50617a] leading-[1.48]">
              Audited plants, standard QC procedures and export to 44 countries.
            </p>
            <StripeLink href="/operations">See operations</StripeLink>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <Users size={24} strokeWidth={1.5} className="text-[#533afd]" />
            <h3 className="text-[15px] font-medium text-[#061b31]">
              Leadership
            </h3>
            <p className="text-[14px] text-[#50617a] leading-[1.48]">
              Directors Arvind, Amit and Ashish Sheth.
            </p>
            <StripeLink href="/leadership">Meet the team</StripeLink>
          </div>
        </div>
      </div>
    </section>
  );
}
