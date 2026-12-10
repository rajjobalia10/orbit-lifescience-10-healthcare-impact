"use client";

import React, { useEffect, useRef } from "react";
import { StripeButton } from "./StripePrimitives";
import { ORBIT_PARTNER_LOGOS } from "@/data/orbitMasterData";
import { getActiveEdition } from "@/data/siteEditions";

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
        <div className="px-5 sm:px-10 lg:px-[104px] pt-[72px] sm:pt-[96px] lg:pt-[120px] pb-[72px] sm:pb-[96px] lg:pb-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 lg:pr-4">
              <h1 className="max-w-[700px] text-[40px] sm:text-[52px] lg:text-[60px] font-normal leading-[1.03] tracking-[-0.035em] text-[#061b31]">
                {edition.heroTitleBold}
              </h1>

              <p className="mt-6 max-w-[540px] text-[17px] sm:text-[19px] leading-[1.5] text-[#50617a]">
                {edition.heroTitleMuted}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <StripeButton href={edition.heroPrimaryCta.href} variant="primary">
                  {edition.heroPrimaryCta.label}
                </StripeButton>
                <StripeButton href={edition.heroSecondaryCta.href} variant="secondary">
                  {edition.heroSecondaryCta.label}
                </StripeButton>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-6">
              <figure className="bg-white rounded-[12px] border border-[#e5edf5] shadow-[0_30px_60px_-20px_rgba(50,50,93,0.25),0_18px_36px_-18px_rgba(0,0,0,0.3)] overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#f8fafd]">
                  <img
                    src={edition.media.heroVisual}
                    alt=""
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="px-5 py-4 text-[13px] leading-[1.45] text-[#50617a]">
                  <span className="font-medium text-[#061b31]">Orbit Lifescience</span>
                  <span className="mx-1.5 text-[#bac8da]">/</span>
                  Mumbai, since 2004
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-b border-[#eef2f7] bg-white/90 backdrop-blur-[2px]">
        <div className="stripe-guide-frame stripe-guide-rails overflow-hidden py-[22px]">
          <ul
            className="animate-stripe-marquee items-center"
            aria-label="Partners"
          >
            {doubledPartners.map((partner, idx) => (
              <li
                key={`${partner.name}-${idx}`}
                className="px-7 sm:px-9 shrink-0 flex items-center justify-center"
              >
                <img
                  src={partner.src}
                  alt={partner.name}
                  className="h-[32px] max-w-[128px] w-auto object-contain opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition duration-300"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
