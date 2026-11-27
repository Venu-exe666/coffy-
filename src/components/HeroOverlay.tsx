"use client";

import React from "react";

interface HeroOverlayProps {
  progress: number; // 0.0 to 1.0
}

export default function HeroOverlay({ progress }: HeroOverlayProps) {
  // Helper to interpolate opacity & translation smoothly
  const calcPhase = (start: number, enterEnd: number, exitStart: number, end: number) => {
    if (progress < start || progress > end) return 0;
    if (progress >= enterEnd && progress <= exitStart) return 1;
    if (progress < enterEnd) {
      return (progress - start) / (enterEnd - start);
    }
    return 1 - (progress - exitStart) / (end - exitStart);
  };

  // Phase 1: Still Cup (0% - 28%)
  const phase1Opacity = calcPhase(-0.1, 0.0, 0.18, 0.28);
  const phase1TranslateY = progress <= 0.18 ? 0 : (progress - 0.18) * -120;

  // Phase 2: Mid-Splash Floating Callouts (36% - 72%)
  const phase2Opacity = calcPhase(0.34, 0.42, 0.64, 0.74);
  const phase2Scale = 0.95 + phase2Opacity * 0.05;

  // Phase 3: Full Splash Freeze CTA (78% - 98%)
  // Smoothly enters at 76%-84%, holds during 84%-92%, exits at 92%-98%
  const phase3Opacity = calcPhase(0.76, 0.84, 0.92, 0.98);
  const phase3TranslateY = progress <= 0.84
    ? Math.max(0, (1 - phase3Opacity) * 30)
    : Math.min(80, ((progress - 0.92) / 0.06) * 60);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-6 sm:p-12 md:p-16">
      {/* ─────────────────────────────────────────────────────────────
          Phase 1: Initial Brand & Still Cup (0% - 28%)
      ───────────────────────────────────────────────────────────── */}
      <div
        className="my-auto max-w-2xl mx-auto text-center transition-transform duration-75 ease-out select-none"
        style={{
          opacity: phase1Opacity,
          transform: `translateY(${phase1TranslateY}px)`,
          display: phase1Opacity <= 0 ? "none" : "block",
        }}
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-latte-gold/30 bg-espresso-black/60 backdrop-blur-md mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-latte-gold animate-ping" />
          <span className="text-[11px] tracking-widest text-latte-gold font-medium uppercase">
            Artisan Cold Extraction
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-cream-white leading-[1.05] drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]">
          CRAFTED IN <br />
          <span className="gold-gradient-text tracking-wider">
            COLD MOTION.
          </span>
        </h1>

        <p className="mt-5 text-sm sm:text-base md:text-lg text-cream-white/75 font-light tracking-wide max-w-lg mx-auto leading-relaxed">
          Single-origin Ethiopian Yirgacheffe steeped for 18 cold hours,
          ignited with velvet aerated cream.
        </p>

        {/* Scroll Indicator */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-ultra text-latte-gold/90 uppercase font-semibold">
            Scroll to Unleash
          </span>
          <div className="w-5 h-9 rounded-full border border-latte-gold/40 flex items-start justify-center p-1.5 bg-black/40 backdrop-blur-sm">
            <span className="w-1.5 h-2.5 rounded-full bg-latte-gold animate-bounce" />
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          Phase 2: Mid-Splash Signature Callouts (40% - 70%)
          Positioned around edges away from central splash explosion
      ───────────────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none p-6 sm:p-12 md:p-16 flex flex-col justify-between"
        style={{
          opacity: phase2Opacity,
          transform: `scale(${phase2Scale})`,
          display: phase2Opacity <= 0 ? "none" : "flex",
        }}
      >
        {/* Top Note - Right Aligned */}
        <div className="self-end mt-16 sm:mt-20 max-w-xs md:max-w-sm text-right">
          <div className="inline-block p-4 sm:p-5 rounded-2xl bg-espresso-black/80 backdrop-blur-xl border border-latte-gold/30 shadow-[0_15px_35px_rgba(0,0,0,0.7)] text-left">
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
                Note 01 // Base
              </span>
              <span className="w-2 h-2 rounded-full bg-latte-gold" />
            </div>
            <h3 className="font-serif text-base sm:text-lg text-cream-white font-medium">
              Single-Origin Espresso
            </h3>
            <p className="text-xs text-cream-white/60 mt-1 leading-relaxed">
              High-altitude washed beans extracted under 18 bars of pressurized
              cool flow.
            </p>
          </div>
        </div>

        {/* Center-Left Note */}
        <div className="self-start my-auto max-w-xs md:max-w-sm">
          <div className="inline-block p-4 sm:p-5 rounded-2xl bg-espresso-black/80 backdrop-blur-xl border border-latte-gold/30 shadow-[0_15px_35px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
                Note 02 // Infusion
              </span>
              <span className="w-2 h-2 rounded-full bg-latte-gold" />
            </div>
            <h3 className="font-serif text-base sm:text-lg text-cream-white font-medium">
              Velvet Sweet Cream
            </h3>
            <p className="text-xs text-cream-white/60 mt-1 leading-relaxed">
              Cold-aerated organic sweet cream infused with real Madagascar
              Bourbon vanilla bean.
            </p>
          </div>
        </div>

        {/* Bottom Note - Right Aligned */}
        <div className="self-end mb-16 sm:mb-20 max-w-xs md:max-w-sm text-right">
          <div className="inline-block p-4 sm:p-5 rounded-2xl bg-espresso-black/80 backdrop-blur-xl border border-latte-gold/30 shadow-[0_15px_35px_rgba(0,0,0,0.7)] text-left">
            <div className="flex items-center justify-between gap-3 mb-1.5">
              <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
                Note 03 // Structure
              </span>
              <span className="w-2 h-2 rounded-full bg-latte-gold" />
            </div>
            <h3 className="font-serif text-base sm:text-lg text-cream-white font-medium">
              Crystal Slow-Melt Ice
            </h3>
            <p className="text-xs text-cream-white/60 mt-1 leading-relaxed">
              Dense-core directional freezing ensures pristine chill with zero
              flavor dilution.
            </p>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          Phase 3: Full Splash Freeze CTA (80% - 100%)
          Positioned cleanly at bottom without obstructing the exploding cup
      ───────────────────────────────────────────────────────────── */}
      <div
        className="absolute bottom-6 sm:bottom-12 inset-x-0 mx-auto max-w-xl px-6 text-center select-none"
        style={{
          opacity: phase3Opacity,
          transform: `translateY(${phase3TranslateY}px)`,
          display: phase3Opacity <= 0 ? "none" : "block",
        }}
      >
        <div className="p-6 sm:p-8 rounded-3xl bg-espresso-black/85 backdrop-blur-2xl border border-latte-gold/30 shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-latte-gold/40 bg-latte-gold/10 mb-3">
            <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
              Eruption Peak // 100% Extraction
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-cream-white tracking-wide">
            EXPLORE THE ROAST.
          </h2>

          <p className="text-xs sm:text-sm text-cream-white/70 mt-2 max-w-md mx-auto leading-relaxed">
            Every drop calibrated for silky body and complex roasted cocoa
            sweetness.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5 pointer-events-auto">
            <a
              href="#menu"
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-latte-gold text-espresso-black font-semibold text-xs tracking-widest uppercase transition-all duration-300 hover:bg-latte-gold-light hover:shadow-[0_0_25px_rgba(212,163,115,0.5)] active:scale-95"
            >
              Explore the Menu
            </a>
            <a
              href="#craft"
              className="w-full sm:w-auto px-7 py-3 rounded-full border border-latte-gold/40 text-cream-white text-xs tracking-widest uppercase font-medium hover:border-latte-gold hover:bg-latte-gold/10 transition-all duration-300"
            >
              Our Craft Method →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

