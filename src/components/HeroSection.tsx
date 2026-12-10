"use client";

import React, { useState, useEffect, useRef } from "react";
import { StripeButton } from "./StripePrimitives";
import { ORBIT_PARTNER_LOGOS } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

function LivePharmaTicker({
  label,
  baseCount,
  suffix,
}: {
  label: string;
  baseCount: number;
  suffix: string;
}) {
  const [ticks, setTicks] = useState(baseCount);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlipping(true);
      setTimeout(() => {
        setTicks((prev) => prev + Math.floor(Math.random() * 6) + 1);
        setFlipping(false);
      }, 180);
    }, 1700);
    return () => clearInterval(interval);
  }, []);

  const str = ticks.toLocaleString("en-IN");
  const prefix = str.slice(0, -2);
  const lastTwo = str.slice(-2);

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5 text-[13.5px] leading-[1.4] tracking-[-0.005em]">
      <span className="font-medium text-[#061b31]">{label}</span>
      <span className="font-normal text-[#64748d] tabular-nums inline-flex items-center">
        <span>{prefix}</span>
        <span
          className={`inline-block transition-all duration-200 ${
            flipping ? "-translate-y-[2px] opacity-60" : "translate-y-0 opacity-100"
          }`}
        >
          {lastTwo}
        </span>
        <span className="ml-1">{suffix}</span>
      </span>
    </div>
  );
}

function OrbitRibbonCanvas({ palette }: { palette: [string, string, string] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const render = () => {
      t += 0.007;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Flowing Stripe-style diagonal 3D ribbon sweep in Orbit's edition palette
      ctx.save();
      for (let band = 0; band < 3; band++) {
        const offset = band * 54;
        const grad = ctx.createLinearGradient(w * 0.35, 0, w, h * 0.95);
        grad.addColorStop(0, `${palette[band]}22`);
        grad.addColorStop(0.45, `${palette[(band + 1) % 3]}66`);
        grad.addColorStop(1, `${palette[(band + 2) % 3]}88`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(w * 0.42 + offset, -40);
        ctx.bezierCurveTo(
          w * 0.56 + Math.sin(t + band) * 24,
          h * 0.28,
          w * 0.72 + Math.cos(t * 0.8 + band) * 22,
          h * 0.62,
          w * 0.92 + offset * 0.5,
          h + 40
        );
        ctx.lineTo(w + 80, h + 40);
        ctx.lineTo(w + 80, -40);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [palette]);

  return (
    <div
      className="pointer-events-none select-none absolute -top-[76px] right-0 bottom-0 w-full overflow-visible z-0 opacity-25 sm:opacity-45 lg:opacity-100"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} width={1200} height={820} className="w-full h-full" />
    </div>
  );
}

export default function HeroSection() {
  const edition = getActiveEdition();
  const doubledPartners = [...ORBIT_PARTNER_LOGOS, ...ORBIT_PARTNER_LOGOS];

  return (
    <section className="relative w-full bg-white overflow-x-clip">
      <OrbitRibbonCanvas palette={edition.ribbonPalette} />

      <div className="stripe-guide-frame stripe-guide-rails relative z-10">
        <div className="px-5 sm:px-10 lg:px-[104px] pt-[68px] sm:pt-[88px] lg:pt-[104px] pb-[64px] sm:pb-[84px] lg:pb-[96px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 8 Columns: Eyebrow Ticker, Two-Tone Stripe Headline, CTAs */}
            <div className="lg:col-span-8">
              <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f8fafd] border border-[#e5edf5] text-[12px] font-medium text-[#533afd]">
                <span>●</span>
                <span>{edition.editionBadge}</span>
              </div>

              <div className="mb-6">
                <LivePharmaTicker
                  label={edition.tickerLabel}
                  baseCount={edition.tickerBaseCount}
                  suffix={edition.tickerSuffix}
                />
              </div>

              <h1 className="max-w-[760px] text-[33px] sm:text-[42px] lg:text-[48px] font-light leading-[1.08] tracking-[-0.024em]">
                <span className="font-normal text-[#061b31] mix-blend-multiply">
                  {edition.heroTitleBold}
                </span>{" "}
                <span className="font-light text-[#64748d] mix-blend-multiply">
                  {edition.heroTitleMuted}
                </span>
              </h1>

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3.5">
                <StripeButton
                  href={edition.heroPrimaryCta.href}
                  variant="primary"
                  size="md"
                  className="h-[46px] px-[20px] text-[15px]"
                >
                  {edition.heroPrimaryCta.label}
                </StripeButton>
                <StripeButton
                  href={edition.heroSecondaryCta.href}
                  variant="secondary"
                  size="md"
                  className="h-[46px] px-[20px] text-[15px]"
                >
                  {edition.heroSecondaryCta.label}
                </StripeButton>
              </div>
            </div>

            {/* Right 4 Columns: Clean Framed Photographic Showcase Card (Zero Image Clash!) */}
            <div className="lg:col-span-4">
              <div className="bg-white/95 backdrop-blur-md rounded-[10px] border border-[#e5edf5] shadow-[0_24px_54px_rgba(6,27,49,0.16)] overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#f8fafd]">
                  <img
                    src={edition.media.heroVisual}
                    alt={edition.siteTitle}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-4 bg-white border-t border-[#eef2f7] flex items-center justify-between text-[12px]">
                  <div>
                    <div className="font-medium text-[#061b31]">
                      Orbit Lifescience Pvt. Ltd.
                    </div>
                    <div className="text-[#64748d]">
                      WHO-GMP • 44 Countries • 300+ Products
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#e8e9ff] text-[#533afd] font-mono text-[11px] font-medium">
                    EST. 2004
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Authentic Orbit 20-Partner Pharma Logo Marquee Strip */}
      <div className="relative z-10 border-t border-b border-[#eef2f7] bg-white/90 backdrop-blur-[2px]">
        <div className="stripe-guide-frame stripe-guide-rails overflow-hidden py-[22px]">
          <ul
            className="animate-stripe-marquee items-center"
            aria-label="Orbit Lifescience Pharmaceutical Partners"
          >
            {doubledPartners.map((partner, idx) => (
              <li
                key={`${partner.name}-${idx}`}
                className="px-7 sm:px-9 shrink-0 flex items-center justify-center"
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="h-[32px] max-w-[128px] w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
