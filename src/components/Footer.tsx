import React from "react";
import Link from "next/link";
import { HoverArrow } from "./StripePrimitives";
import { ORBIT_BRAND } from "@/data/orbitMasterData";

const FOOTER_COLUMNS = [
  {
    title: "Products",
    links: [
      { label: "APIs", href: "/api" },
      { label: "Finished formulations", href: "/formulation" },
      { label: "In-licensing and NDDS", href: "/in-licensing" },
      { label: "Nutraceuticals", href: "/in-licensing" },
      { label: "Dermatology", href: "/in-licensing" },
      { label: "Women's care", href: "/in-licensing" },
      { label: "Medical devices", href: "/in-licensing" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "P2P manufacturing", href: "/enterprise" },
      { label: "In-licensing", href: "/in-licensing" },
      { label: "Out-licensing and exports", href: "/enterprise" },
      { label: "Commercial models", href: "/pricing" },
      { label: "Customers", href: "/customers" },
    ],
  },
  {
    title: "Operations",
    links: [
      { label: "WHO-GMP manufacturing", href: "/operations" },
      { label: "Quality control", href: "/operations" },
      { label: "Export and supply", href: "/operations" },
      { label: "Health Hub", href: "/health-hub" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Social responsibility", href: "/csr" },
      { label: "Newsroom", href: "/news" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#f8fafd] border-t border-[#e5edf5] text-[#061b31]">
      <div className="stripe-guide-frame px-4 pt-16 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-x-8 gap-y-12">
          <div className="col-span-2">
            <img
              src={ORBIT_BRAND.logoHeader}
              alt="Orbit Lifescience"
              className="h-[34px] w-auto object-contain"
            />
            <p className="mt-5 max-w-[280px] text-[14px] leading-[1.55] text-[#50617a]">
              {ORBIT_BRAND.hqAddress}
            </p>
            <div className="mt-4 space-y-1 text-[14px]">
              <a
                href={`tel:${ORBIT_BRAND.phones[0].replace(/[^+\d]/g, "")}`}
                className="block text-[#50617a] hover:text-[#061b31] transition-colors"
              >
                {ORBIT_BRAND.phones[0]}
              </a>
              <a
                href={`mailto:${ORBIT_BRAND.emailClient}`}
                className="block text-[#50617a] hover:text-[#061b31] transition-colors"
              >
                {ORBIT_BRAND.emailClient}
              </a>
            </div>
            <Link
              href="/contact"
              className="stripe-arrow-trigger mt-5 inline-flex items-center text-[14px] font-medium text-[#533afd] hover:text-[#2e2b8c] transition-colors"
            >
              <span>Contact us</span>
              <HoverArrow />
            </Link>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="text-[14px] font-medium text-[#061b31] mb-4">{col.title}</h2>
              <ul className="space-y-2.5">
                {col.links.map((lk) => (
                  <li key={lk.label}>
                    <Link
                      href={lk.href}
                      className="text-[14px] text-[#50617a] hover:text-[#061b31] transition-colors"
                    >
                      {lk.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[#e5edf5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px] text-[#64748d]">
          <span>
            © 2026 {ORBIT_BRAND.legalName}, part of the {ORBIT_BRAND.groupName}.
          </span>
          <span>WHO-GMP certified manufacturing, Mumbai</span>
        </div>
      </div>
    </footer>
  );
}
