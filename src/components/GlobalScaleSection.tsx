"use client";

import React, { useState, useEffect, useRef } from "react";
import { getActiveEdition } from "@/data/siteEditions";

const TIME_THEMES = [
  { key: "night", label: "Night", bg: "linear-gradient(180deg, #0d1738 0%, #1d1c5e 48%, #3c35a8 100%)", ray: "rgba(204,216,255,0.78)", icon: "☾" },
  { key: "sunrise", label: "Sunrise", bg: "linear-gradient(180deg, #1b1a4b 0%, #523886 52%, #c96f7b 100%)", ray: "rgba(255,214,185,0.78)", icon: "🌅" },
  { key: "daytime", label: "Daytime", bg: "linear-gradient(180deg, #122859 0%, #264899 55%, #466ed6 100%)", ray: "rgba(215,232,255,0.82)", icon: "☀" },
];

export default function GlobalScaleSection() {
  const edition = getActiveEdition();
  const [activeStat, setActiveStat] = useState(0);
  const [themeIdx, setThemeIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const currentTheme = TIME_THEMES[themeIdx];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const render = () => {
      time += 0.014;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const glowY = activeStat % 2 === 0 ? h * 0.96 : h * 0.84;
      const coreGlow = ctx.createRadialGradient(w * 0.5, glowY, 8, w * 0.5, glowY, w * 0.42);
      coreGlow.addColorStop(0, "rgba(244,247,255,0.96)");
      coreGlow.addColorStop(0.3, "rgba(182,196,255,0.42)");
      coreGlow.addColorStop(1, "rgba(60,53,168,0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, w, h);

      if (activeStat % 2 === 0) {
        const count = 210;
        const ox = w * 0.5;
        const oy = h * 0.99;
        const maxR = Math.min(w * 0.43, h * 0.9);
        for (let i = 0; i < count; i++) {
          const s1 = Math.sin(i * 12.9898 + activeStat * 4.7) * 43758.5453;
          const r1 = s1 - Math.floor(s1);
          const s2 = Math.sin(i * 78.233 + 1.9) * 29432.123;
          const r2 = s2 - Math.floor(s2);
          const angle = -Math.PI * 0.95 + (i / (count - 1)) * (Math.PI * 0.9);
          const len = maxR * (0.36 + r2 * 0.62) * (0.94 + Math.sin(time + r1 * 6) * 0.06);
          const ex = ox + Math.cos(angle) * len;
          const ey = oy + Math.sin(angle) * len;

          ctx.strokeStyle = currentTheme.ray;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ex, ey);
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(ex, ey, r2 > 0.8 ? 2.1 : 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const linesCount = 32;
        const pinchX = w * 0.5;
        const pinchY = h * 0.65 + Math.sin(time * 0.6) * 6;
        const leftX = w * 0.145;
        const rightX = w * 0.855;
        for (let i = 0; i < linesCount; i++) {
          const frac = i / (linesCount - 1);
          const ly = h * 0.17 + frac * (h * 0.76);
          const ry = h * 0.24 + frac * (h * 0.7);
          ctx.strokeStyle = currentTheme.ray;
          ctx.lineWidth = 0.95;
          ctx.beginPath();
          ctx.moveTo(leftX, ly);
          ctx.bezierCurveTo(leftX + 190, ly + 10, pinchX - 110, pinchY, pinchX, pinchY);
          ctx.bezierCurveTo(pinchX + 110, pinchY, rightX - 190, ry - 10, rightX, ry);
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(leftX, ly, 2, 0, Math.PI * 2);
          ctx.arc(rightX, ry, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [activeStat, currentTheme]);

  return (
    <section
      className="relative w-full text-white overflow-hidden transition-all duration-500"
      style={{ background: currentTheme.bg }}
    >
      <div className="stripe-guide-frame stripe-guide-rails-dark pt-[96px] sm:pt-[120px] pb-[60px] px-4">
        <h2 className="text-center text-[34px] sm:text-[46px] lg:text-[52px] font-light leading-[1.06] tracking-[-0.025em] text-white max-w-[740px] mx-auto">
          {edition.scaleHeading}
        </h2>
      </div>

      <div className="border-t border-b border-white/15">
        <div className="stripe-guide-frame stripe-guide-rails-dark">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-white/10">
            {edition.scaleStats.map((st, idx) => {
              const isSelected = activeStat === idx;
              return (
                <button
                  key={`${st.value}-${idx}`}
                  type="button"
                  onClick={() => setActiveStat(idx)}
                  className={`relative px-5 sm:px-8 py-9 sm:py-11 text-center transition-colors cursor-pointer ${
                    isSelected ? "text-white" : "text-[#839bc8] hover:text-white/85"
                  }`}
                >
                  {isSelected && (
                    <>
                      <span className="pointer-events-none absolute top-0 inset-x-4 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent" />
                      <span className="pointer-events-none absolute bottom-0 inset-x-4 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent" />
                    </>
                  )}
                  <div className="text-[34px] sm:text-[46px] lg:text-[50px] font-light leading-none tracking-[-0.025em] tabular-nums">
                    {st.value}
                  </div>
                  <div className="mt-3 text-[13.5px] sm:text-[14.5px] leading-[1.4] max-w-[220px] mx-auto">
                    {st.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="stripe-guide-frame stripe-guide-rails-dark relative h-[360px] sm:h-[440px]">
        <canvas ref={canvasRef} width={1232} height={440} className="w-full h-full block" />
        <button
          type="button"
          aria-label="Switch lighting theme"
          onClick={() => setThemeIdx((i) => (i + 1) % TIME_THEMES.length)}
          className="absolute top-6 right-6 w-[36px] h-[36px] rounded-[6px] border border-white/30 bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer"
        >
          {currentTheme.icon}
        </button>
      </div>
    </section>
  );
}
