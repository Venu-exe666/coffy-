"use client";

import React from "react";

/* ─────────────────────────────────────────────────────────────────────────────
   DRINK REVEAL SECTION — V3: 3D Spiral Descent
   
   Scroll-driven parallax reveal for a single signature drink.
   Each drink rotates in with 3D perspective (rotateY) from alternating sides,
   descends downward progressively, and exits spiraling to the opposite side.
   Creates a cinematic helix cascade through the menu.
───────────────────────────────────────────────────────────────────────────── */

interface DrinkData {
  name: string;
  origin: string;
  price: string;
  tastingNotes: string[];
  description: string;
  temp: "Iced" | "Hot" | "Iced / Hot";
  tag: string;
}

interface DrinkRevealSectionProps {
  drink: DrinkData;
  imageSrc: string;
  direction: "left" | "right";
  progress: number; // 0.0 → 1.0 for this section's scroll range
  index: number;
}

export default function DrinkRevealSection({
  drink,
  imageSrc,
  direction,
  progress,
  index,
}: DrinkRevealSectionProps) {
  const isLeft = direction === "left";
  const dirSign = isLeft ? -1 : 1; // -1 for left entry, +1 for right entry

  // ══════════════════════════════════════════════════════════════════════
  // IMAGE ANIMATION — 3D Rotation + Descent
  // ══════════════════════════════════════════════════════════════════════

  // Phase progress helpers (clamped 0–1)
  const imgEnter = clamp01((progress - 0.05) / 0.30);   // 5%–35%
  const imgHold  = clamp01((progress - 0.35) / 0.40);   // 35%–75%
  const imgExit  = clamp01((progress - 0.75) / 0.25);   // 75%–100%

  // Opacity: fade in during entry, fade out during exit
  const imgOpacity = Math.min(
    easeOutCubic(clamp01(progress / 0.15)),               // quick fade-in start
    1 - easeInCubic(clamp01((progress - 0.80) / 0.20))    // fade-out at end
  );

  // ── rotateY: Entry side → flat → Exit opposite side ──────────────
  // Entry:  ±45° → 0°
  // Hold:   gentle ±2° breathing oscillation
  // Exit:   0° → ∓30° (opposite direction = spiral)
  const entryRotateY = (1 - easeOutCubic(imgEnter)) * 45 * dirSign;
  const breathRotateY = imgHold > 0 && imgExit === 0
    ? Math.sin(imgHold * Math.PI * 2) * 2 * dirSign
    : 0;
  const exitRotateY = easeInCubic(imgExit) * -30 * dirSign; // opposite!
  const imgRotateY = entryRotateY + breathRotateY + exitRotateY;

  // ── rotateX: Slight forward tilt on entry, backward on exit ──────
  const imgRotateX =
    (1 - easeOutCubic(imgEnter)) * 8 +      // 8° → 0° on entry
    easeInCubic(imgExit) * -5;                // 0° → -5° on exit

  // ── translateX: Slide in from side, exit to opposite side ────────
  const imgTranslateX =
    (1 - easeOutCubic(imgEnter)) * 120 * dirSign +   // ±120% → 0
    easeInCubic(imgExit) * -50 * dirSign;              // 0 → ∓50% (opposite)

  // ── translateY: Progressive downward descent ─────────────────────
  // Gentle drift down during hold, accelerated on exit
  const descentBase = imgHold * -15;                       // -15px gentle float up during hold
  const descentExit = easeInCubic(imgExit) * 60;           // +60px drop on exit
  const imgTranslateY = descentBase + descentExit;

  // ── translateZ: Depth push — approach camera then recede ─────────
  const imgTranslateZ =
    (1 - easeOutCubic(imgEnter)) * -80 +     // -80px → 0 (approaches)
    easeInCubic(imgExit) * -40;               // 0 → -40px (recedes)

  // ── scale: Grow in, shrink out (boosted presence while keeping exact animation physics) ──
  const imgScale =
    0.85 + easeOutCubic(imgEnter) * 0.25 -   // 0.85 → 1.10
    easeInCubic(imgExit) * 0.15;              // 1.10 → 0.95

  // ── Dynamic shadow: shifts with rotation angle ───────────────────
  const shadowOffsetX = imgRotateY * -0.6;
  const shadowBlur = 50 + Math.abs(imgRotateY) * 1.2;
  const shadowOpacity = 0.6 + Math.abs(imgRotateY) * 0.005;
  const imgShadow = `${shadowOffsetX}px 25px ${shadowBlur}px rgba(0,0,0,${shadowOpacity})`;

  // ══════════════════════════════════════════════════════════════════════
  // TEXT PANEL ANIMATION — Counter-rotation + staggered entry
  // ══════════════════════════════════════════════════════════════════════

  const txtEnter = clamp01((progress - 0.22) / 0.28);   // 22%–50%
  const txtExit  = clamp01((progress - 0.78) / 0.22);   // 78%–100%

  const txtOpacity = Math.min(easeOutCubic(txtEnter), 1 - easeInCubic(txtExit));

  // Counter-rotate: text tilts in from opposite side, gentler than image
  const txtRotateY =
    (1 - easeOutCubic(txtEnter)) * -18 * dirSign +  // ∓18° → 0° (opposite to image)
    easeInCubic(txtExit) * 12 * dirSign;              // 0° → ±12°

  const txtTranslateY =
    (1 - easeOutCubic(txtEnter)) * 40 +               // slides up 40px
    easeInCubic(txtExit) * 30;                         // drops 30px on exit

  const txtTranslateX =
    (1 - easeOutCubic(txtEnter)) * -20 * dirSign +    // slight horizontal counter-slide
    easeInCubic(txtExit) * 15 * dirSign;

  // ── CTA button: appears later, exits earlier ─────────────────────
  const ctaEnter = clamp01((progress - 0.45) / 0.15);
  const ctaExit  = clamp01((progress - 0.82) / 0.18);
  const ctaOpacity = Math.min(easeOutCubic(ctaEnter), 1 - ctaExit);

  // ── Ambient gold glow: tracks image position ─────────────────────
  const glowOpacity = Math.min(
    clamp01((progress - 0.15) / 0.20),
    1 - clamp01((progress - 0.72) / 0.20)
  ) * 0.45;

  // ── Decorative gold accent line ──────────────────────────────────
  const lineWidth = easeOutCubic(clamp01((progress - 0.25) / 0.25)) * 100;

  // ── Skip rendering when completely invisible ─────────────────────
  if (progress < -0.02 || progress > 1.02) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* ── Ambient gold glow (follows image side) ─────────────── */}
      <div
        className="absolute inset-0"
        style={{
          opacity: glowOpacity,
          background: isLeft
            ? `radial-gradient(ellipse 55% 45% at ${30 + imgHold * 5}% 50%, rgba(212,163,115,0.14), transparent)`
            : `radial-gradient(ellipse 55% 45% at ${70 - imgHold * 5}% 50%, rgba(212,163,115,0.14), transparent)`,
        }}
      />

      <div className="relative w-full max-w-7xl xl:max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 h-full flex items-center">
        <div
          className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center"
          style={{ direction: isLeft ? "ltr" : "rtl" }}
        >
          {/* ════════════════════════════════════════════════════════
              DRINK IMAGE — 3D Perspective Container (Large Hero Scale)
          ════════════════════════════════════════════════════════ */}
          <div
            className="lg:col-span-7 relative flex items-center justify-center w-full"
            style={{
              perspective: "1400px",
              perspectiveOrigin: "50% 50%",
              direction: "ltr",
            }}
          >
            <div
              className="w-full flex items-center justify-center"
              style={{
                opacity: imgOpacity,
                transform: `
                  rotateY(${imgRotateY}deg)
                  rotateX(${imgRotateX}deg)
                  translateX(${imgTranslateX}%)
                  translateY(${imgTranslateY}px)
                  translateZ(${imgTranslateZ}px)
                  scale(${imgScale})
                `,
                transformStyle: "preserve-3d",
                transition: "none",
                willChange: "transform, opacity",
              }}
            >
              {/* Decorative frame borders (rotate with image) */}
              <div className="absolute -inset-4 sm:-inset-6 rounded-[2.2rem] border border-latte-gold/25 opacity-60" />
              <div className="absolute -inset-8 sm:-inset-10 rounded-[2.8rem] border border-latte-gold/10 opacity-30" />

              {/* The drink image — native 16:9 cinematic aspect ratio */}
              <div
                className="relative w-full max-w-xl md:max-w-2xl lg:max-w-3xl aspect-video rounded-3xl overflow-hidden shadow-2xl"
                style={{ boxShadow: imgShadow }}
              >
                <img
                  src={imageSrc}
                  alt={drink.name}
                  className="w-full h-full object-cover select-none"
                  loading="eager"
                />
                {/* Vignette overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(11,9,8,0.55)_100%)]" />

                {/* Reflection glare that shifts with rotation */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `linear-gradient(${105 + imgRotateY * 0.8}deg, transparent 30%, rgba(212,163,115,0.08) 50%, transparent 70%)`,
                  }}
                />
              </div>

              {/* Floating index number */}
              <div
                className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-4 font-serif text-8xl sm:text-9xl md:text-[10rem] font-bold text-latte-gold/10 select-none pointer-events-none"
              >
                0{index + 1}
              </div>
            </div>
          </div>

          {/* ════════════════════════════════════════════════════════
              DRINK INFO PANEL — Counter-rotating text
          ════════════════════════════════════════════════════════ */}
          <div
            className="lg:col-span-5 relative flex items-center w-full"
            style={{
              perspective: "1000px",
              perspectiveOrigin: "50% 50%",
              direction: "ltr",
            }}
          >
            <div
              className="flex flex-col max-w-md"
              style={{
                opacity: txtOpacity,
                transform: `
                  rotateY(${txtRotateY}deg)
                  translateY(${txtTranslateY}px)
                  translateX(${txtTranslateX}px)
                `,
                transformStyle: "preserve-3d",
                transition: "none",
                willChange: "transform, opacity",
              }}
            >
              {/* Tag & Temp badge */}
              <div className="flex items-center gap-3 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-latte-gold/30 bg-espresso-black/80 backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-latte-gold" />
                  <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
                    {drink.tag}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase font-medium border border-white/10 bg-white/5 text-cream-white/70">
                  {drink.temp}
                </span>
              </div>

              {/* Decorative gold line */}
              <div className="relative h-[1px] mb-6 bg-dark-roast overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-latte-gold to-latte-gold/30"
                  style={{ width: `${lineWidth}%` }}
                />
              </div>

              {/* Name */}
              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-cream-white font-bold tracking-tight leading-tight mb-1">
                {drink.name}
              </h3>

              {/* Origin & Price */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs tracking-widest text-latte-gold/80 uppercase font-medium">
                  {drink.origin}
                </span>
                <span className="text-latte-gold/40">·</span>
                <span className="font-mono text-2xl font-bold text-latte-gold">
                  {drink.price}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm sm:text-base text-cream-white/70 leading-relaxed font-light mb-6">
                {drink.description}
              </p>

              {/* Tasting Notes */}
              <div className="mb-8">
                <span className="text-[10px] tracking-ultra text-cream-white/40 uppercase font-semibold mb-2 block">
                  Tasting Notes
                </span>
                <div className="flex flex-wrap gap-2">
                  {drink.tastingNotes.map((note, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 text-xs tracking-wide rounded-lg bg-dark-roast border border-latte-gold/20 text-cream-white/80 hover:border-latte-gold/50 transition-colors"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div
                className="pointer-events-auto"
                style={{ opacity: ctaOpacity }}
              >
                <button className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-latte-gold/40 hover:border-latte-gold bg-latte-gold/5 hover:bg-latte-gold hover:text-espresso-black text-sm font-semibold tracking-wider uppercase transition-all duration-300">
                  <span>Add to Order</span>
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// EASING & UTILITY HELPERS
// ══════════════════════════════════════════════════════════════════════════

function clamp01(v: number): number {
  return Math.min(Math.max(v, 0), 1);
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInCubic(t: number): number {
  return t * t * t;
}
