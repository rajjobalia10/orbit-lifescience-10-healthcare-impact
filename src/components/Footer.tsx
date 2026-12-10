"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HoverArrow } from "./StripePrimitives";
import { ORBIT_BRAND } from "@/data/orbitMasterData";

const FOOTER_COLUMNS = [
  [
    {
      title: "Products & Portfolios",
      links: [
        { label: "Complex GMP APIs (41 Classes)", href: "/api" },
        { label: "Finished Formulations (300+ SKUs)", href: "/formulation" },
        { label: "In-Licensing & NDDS (37 Registered)", href: "/in-licensing" },
        { label: "Sterile Carbapenems & Antibiotics", href: "/api" },
        { label: "Anti-Retroviral & Antiviral APIs", href: "/api" },
        { label: "Cardiovascular & Antihypertensives", href: "/formulation" },
        { label: "Anti-Diabetic & Metabolic Care", href: "/formulation" },
        { label: "CNS, Neurology & Pain Management", href: "/formulation" },
        { label: "Nutraceuticals & Smart-Cap Liquids", href: "/in-licensing" },
        { label: "Proyurveda™ (Probiotics + Ayurveda)", href: "/in-licensing" },
        { label: "Food Supplements & Edible Films", href: "/in-licensing" },
        { label: "Dermatology & Iontophoretic Patches", href: "/in-licensing" },
        { label: "Brillare Science Dermo-Cosmetics", href: "/in-licensing" },
        { label: "Evarise Gynecology & Women's Care", href: "/in-licensing" },
        { label: "Medical Devices & Endoflex Dental", href: "/in-licensing" },
      ],
    },
  ],
  [
    {
      title: "Solutions & Licensing",
      links: [
        { label: "Principal-to-Principal (P2P) Alliance", href: "/enterprise" },
        { label: "Cross-Border In-Licensing", href: "/in-licensing" },
        { label: "Out-Licensing & Global Exports", href: "/enterprise" },
        { label: "Licensing & Commercial Models", href: "/pricing" },
        { label: "ORG IMS Top-100 Pharma Partnerships", href: "/customers" },
        { label: "OTC & Consumer Healthcare Brands", href: "/in-licensing" },
        { label: "CTD / ACTD Export Dossiers", href: "/operations" },
      ],
    },
    {
      title: "Operations & Quality",
      links: [
        { label: "WHO-GMP Manufacturing Units", href: "/operations" },
        { label: "Standardized Quality Control SOPs", href: "/operations" },
        { label: "Process Automation & EHS Safety", href: "/operations" },
        { label: "44-Country Export Supply Chain", href: "/operations" },
      ],
    },
  ],
  [
    {
      title: "Orbit Group Ecosystem",
      links: [
        { label: "Orbit Lifescience Pvt. Ltd. (Est. 2004)", href: "/about" },
        { label: "Orbit Impex — APIs & Intermediates (Est. 2000)", href: "/api" },
        { label: "Orbit Financial Capital — M&A Advisory", href: "/about" },
        { label: "40+ Year Orbit Group Heritage", href: "/about" },
      ],
    },
    {
      title: "Knowledge & Impact",
      links: [
        { label: "Corporate Social Responsibility (CSR)", href: "/csr" },
        { label: "Shrimad Rajchandra Hospital & Gurukul", href: "/csr" },
        { label: "Woman Care & Safe Motherhood Seva", href: "/csr" },
        { label: "Orbit Health Hub Clinical Insights", href: "/health-hub" },
        { label: "Newsroom & Portfolio Releases", href: "/news" },
      ],
    },
  ],
  [
    {
      title: "Company & Governance",
      links: [
        { label: "About Orbit Lifescience", href: "/about" },
        { label: "Board of Directors & Leadership", href: "/leadership" },
        { label: "Mr. Arvind Sheth — Director", href: "/leadership" },
        { label: "Mr. Amit Sheth — Director", href: "/leadership" },
        { label: "Mr. Ashish Sheth — Director", href: "/leadership" },
        { label: "Customer & Partner Stories", href: "/customers" },
        { label: "Careers (hr@orbitlifescience.com)", href: "/careers" },
      ],
    },
    {
      title: "Mumbai Corporate Headquarters",
      links: [
        { label: "Opera House, Mumbai - 400004", href: "/contact" },
        { label: "+91-022-61113200 / 61113201", href: "/contact" },
        { label: "orbit@orbitlifescience.com", href: "/contact" },
        { label: "Partner Portal & Inquiry", href: "/contact", highlight: true },
      ],
    },
  ],
];

const EXPORT_REGIONS = [
  "India — Mumbai HQ (English)",
  "ASEAN & Southeast Asia (44-Market Network)",
  "European Union In-Licensing Corridor",
  "CIS & Eastern Europe Export Hub",
  "MENA & GCC Regulated Tenders",
  "Latin America (LATAM) Pharma Exports",
  "Francophone & East Africa Healthcare",
];

