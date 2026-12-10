"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { HoverArrow } from "./StripePrimitives";
import { ORBIT_BRAND } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

type NavKey = "products" | "solutions" | "operations" | "company" | null;

const PRODUCTS_COLUMNS = [
  {
    heading: "Active Ingredients",
    accentGradient: "from-[#f15822] to-[#ff9f5a]",
    items: [
      { title: "GMP APIs (41 Classes)", desc: "Complex active ingredients", href: "/api" },
      { title: "Sterile Carbapenems", desc: "Meropenem, Ertapenem & Doripenem", href: "/api" },
      { title: "Anti-Retrovirals", desc: "Atazanavir, Tenofovir & Sofosbuvir", href: "/api" },
      { title: "Cardio-Metabolic APIs", desc: "Telmisartan, Statins & Gliptins", href: "/api" },
      { title: "CNS & Neuro APIs", desc: "Safinamide, Brexpiprazole & Pregabalin", href: "/api" },
    ],
  },
  {
    heading: "Finished Formulations",
    accentGradient: "from-[#f5b731] to-[#ffe07d]",
    items: [
      { title: "Formulations (300+ SKUs)", desc: "12 acute & chronic verticals", href: "/formulation" },
      { title: "Cardiology & Diabetes", desc: "Bilayer FDCs & SR matrices", href: "/formulation" },
      { title: "NSAIDs & CNS Care", desc: "Pain, orthopedic & neuro tablets", href: "/formulation" },
      { title: "Antibiotics & Gastro", desc: "High-barrier beta-lactams & PPIs", href: "/formulation" },
      { title: "Respiratory & Vitamins", desc: "Antiasthmatics & hematinics", href: "/formulation" },
    ],
  },
  {
    heading: "In-Licensing & NDDS",
    accentGradient: "from-[#a960ee] to-[#cb9eff]",
    items: [
      { title: "In-Licensing Portfolio", desc: "37 registered novel products", href: "/in-licensing" },
      { title: "Nutraceuticals & Smart-Cap", desc: "Fortiferrum & Bacillus Clausii", href: "/in-licensing" },
      { title: "Proyurveda™ & Supplements", desc: "Probiotics + Ayurveda & Oral Films", href: "/in-licensing" },
      { title: "Dermatology & Dermo-Cosmetics", desc: "Iontophoretic patches & Brillare", href: "/in-licensing" },
    ],
  },
  {
    heading: "Women's Care & Devices",
    accentGradient: "from-[#ff5e7e] to-[#ff9a8b]",
    items: [
      { title: "Gynecology (Evarise)", desc: "Intimate wellness & fertility", href: "/in-licensing" },
      { title: "Medical Devices", desc: "Tanyx TENS & Breast Exam Glove", href: "/in-licensing" },
      { title: "Dental Precision", desc: "Endoflex NiTi & Apex Locators", href: "/in-licensing" },
    ],
  },
];

const SOLUTIONS_COLUMNS = [
  {
    heading: "By Partnership Model",
    items: [
      { title: "Enterprise P2P Manufacturing", href: "/enterprise" },
      { title: "Cross-Border In-Licensing", href: "/in-licensing" },
      { title: "Out-Licensing & Global Exports", href: "/enterprise" },
      { title: "Commercial & Licensing Models", href: "/pricing" },
    ],
  },
  {
    heading: "By Therapeutic Area",
    items: [
      { title: "Cardiovascular & Hypertension", href: "/formulation" },
      { title: "Anti-Diabetic & Metabolic", href: "/formulation" },
      { title: "Dermatology & Aesthetics", href: "/in-licensing" },
      { title: "Gynecology & Maternal Care", href: "/in-licensing" },
      { title: "CNS & Neuro-Psychiatry", href: "/api" },
      { title: "Gastroenterology & Hepato", href: "/formulation" },
    ],
  },
  {
    heading: "By Delivery Innovation",
    items: [
      { title: "Edible Oral Thin Films", href: "/in-licensing" },
      { title: "Iontophoretic & Hydrogel Patches", href: "/in-licensing" },
      { title: "Smart-Cap Liquid Probiotics", href: "/in-licensing" },
      { title: "Liposomal & Orosoluble Minerals", href: "/in-licensing" },
      { title: "Proyurveda™ Synbiotics", href: "/in-licensing" },
    ],
  },
  {
    heading: "Ecosystem",
    items: [
      { title: "100+ Pharma Customers", href: "/customers" },
      { title: "Orbit Impex (APIs)", href: "/api" },
      { title: "Brillare Science", href: "/in-licensing" },
    ],
  },
];

