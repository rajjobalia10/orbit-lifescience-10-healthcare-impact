"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ExpandCornerIcon,
  StripeButton,
  StripeLink,
} from "./StripePrimitives";
import { getActiveEdition } from "@/data/siteEditions";
import { ORBIT_API_PORTFOLIO } from "@/data/orbitMasterData";

function GlobalExportGlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let angle = 0.5;
    const points: { lat: number; lon: number; hub: boolean }[] = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < 620; i++) {
      const y = 1 - (i / 619) * 2;
      const theta = (2 * Math.PI * i) / goldenRatio;
      const lat = Math.asin(y);
      const lon = theta;
      const land =
        Math.sin(lat * 3.1 + 0.5) * Math.cos(lon * 2.2) +
        0.5 * Math.cos(lat * 5.2 - lon * 1.7);
      if (land > -0.18) points.push({ lat, lon, hub: i % 39 === 0 });
    }

    const corridors = [
      { lat: 0.33, lon: 1.27 }, // Mumbai HQ
      { lat: 0.85, lon: 0.18 }, // Europe In-Licensing
      { lat: 0.03, lon: 1.81 }, // ASEAN
      { lat: 0.44, lon: 0.96 }, // GCC / MENA
      { lat: -0.38, lon: -0.82 }, // LATAM
      { lat: -0.02, lon: 0.64 }, // East Africa
    ];

    const render = () => {
      angle += 0.0045;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.52;
      const cy = h * 0.54;
      const r = Math.min(w, h) * 0.42;

      const sphereGrad = ctx.createRadialGradient(
        cx - r * 0.3,
        cy - r * 0.3,
        r * 0.1,
        cx,
        cy,
        r
      );
      sphereGrad.addColorStop(0, "#ffffff");
      sphereGrad.addColorStop(0.75, "#f6f8fd");
      sphereGrad.addColorStop(1, "#e6ecf8");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(83, 58, 253, 0.18)";
      ctx.stroke();

      const project = (lat: number, lon: number) => {
        const rl = lon + angle;
        const cl = Math.cos(lat);
        return {
          x: cx + cl * Math.sin(rl) * r,
          y: cy - Math.sin(lat) * r,
          z: cl * Math.cos(rl),
        };
      };

      for (const pt of points) {
        const p = project(pt.lat, pt.lon);
        if (p.z > -0.05) {
          const alpha = Math.max(0.12, p.z * 0.75);
          ctx.fillStyle = pt.hub
            ? `rgba(241, 88, 34, ${Math.min(1, alpha + 0.35)})`
            : `rgba(100, 116, 141, ${alpha * 0.65})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, pt.hub ? 2.4 : 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const mumbai = project(corridors[0].lat, corridors[0].lon);
      for (let i = 1; i < corridors.length; i++) {
        const dst = project(corridors[i].lat, corridors[i].lon);
        if (mumbai.z > -0.1 && dst.z > -0.1) {
          const midX = (mumbai.x + dst.x) / 2;
          const midY = (mumbai.y + dst.y) / 2 - 26;
          const grad = ctx.createLinearGradient(mumbai.x, mumbai.y, dst.x, dst.y);
          grad.addColorStop(0, "rgba(241, 88, 34, 0.9)");
          grad.addColorStop(1, "rgba(83, 58, 253, 0.85)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(mumbai.x, mumbai.y);
          ctx.quadraticCurveTo(midX, midY, dst.x, dst.y);
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={380}
      height={430}
      className="w-full h-full object-contain"
    />
  );
}

const BATCH_BARS = [
  24, 34, 48, 56, 62, 54, 70, 44, 52, 68, 76, 84, 92, 88, 108, 118, 82, 74, 79,
  86, 94, 102, 98, 112, 106, 95, 114,
];

export default function BentoSection() {
  const edition = getActiveEdition();
  const [modalKey, setModalKey] = useState<string | null>(null);

  return (
    <section className="w-full bg-white">
      <div className="stripe-guide-frame stripe-guide-rails px-4 pt-[84px] sm:pt-[112px] pb-[72px]">
        {/* Section Heading */}
        <div className="max-w-[820px] mb-12 sm:mb-14">
          <h2 className="text-[28px] sm:text-[35px] lg:text-[38px] leading-[1.14] tracking-[-0.02em] font-light">
            <strong className="font-normal text-[#061b31]">
              {edition.bentoHeadingBold}
            </strong>{" "}
            <span className="text-[#64748d] font-light">
              {edition.bentoHeadingMuted}
            </span>
          </h2>
        </div>

        {/* Exact Stripe 12-Column Bento Grid (1232px inner width, 16px gaps) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* CARD 1 (8 cols): Primary Portfolio & Dossier Workbench */}
          <div
            onClick={() => setModalKey("licensing")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setModalKey("licensing")}
            className="group relative lg:col-span-8 min-h-[560px] lg:h-[650px] rounded-[8px] border border-[#e5edf5] bg-white overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-[0_18px_40px_-15px_rgba(6,27,49,0.12)] flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded bg-[#fff1eb] text-[#d94814] text-[11.5px] font-medium mb-2">
                  {edition.bentoCards.card1Tag}
                </span>
                <h3 className="max-w-[500px] text-[20px] sm:text-[23px] leading-[1.2] tracking-[-0.015em] font-normal text-[#061b31]">
                  {edition.bentoCards.card1Title}
                </h3>
              </div>
              <span className="w-[34px] h-[34px] rounded-[4px] bg-[#f5f5ff] text-[#533afd] group-hover:bg-[#e8e9ff] inline-flex items-center justify-center shrink-0">
                <ExpandCornerIcon />
              </span>
            </div>

            {/* Clean Non-Clashing Split: Left Real Photo Card + Right Dossier Browser UI */}
            <div className="px-6 sm:px-8 pb-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
              <div className="md:col-span-5 rounded-[10px] overflow-hidden border border-[#e5edf5] shadow-[0_16px_36px_rgba(6,27,49,0.12)] bg-white">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#f8fafd]">
                  <img
                    src={edition.media.bentoPrimary}
                    alt={edition.bentoCards.card1Tag}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-3.5 bg-white">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#533afd]">
                    WHO-GMP VALIDATED
                  </div>
                  <div className="text-[13px] font-medium text-[#061b31] mt-0.5 truncate">
                    {edition.bentoCards.card1Tag}
                  </div>
                  <div className="text-[11.5px] text-[#64748d] mt-0.5">
                    Opera House, Mumbai • 44 Export Countries
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 bg-white rounded-[10px] border border-[#e5edf5] shadow-[0_18px_44px_rgba(6,27,49,0.12)] overflow-hidden">
                <div className="h-[32px] px-3.5 bg-[#f8fafd] border-b border-[#eef2f7] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#d4dee9]" />
                    <span className="w-2 h-2 rounded-full bg-[#d4dee9]" />
                    <span className="w-2 h-2 rounded-full bg-[#d4dee9]" />
                  </div>
                  <div className="px-4 py-0.5 rounded bg-white border border-[#eef2f7] text-[10px] text-[#64748d]">
                    🔒 dossiers.orbitlifescience.com
                  </div>
                  <div className="w-4" />
                </div>

                <div className="p-4 space-y-2.5 text-[11px]">
                  <div className="flex items-center justify-between pb-2 border-b border-[#eef2f7]">
                    <span className="font-semibold text-[#061b31]">
                      Active Therapeutic Dossiers
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#dcfce7] text-[#15803d] text-[10px] font-medium">
                      CTD / ACTD Ready
                    </span>
                  </div>
                  {ORBIT_API_PORTFOLIO.slice(0, 5).map((row) => (
                    <div
                      key={row.category}
                      className="p-2.5 rounded-[5px] border border-[#eef2f7] bg-[#fcfdff] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-[#061b31] truncate">
                          {row.category}
                        </div>
                        <div className="text-[10px] text-[#64748d] truncate">
                          {row.molecules}
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-[#f5f5ff] text-[#533afd] font-mono text-[9.5px] shrink-0">
                        {row.pharmacopoeia}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2 (4 cols): P2P Brand Throughput & Top-100 Pharma Metrics */}
          <div
            onClick={() => setModalKey("p2p")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setModalKey("p2p")}
            className="group relative lg:col-span-4 min-h-[520px] lg:h-[650px] rounded-[8px] border border-[#e5edf5] bg-white overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-[0_18px_40px_-15px_rgba(6,27,49,0.12)] flex flex-col justify-between"
          >
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%]"
              style={{
                background:
                  "radial-gradient(95% 85% at 15% 75%, rgba(241, 88, 34, 0.25) 0%, rgba(169, 96, 238, 0.35) 55%, rgba(83, 58, 253, 0.55) 100%)",
                maskImage: "linear-gradient(to bottom, transparent 0%, black 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 100%)",
              }}
            />

            <div className="relative z-10 p-6 sm:p-8 flex items-start justify-between gap-4">
              <h3 className="text-[20px] sm:text-[23px] leading-[1.2] tracking-[-0.015em] font-normal text-[#061b31]">
                {edition.bentoCards.card2Title}
              </h3>
              <span className="w-[34px] h-[34px] rounded-[4px] bg-[#f5f5ff] text-[#533afd] group-hover:bg-[#e8e9ff] inline-flex items-center justify-center shrink-0">
                <ExpandCornerIcon />
              </span>
            </div>

            <div className="relative z-10 px-6 sm:px-7 pb-7 space-y-3.5">
              <div className="bg-white rounded-[8px] p-5 shadow-[0_14px_34px_rgba(6,27,49,0.1)] border border-[#eef2f7]">
                <div className="flex items-center justify-between">
                  <div className="text-[13px] font-medium text-[#061b31] truncate pr-2">
                    {edition.bentoCards.card1Tag}
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#e8e9ff] text-[#533afd] text-[10px] font-medium shrink-0">
                    WHO-GMP
                  </span>
                </div>
                <div className="text-[11.5px] text-[#64748d] mt-1 truncate">
                  {edition.editionBadge}
                </div>
                <div className="mt-3.5">
                  <div className="flex justify-between text-[11px] font-medium text-[#061b31]">
                    <span>Capacity utilization</span>
                    <span>94.8%</span>
                  </div>
                  <div className="mt-1.5 h-[8px] w-full rounded-full bg-[#eef2f7] overflow-hidden">
                    <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-[#533afd] via-[#c767ee] to-[#f15822]" />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[8px] p-5 shadow-[0_14px_34px_rgba(6,27,49,0.12)] border border-[#eef2f7]">
                <div className="text-[11px] text-[#64748d]">
                  {edition.bentoCards.card2MetricLabel}
                </div>
                <div className="text-[16px] font-semibold text-[#061b31] mt-0.5">
                  {edition.bentoCards.card2MetricValue}
                </div>
                <div className="mt-5 h-[112px] flex items-end justify-between gap-[3.5px] pt-3">
                  {BATCH_BARS.map((val, i) => (
                    <div
                      key={i}
                      style={{ height: `${Math.round((val / 120) * 100)}%` }}
                      className="flex-1 rounded-t-[2px] bg-[#7868f8] group-hover:bg-[#533afd] transition-colors"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3 (4 cols): WHO-GMP Quality Assurance & COA Scorecard */}
          <div
            onClick={() => setModalKey("quality")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setModalKey("quality")}
            className="group relative lg:col-span-4 min-h-[520px] lg:h-[620px] rounded-[8px] border border-[#e5edf5] bg-white overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-[0_18px_40px_-15px_rgba(6,27,49,0.12)] flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
              <h3 className="text-[20px] sm:text-[23px] leading-[1.2] tracking-[-0.015em] font-normal text-[#061b31]">
                {edition.bentoCards.card3Title}
              </h3>
              <span className="w-[34px] h-[34px] rounded-[4px] bg-[#f5f5ff] text-[#533afd] group-hover:bg-[#e8e9ff] inline-flex items-center justify-center shrink-0">
                <ExpandCornerIcon />
              </span>
            </div>

            <div className="px-6 sm:px-7 pb-8">
              <div className="bg-white rounded-[8px] shadow-[0_18px_42px_rgba(6,27,49,0.12)] border border-[#eef2f7] overflow-hidden">
                <div className="h-[145px] w-full overflow-hidden bg-[#f8fafd]">
                  <img
                    src={edition.media.bentoSecondary}
                    alt="Orbit Quality Control"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#64748d]">
                    <span>✓ COMPENDIAL QC ASSAY</span>
                    <span className="text-[#061b31] font-semibold">100% PASS</span>
                  </div>
                  <div className="h-[6px] w-full rounded-full bg-gradient-to-r from-[#533afd] via-[#10b981] to-[#06b6d4]" />
                  <div className="space-y-2 pt-1 text-[11.5px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#50617a]">Pharmacopoeia Grade</span>
                      <span className="px-2 py-0.5 rounded bg-[#e8e9ff] text-[#533afd] text-[10.5px] font-medium">
                        USP / BP / EP / IP
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#50617a]">Zone IVb Stability</span>
                      <span className="px-2 py-0.5 rounded bg-[#dcfce7] text-[#15803d] text-[10.5px] font-medium">
                        Validated • 36 Mo
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 4 (4 cols): NDDS Patent / Credential Monolith Card */}
          <div
            onClick={() => setModalKey("ndds")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setModalKey("ndds")}
            className="group relative lg:col-span-4 min-h-[520px] lg:h-[620px] rounded-[8px] border border-[#e5edf5] bg-white overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-[0_18px_40px_-15px_rgba(6,27,49,0.12)] flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
              <h3 className="text-[20px] sm:text-[23px] leading-[1.2] tracking-[-0.015em] font-normal text-[#061b31]">
                {edition.bentoCards.card4Title}
              </h3>
              <span className="w-[34px] h-[34px] rounded-[4px] bg-[#f5f5ff] text-[#533afd] group-hover:bg-[#e8e9ff] inline-flex items-center justify-center shrink-0">
                <ExpandCornerIcon />
              </span>
            </div>

            <div className="px-8 pb-10 flex items-center justify-center">
              <div className="relative w-[234px] h-[340px] rounded-[14px] bg-white shadow-[0_28px_56px_-14px_rgba(40,35,90,0.2)] border border-[#eef2f7] overflow-hidden transition-transform duration-500 group-hover:-translate-y-1.5 flex flex-col justify-between p-6">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(156deg, #fde8e0 0%, #fbcfe8 28%, #c4b5fd 54%, #fed7aa 72%, #ffffff 74%, #ffffff 100%)",
                  }}
                />
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-white/90 text-[#061b31] font-mono text-[10px] font-semibold shadow-sm">
                    {edition.scaleStats[0].value} VALIDATED
                  </span>
                  <span className="text-[#533afd] font-bold text-[16px]">✦</span>
                </div>

                <div className="relative z-10 space-y-1.5 my-auto pt-6">
                  <div className="text-[11px] uppercase tracking-wider text-[#061b31]/70 font-mono">
                    Core Focus
                  </div>
                  <div className="text-[13.5px] font-medium text-[#061b31] leading-snug line-clamp-3">
                    {edition.accordionItems[0].segments}
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between pt-3">
                  <span className="text-[11px] text-[#64748d] font-mono">
                    WHO-GMP
                  </span>
                  <span className="text-[#1a1f71] font-black italic text-[15px] tracking-tight">
                    {edition.bentoCards.card4Badge}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 5 (4 cols): 44-Country Global Export & In-Licensing Globe */}
          <div
            onClick={() => setModalKey("global")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setModalKey("global")}
            className="group relative lg:col-span-4 min-h-[520px] lg:h-[620px] rounded-[8px] border border-[#e5edf5] bg-white overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-[0_18px_40px_-15px_rgba(6,27,49,0.12)] flex flex-col justify-between"
          >
            <div className="p-6 sm:p-8 flex items-start justify-between gap-4">
              <h3 className="text-[20px] sm:text-[23px] leading-[1.2] tracking-[-0.015em] font-normal text-[#061b31]">
                {edition.bentoCards.card5Title}
              </h3>
              <span className="w-[34px] h-[34px] rounded-[4px] bg-[#f5f5ff] text-[#533afd] group-hover:bg-[#e8e9ff] inline-flex items-center justify-center shrink-0">
                <ExpandCornerIcon />
              </span>
            </div>

            <div className="flex-1 flex items-end justify-center px-3 pb-4">
              <GlobalExportGlobeCanvas />
            </div>
          </div>

          {/* CARD 6 (12 cols): Full-Width P2P Alliance & Batch Orchestration Table */}
          <div
            onClick={() => setModalKey("alliance")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setModalKey("alliance")}
            className="group relative lg:col-span-12 rounded-[8px] border border-[#e5edf5] bg-[#f8fafd] overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-[0_18px_40px_-15px_rgba(6,27,49,0.12)]"
          >
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-4 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="max-w-[300px] text-[20px] sm:text-[23px] leading-[1.2] tracking-[-0.015em] font-normal text-[#061b31]">
                    {edition.bentoCards.card6Title}
                  </h3>
                  <span className="lg:hidden w-[34px] h-[34px] rounded-[4px] bg-white text-[#533afd] inline-flex items-center justify-center">
                    <ExpandCornerIcon />
                  </span>
                </div>

                <div className="rounded-[8px] overflow-hidden border border-[#e5edf5] bg-white shadow-sm">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#eef2f7]">
                    <img
                      src={edition.media.bentoConnect}
                      alt="Orbit P2P Operations"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-3.5 text-[12px] text-[#50617a]">
                    Serving <strong className="text-[#061b31]">152+ companies</strong> and{" "}
                    <strong className="text-[#061b31]">40 ORG IMS Top-100</strong> pharma leaders.
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="bg-white rounded-[10px] border border-[#e5edf5] shadow-[0_16px_40px_rgba(6,27,49,0.08)] overflow-hidden">
                  <div className="h-[34px] px-4 bg-[#f4f5fb] border-b border-[#e5edf5] flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[#061b31] truncate pr-2">
                      {edition.bentoCards.card6Title}
                    </span>
                    <span className="text-[10.5px] font-mono text-[#533afd] shrink-0">
                      LIVE GMP PIPELINE
                    </span>
                  </div>
                  <div className="p-4 sm:p-5 overflow-x-auto">
                    <table className="w-full text-left text-[11.5px]">
                      <thead>
                        <tr className="text-[#64748d] border-b border-[#eef2f7]">
                          <th className="pb-2 font-medium">Dossier ID</th>
                          <th className="pb-2 font-medium">Therapeutic Focus</th>
                          <th className="pb-2 font-medium">Specification</th>
                          <th className="pb-2 font-medium">QA Status</th>
                          <th className="pb-2 font-medium text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f1f5f9]">
                        {edition.carouselCards.slice(0, 6).map((c, idx) => (
                          <tr key={`${c.tag}-${idx}`}>
                            <td className="py-2.5 font-mono text-[10.5px] text-[#533afd]">
                              {`ORB-0${edition.editionNumber}-${idx + 1}`}
                            </td>
                            <td className="py-2.5 font-medium text-[#061b31]">
                              {c.tag}
                            </td>
                            <td className="py-2.5 text-[#50617a] max-w-[240px] truncate">
                              {c.title}
                            </td>
                            <td className="py-2.5">
                              <span className="px-2 py-0.5 rounded bg-[#dcfce7] text-[#15803d] text-[10px] font-medium">
                                WHO-GMP Ready
                              </span>
                            </td>
                            <td className="py-2.5 text-right tabular-nums text-[#061b31] font-medium">
                              {c.cta}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Dialog on Bento Card Click */}
      {modalKey && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setModalKey(null)}
          className="fixed inset-0 z-50 bg-[#061b31]/35 backdrop-blur-sm overflow-y-auto p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[780px] bg-white rounded-[12px] border border-[#e5edf5] shadow-2xl p-6 sm:p-10 space-y-6"
          >
            <button
              type="button"
              onClick={() => setModalKey(null)}
              className="absolute top-5 right-5 w-[34px] h-[34px] rounded bg-[#e8e9ff] text-[#533afd] cursor-pointer"
            >
              ✕
            </button>
            <div className="text-[12px] font-mono uppercase tracking-wider text-[#533afd]">
              Orbit Lifescience Capability Brief
            </div>
            <h3 className="text-[26px] font-normal text-[#061b31] leading-tight">
              {edition.bentoHeadingBold}
            </h3>
            <p className="text-[15.5px] text-[#50617a] leading-[1.55]">
              Orbit Lifescience Pvt. Ltd. combines 35+ years of Orbit Group domain leadership, 41 GMP API therapeutic classes, 12 finished formulation verticals (300+ products), and 37 registered novel drug delivery innovations—serving 152+ companies across 44 global markets.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-[8px] bg-[#f8fafd] border border-[#eef2f7]">
                <div className="text-[22px] font-semibold text-[#061b31]">300+</div>
                <div className="text-[12.5px] text-[#50617a] mt-0.5">
                  Finished Formulations &amp; OTC SKUs
                </div>
              </div>
              <div className="p-4 rounded-[8px] bg-[#f8fafd] border border-[#eef2f7]">
                <div className="text-[22px] font-semibold text-[#061b31]">41</div>
                <div className="text-[12.5px] text-[#50617a] mt-0.5">
                  GMP API Therapeutic Classes
                </div>
              </div>
              <div className="p-4 rounded-[8px] bg-[#f8fafd] border border-[#eef2f7]">
                <div className="text-[22px] font-semibold text-[#061b31]">44</div>
                <div className="text-[12.5px] text-[#50617a] mt-0.5">
                  Countries Supplied Globally
                </div>
              </div>
            </div>
            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#eef2f7]">
              <StripeLink href="/in-licensing">Explore In-Licensing Catalog</StripeLink>
              <div className="flex items-center gap-3">
                <StripeButton href="/contact" variant="primary">
                  Request Dossier
                </StripeButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