export default function Footer() {
  const [region, setRegion] = useState(EXPORT_REGIONS[0]);
  const [regionOpen, setRegionOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="w-full bg-[#fcfdff] border-t border-[#e5edf5] text-[#061b31]">
      {/* 4-Column Dashed-Divider Links Matrix (Exact Stripe Footer Geometry) */}
      <div className="stripe-guide-frame stripe-guide-rails">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-dashed divide-[#e5edf5]">
          {FOOTER_COLUMNS.map((colGroups, colIdx) => (
            <div key={colIdx} className="px-6 py-12 sm:py-16 space-y-9">
              {colGroups.map((grp, gIdx) => (
                <div key={`${colIdx}-${gIdx}`}>
                  <h2 className="text-[14px] font-medium text-[#061b31] mb-3.5">
                    {grp.title}
                  </h2>
                  <ul className="space-y-2">
                    {grp.links.map((lk) => (
                      <li key={lk.label}>
                        <Link
                          href={lk.href}
                          className={
                            "highlight" in lk && lk.highlight
                              ? "stripe-arrow-trigger inline-flex items-center text-[14px] font-medium text-[#533afd] hover:text-[#2e2b8c]"
                              : "text-[14px] text-[#50617a] hover:text-[#061b31] transition-colors leading-[1.45] inline-block"
                          }
                        >
                          <span>{lk.label}</span>
                          {"highlight" in lk && lk.highlight && <HoverArrow />}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Dossier & Regulatory Updates Row */}
      <div className="border-t border-dashed border-[#e5edf5]">
        <div className="stripe-guide-frame stripe-guide-rails px-6 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-[540px]">
            <h3 className="text-[14.5px] font-medium text-[#061b31]">
              Get therapeutic portfolio updates &amp; new molecule dossiers from Orbit Lifescience
            </h3>

            {subscribed ? (
              <div className="mt-3 p-3.5 rounded-[6px] bg-[#e8e9ff] text-[#2e2b8c] text-[13.5px]">
                Thank you! Our Mumbai Business Development desk has registered{" "}
                <span className="font-medium">{email}</span> for portfolio releases.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.trim()) setSubscribed(true);
                }}
                className="mt-3 flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter corporate work email"
                  className="flex-1 h-[42px] px-3.5 rounded-[4px] bg-white border border-[#d4dee9] text-[14px] text-[#061b31] placeholder:text-[#7d8ba4] focus:outline-none focus:border-[#533afd]"
                />
                <button
                  type="submit"
                  className="stripe-arrow-trigger h-[42px] px-5 rounded-[4px] bg-[#533afd] hover:bg-[#4032c8] text-white text-[14px] font-medium inline-flex items-center justify-center cursor-pointer transition-colors shrink-0"
                >
                  <span>Subscribe</span>
                  <HoverArrow />
                </button>
              </form>
            )}

            <p className="mt-3 text-[12px] text-[#64748d] leading-[1.5]">
              {ORBIT_BRAND.hqAddress} • Tel: {ORBIT_BRAND.phones.join(" / ")} •{" "}
              <a
                href={`mailto:${ORBIT_BRAND.emailClient}`}
                className="underline hover:text-[#061b31]"
              >
                {ORBIT_BRAND.emailClient}
              </a>
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2">
            <img
              src={ORBIT_BRAND.logoHeader}
              alt="Orbit Lifescience"
              className="h-[42px] w-auto object-contain"
            />
            <span className="text-[12.5px] text-[#64748d]">
              WHO-GMP Partner Network • 44 Export Markets • 300+ Formulations
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Region Selector Bar */}
      <div className="border-t border-[#eef2f7]">
        <div className="stripe-guide-frame stripe-guide-rails px-6 py-8 relative flex items-end justify-between gap-4">
          {regionOpen && (
            <div className="absolute left-6 bottom-[84px] z-40 bg-white rounded-[10px] border border-[#e5edf5] shadow-2xl p-4 w-full max-w-[380px]">
              <div className="text-[13px] font-medium text-[#061b31] pb-2 mb-2 border-b border-[#eef2f7]">
                Orbit Global Supply Corridors
              </div>
              <div className="space-y-1">
                {EXPORT_REGIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRegion(r);
                      setRegionOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded text-[13px] cursor-pointer ${
                      r === region
                        ? "bg-[#e8e9ff] text-[#533afd] font-medium"
                        : "text-[#061b31] hover:bg-[#f8fafd]"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => setRegionOpen(!regionOpen)}
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#533afd] hover:text-[#2e2b8c] cursor-pointer"
            >
              <span>🌐</span>
              <span>{region}</span>
            </button>
            <div className="text-[13.5px] text-[#061b31]">
              © 2026 {ORBIT_BRAND.legalName} ({ORBIT_BRAND.groupName}). All rights reserved.
            </div>
          </div>

          <img
            src={ORBIT_BRAND.favicon}
            alt="Orbit emblem"
            className="w-[42px] h-[42px] object-contain shrink-0"
          />
        </div>
      </div>
    </footer>
  );
}