const OPERATIONS_COLUMNS = [
  {
    heading: "Manufacturing & QA",
    items: [
      { title: "WHO-GMP Operations", desc: "Scalable plants & precision automation", href: "/operations" },
      { title: "Quality Control SOPs", desc: "USP / BP / EP / IP analytical labs", href: "/operations" },
      { title: "Global Supply (44 Countries)", desc: "CTD/ACTD dossiers & cold-chain export", href: "/operations" },
    ],
  },
  {
    heading: "Technical Capabilities",
    items: [
      { title: "API Process Chemistry", href: "/api" },
      { title: "OSD & Bilayer Tableting", href: "/formulation" },
      { title: "Tech-Transfer & PPQ Validation", href: "/enterprise" },
      { title: "ICH Zone IVb Stability Testing", href: "/operations" },
    ],
  },
  {
    heading: "Knowledge & Dossiers",
    items: [
      { title: "Orbit Health Hub", href: "/health-hub" },
      { title: "Partner Case Studies", href: "/customers" },
      { title: "Request Product Dossier", href: "/contact" },
    ],
  },
];

const COMPANY_COLUMNS = [
  {
    heading: "Orbit Group",
    items: [
      { title: "About Orbit Lifescience", href: "/about" },
      { title: "Board of Directors & Leadership", href: "/leadership" },
      { title: "100+ Partner Stories", href: "/customers" },
    ],
  },
  {
    heading: "Social Impact",
    items: [
      { title: "Corporate Social Responsibility", href: "/csr" },
      { title: "Shrimad Rajchandra Hospital", href: "/csr" },
      { title: "Woman Care & Gurukul Seva", href: "/csr" },
    ],
  },
  {
    heading: "Insights & Careers",
    items: [
      { title: "Newsroom & Launches", href: "/news" },
      { title: "Health Hub Clinical Articles", href: "/health-hub" },
      { title: "Careers at Orbit", href: "/careers" },
    ],
  },
  {
    heading: "Connect",
    items: [
      { title: "Contact Mumbai HQ", href: "/contact" },
      { title: "Licensing & P2P Pricing", href: "/pricing" },
    ],
  },
];

