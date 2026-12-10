"use client";

import React, { useEffect, useRef } from "react";
import { HoverArrow } from "./StripePrimitives";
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
      angle += 0.0025;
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
            ? `rgba(83, 58, 253, ${Math.min(1, alpha + 0.3)})`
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

function CardShell({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={`group card-lift relative rounded-[12px] border border-[#e5edf5] bg-white overflow-hidden flex flex-col ${className}`}
    >
      {children}
    </a>
  );
}

function CardHead({ title, tag }: { title: string; tag?: string }) {
  return (
    <div className="p-7 sm:p-8 pb-0">
      {tag && <div className="eyebrow text-[#533afd] mb-2">{tag}</div>}
      <h3 className="max-w-[460px] text-[20px] sm:text-[22px] leading-[1.25] tracking-[-0.015em] font-normal text-[#061b31]">
        {title}
      </h3>
      <span className="stripe-arrow-trigger mt-3 inline-flex items-center text-[14px] font-medium text-[#533afd]">
        Learn more
        <HoverArrow />
      </span>
    </div>
  );
}

export default function BentoSection() {
  const edition = getActiveEdition();
  const c = edition.bentoCards;

  return (
    <section className="w-full bg-white">
      <div className="stripe-guide-frame stripe-guide-rails px-4 pt-[96px] sm:pt-[128px] pb-[96px]">
        <div className="max-w-[720px] mb-12 sm:mb-16">
          <h2 className="text-[30px] sm:text-[38px] lg:text-[44px] leading-[1.1] tracking-[-0.025em] font-normal text-[#061b31]">
            {edition.bentoHeadingBold}
          </h2>
          <p className="mt-4 max-w-[600px] text-[17px] sm:text-[18px] leading-[1.5] text-[#50617a]">
            {edition.bentoHeadingMuted}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* 1. Wide card: photo + API classes list */}
          <CardShell href="/in-licensing" className="lg:col-span-8 min-h-[500px]">
            <CardHead title={c.card1Title} tag={c.card1Tag} />
            <div className="mt-auto px-7 sm:px-8 pb-8 pt-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-6 rounded-[8px] overflow-hidden bg-[#f8fafd] aspect-[4/3]">
                <img
                  src={edition.media.bentoPrimary}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <ul className="md:col-span-6 divide-y divide-[#eef2f7] border-y border-[#eef2f7]">
                {ORBIT_API_PORTFOLIO.slice(0, 5).map((row) => (
                  <li key={row.category} className="py-3 flex items-baseline justify-between gap-3">
                    <span className="text-[13.5px] text-[#061b31] truncate">{row.category}</span>
                    <span className="text-[12px] text-[#7d8ba4] shrink-0">{row.pharmacopoeia}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardShell>

          {/* 2. Metric card */}
          <CardShell href="/enterprise" className="lg:col-span-4 min-h-[500px]">
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
              style={{
                background:
                  "radial-gradient(120% 90% at 20% 100%, rgba(255,176,128,0.35) 0%, rgba(169,96,238,0.28) 45%, rgba(83,58,253,0.18) 75%, rgba(255,255,255,0) 100%)",
              }}
            />
            <div className="relative">
              <CardHead title={c.card2Title} />
            </div>
            <div className="relative mt-auto p-7 sm:p-8">
              <div className="text-[56px] sm:text-[64px] font-light leading-none tracking-[-0.04em] text-[#061b31] tabular-nums">
                {c.card2MetricValue.match(/^[\d,.+%]+/)?.[0] ?? c.card2MetricValue}
              </div>
              <div className="mt-3 max-w-[260px] text-[14px] leading-[1.45] text-[#50617a]">
                {c.card2MetricLabel}
              </div>
            </div>
          </CardShell>

          {/* 3. Quality card with photo */}
          <CardShell href="/operations" className="lg:col-span-4 min-h-[500px]">
            <CardHead title={c.card3Title} />
            <div className="mt-auto p-7 sm:p-8 pt-8">
              <div className="rounded-[8px] overflow-hidden bg-[#f8fafd] aspect-[4/3]">
                <img
                  src={edition.media.bentoSecondary}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[#50617a]">
                <span>USP, BP, EP and IP grades</span>
                <span>Zone IVb stability</span>
              </div>
            </div>
          </CardShell>

          {/* 4. NDDS card with photo */}
          <CardShell href="/in-licensing" className="lg:col-span-4 min-h-[500px]">
            <CardHead title={c.card4Title} />
            <div className="mt-auto p-7 sm:p-8 pt-8">
              <div className="rounded-[8px] overflow-hidden bg-[#f8fafd] aspect-[4/3]">
                <img
                  src={edition.media.bentoConnect}
                  alt=""
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4 text-[13px] text-[#50617a] line-clamp-2">
                {edition.accordionItems[0].segments}
              </div>
            </div>
          </CardShell>

          {/* 5. Globe */}
          <CardShell href="/operations" className="lg:col-span-4 min-h-[500px]">
            <CardHead title={c.card5Title} />
            <div className="mt-auto flex items-end justify-center px-3 pb-2 h-[340px]">
              <GlobalExportGlobeCanvas />
            </div>
          </CardShell>

          {/* 6. Full width: therapy areas as real links */}
          <div className="lg:col-span-12 rounded-[12px] border border-[#e5edf5] bg-[#f8fafd] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <h3 className="max-w-[320px] text-[20px] sm:text-[22px] leading-[1.25] tracking-[-0.015em] font-normal text-[#061b31]">
                {c.card6Title}
              </h3>
              <p className="mt-3 max-w-[320px] text-[14.5px] leading-[1.5] text-[#50617a]">
                152+ partner companies, including 40 of India&apos;s top 100 pharma firms.
              </p>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8">
              {edition.carouselCards.slice(0, 6).map((card, idx) => (
                <li key={`${card.tag}-${idx}`} className="border-b border-[#e5edf5]">
                  <a
                    href={card.href}
                    className="stripe-arrow-trigger group/row flex items-center justify-between gap-4 py-4"
                  >
                    <span className="min-w-0">
                      <span className="block text-[15px] font-medium text-[#061b31] group-hover/row:text-[#533afd] transition-colors">
                        {card.tag}
                      </span>
                      <span className="block text-[13px] text-[#64748d] truncate">
                        {card.title}
                      </span>
                    </span>
                    <span className="text-[#533afd] shrink-0">
                      <HoverArrow />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