export default function Header() {
  const [openMenu, setOpenMenu] = useState<NavKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const edition = getActiveEdition();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        onMouseLeave={() => setOpenMenu(null)}
        className={`relative z-50 h-[76px] w-full transition-colors duration-200 ${
          openMenu || mobileOpen
            ? "bg-white border-b border-[#eef2f7]"
            : "bg-transparent border-b border-[#eef2f7]/80"
        }`}
      >
        <div className="max-w-[1264px] mx-auto h-full px-4 flex items-center justify-between">
          {/* Left: Authentic Orbit Lifescience Logo + Stripe-style Nav triggers */}
          <div className="flex items-center gap-7">
            <Link
              href="/"
              className="inline-flex items-center py-1.5 transition-opacity hover:opacity-80 shrink-0"
              aria-label="Orbit Lifescience homepage"
            >
              <img
                src={ORBIT_BRAND.logoHeader}
                alt="Orbit Lifescience"
                className="h-[38px] w-auto object-contain"
              />
            </Link>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
              {(
                [
                  { key: "products", label: "Products" },
                  { key: "solutions", label: "Solutions" },
                  { key: "operations", label: "Operations & R&D" },
                  { key: "company", label: "Company" },
                ] as const
              ).map((item) => {
                const isOpen = openMenu === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-expanded={isOpen}
                    onMouseEnter={() => setOpenMenu(item.key)}
                    onClick={() => setOpenMenu(isOpen ? null : item.key)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] text-[15px] transition-colors cursor-pointer ${
                      isOpen
                        ? "text-[#061b31] font-medium"
                        : "text-[#061b31] font-normal hover:text-[#50617a]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      fill="none"
                      className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    >
                      <path
                        d="M1.25 1.25L5 4.75L8.75 1.25"
                        stroke="currentColor"
                        strokeWidth="1.35"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                );
              })}

              <Link
                href="/leadership"
                onMouseEnter={() => setOpenMenu(null)}
                className="inline-flex items-center px-3.5 py-2 rounded-[4px] text-[15px] font-normal text-[#061b31] hover:text-[#50617a] transition-colors"
              >
                Leadership
              </Link>

              <Link
                href="/pricing"
                onMouseEnter={() => setOpenMenu(null)}
                className="inline-flex items-center px-3.5 py-2 rounded-[4px] text-[15px] font-normal text-[#061b31] hover:text-[#50617a] transition-colors"
              >
                Licensing Models
              </Link>
            </nav>
          </div>

          {/* Right CTAs (Exact Stripe HDS button geometry & fonts) */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/api"
              className="inline-flex items-center justify-center h-[36px] px-[15px] rounded-[4px] bg-white border border-[#e5edf5] text-[14px] font-medium text-[#533afd] shadow-[0_1px_2px_rgba(6,27,49,0.05)] hover:border-[#d6d9fc] hover:text-[#2e2b8c] transition-all"
            >
              API Catalog
            </Link>
            <Link
              href="/contact"
              className="stripe-arrow-trigger inline-flex items-center justify-center h-[36px] px-[15px] rounded-[4px] bg-[#533afd] text-white text-[14px] font-medium hover:bg-[#4032c8] transition-colors shadow-[0_1px_2px_rgba(6,27,49,0.08)]"
            >
              <span>Partner with us</span>
              <HoverArrow />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-[42px] h-[36px] rounded-[4px] bg-white border border-[#e5edf5] text-[#533afd] shadow-sm cursor-pointer"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Desktop Mega-Dropdown */}
        {openMenu && (
          <div className="hidden lg:block absolute left-0 right-0 top-[71px] z-50 px-4">
            <div className="max-w-[1262px] mx-auto bg-white rounded-[8px] border border-[#e5edf5] shadow-[0_30px_60px_-12px_rgba(6,27,49,0.16),0_18px_36px_-18px_rgba(0,0,0,0.12)] overflow-hidden">
              {openMenu === "products" && (
                <div className="grid grid-cols-12">
                  <div className="col-span-9 p-8 flex flex-col justify-between">
                    <div className="grid grid-cols-4 gap-7">
                      {PRODUCTS_COLUMNS.map((col) => (
                        <div key={col.heading}>
                          <div className="text-[13px] font-medium text-[#061b31] pb-2.5">
                            {col.heading}
                          </div>
                          <div
                            className={`h-[1.5px] w-full bg-gradient-to-r ${col.accentGradient} mb-4 opacity-85`}
                          />
                          <ul className="space-y-3.5">
                            {col.items.map((it) => (
                              <li key={it.title}>
                                <Link
                                  href={it.href}
                                  onClick={() => setOpenMenu(null)}
                                  className="group block"
                                >
                                  <div className="text-[14px] font-medium text-[#533afd] group-hover:text-[#2e2b8c]">
                                    {it.title}
                                  </div>
                                  <div className="text-[13px] text-[#50617a] leading-[1.35] mt-0.5">
                                    {it.desc}
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-5 border-t border-[#eef2f7] flex items-center justify-between">
                      <Link
                        href="/in-licensing"
                        onClick={() => setOpenMenu(null)}
                        className="stripe-arrow-trigger inline-flex items-center text-[14px] font-medium text-[#533afd] hover:text-[#2e2b8c]"
                      >
                        <span>Explore all 300+ Orbit products</span>
                        <HoverArrow />
                      </Link>
                      <span className="text-[12.5px] text-[#64748d]">
                        {edition.editionBadge}
                      </span>
                    </div>
                  </div>

                  <div className="col-span-3 bg-[#f8fafd] border-l border-[#eef2f7] p-7 flex flex-col justify-between">
                    <div>
                      <div className="text-[13px] font-medium text-[#061b31] mb-3">
                        Orbit Highlights
                      </div>
                      <ul className="space-y-3 text-[13.5px]">
                        <li>
                          <Link href="/enterprise" onClick={() => setOpenMenu(null)} className="font-medium text-[#533afd] hover:text-[#2e2b8c]">
                            P2P Brand Manufacturing
                          </Link>
                          <div className="text-[12.5px] text-[#50617a]">350+ client brands</div>
                        </li>
                        <li>
                          <Link href="/operations" onClick={() => setOpenMenu(null)} className="font-medium text-[#533afd] hover:text-[#2e2b8c]">
                            WHO-GMP Facilities
                          </Link>
                          <div className="text-[12.5px] text-[#50617a]">44 export countries</div>
                        </li>
                        <li>
                          <Link href="/csr" onClick={() => setOpenMenu(null)} className="font-medium text-[#533afd] hover:text-[#2e2b8c]">
                            CSR & Dharampur Seva
                          </Link>
                          <div className="text-[12.5px] text-[#50617a]">Hospitals & Woman Care</div>
                        </li>
                      </ul>
                    </div>

                    <Link
                      href="/contact"
                      onClick={() => setOpenMenu(null)}
                      className="group mt-6 block bg-white rounded-[6px] border border-[#e5edf5] overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <div className="h-[78px] w-full overflow-hidden bg-[#0a1128]">
                        <img
                          src={edition.media.conferenceBanner}
                          alt="Orbit Lifescience"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3.5">
                        <div className="text-[13px] font-medium text-[#061b31]">
                          Orbit Mumbai Licensing Desk
                        </div>
                        <p className="text-[12px] text-[#50617a] leading-[1.4] mt-1">
                          Connect with our Opera House headquarters for P2P, API, or In-Licensing dossiers.
                        </p>
                        <div className="stripe-arrow-trigger inline-flex items-center text-[12.5px] font-medium text-[#533afd] mt-2">
                          <span>Request dossier</span>
                          <HoverArrow />
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}

              {openMenu === "solutions" && (
                <div className="grid grid-cols-4 gap-8 p-8">
                  {SOLUTIONS_COLUMNS.map((col) => (
                    <div key={col.heading}>
                      <div className="text-[13px] font-medium text-[#061b31] pb-2.5 border-b border-[#eef2f7] mb-4">
                        {col.heading}
                      </div>
                      <ul className="space-y-2.5">
                        {col.items.map((it) => (
                          <li key={it.title}>
                            <Link
                              href={it.href}
                              onClick={() => setOpenMenu(null)}
                              className="text-[14px] font-medium text-[#533afd] hover:text-[#2e2b8c]"
                            >
                              {it.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {openMenu === "operations" && (
                <div className="grid grid-cols-3 gap-8 p-8">
                  {OPERATIONS_COLUMNS.map((col) => (
                    <div key={col.heading}>
                      <div className="text-[13px] font-medium text-[#061b31] pb-2.5 border-b border-[#eef2f7] mb-4">
                        {col.heading}
                      </div>
                      <ul className="space-y-3">
                        {col.items.map((it) => (
                          <li key={it.title}>
                            <Link
                              href={it.href}
                              onClick={() => setOpenMenu(null)}
                              className="group block"
                            >
                              <div className="text-[14px] font-medium text-[#533afd] group-hover:text-[#2e2b8c]">
                                {it.title}
                              </div>
                              {"desc" in it && it.desc && (
                                <div className="text-[13px] text-[#50617a] mt-0.5">
                                  {it.desc}
                                </div>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {openMenu === "company" && (
                <div className="grid grid-cols-4 gap-8 p-8">
                  {COMPANY_COLUMNS.map((col) => (
                    <div key={col.heading}>
                      <div className="text-[13px] font-medium text-[#061b31] pb-2.5 border-b border-[#eef2f7] mb-4">
                        {col.heading}
                      </div>
                      <ul className="space-y-2.5">
                        {col.items.map((it) => (
                          <li key={it.title}>
                            <Link
                              href={it.href}
                              onClick={() => setOpenMenu(null)}
                              className="text-[14px] font-medium text-[#533afd] hover:text-[#2e2b8c]"
                            >
                              {it.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[76px] z-50 bg-white overflow-y-auto p-5 pb-28 space-y-4">
          <div className="grid grid-cols-1 gap-2.5 divide-y divide-[#eef2f7]">
            {[
              { label: "GMP APIs (41 Classes)", href: "/api" },
              { label: "Finished Formulations (300+ SKUs)", href: "/formulation" },
              { label: "In-Licensing & NDDS", href: "/in-licensing" },
              { label: "Enterprise P2P Manufacturing", href: "/enterprise" },
              { label: "WHO-GMP Operations", href: "/operations" },
              { label: "Commercial & Licensing Models", href: "/pricing" },
              { label: "Customer & Partner Stories", href: "/customers" },
              { label: "About Orbit Lifescience", href: "/about" },
              { label: "Board of Directors & Leadership", href: "/leadership" },
              { label: "CSR & Dharampur Seva", href: "/csr" },
              { label: "Newsroom", href: "/news" },
              { label: "Health Hub", href: "/health-hub" },
              { label: "Careers", href: "/careers" },
              { label: "Contact Mumbai HQ", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="pt-3 text-[16px] font-medium text-[#061b31] hover:text-[#533afd]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
