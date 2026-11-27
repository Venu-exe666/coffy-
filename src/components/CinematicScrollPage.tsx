"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import HeroOverlay from "./HeroOverlay";
import DrinkRevealSection from "./DrinkRevealSection";

/* ═══════════════════════════════════════════════════════════════════════════
   CINEMATIC SCROLL PAGE — The Master Scroll Controller
   
   One continuous scroll-driven cinematic journey.
   Act 1: Coffee Explosion (frames 1-148)
   Act 2: Cup Settles & Shrinks
   Act 3: 6 Signature Drinks parade in with alternating L/R reveals
   Act 4: Craft & Origin (scroll-triggered)
   Act 5: Footer (fade-in)
═══════════════════════════════════════════════════════════════════════════ */

// ── Configurable constants ──────────────────────────────────────────────
const TOTAL_FRAMES = 148;
const FRAME_PREFIX = "/frames/frame_";
const PAD_LENGTH = 4;
const FRAME_EXT = ".jpg";
const LERP_FACTOR = 0.09;

// ── Scroll act boundaries (in vh units) ─────────────────────────────────
const ACT1_HEIGHT = 400;   // Explosion animation
const ACT2_HEIGHT = 200;   // Settle & shrink
const DRINK_HEIGHT = 200;  // Per drink section
const NUM_DRINKS = 6;
const ACT3_HEIGHT = DRINK_HEIGHT * NUM_DRINKS; // 1200vh
const ACT4_HEIGHT = 300;   // Craft section
const ACT5_HEIGHT = 200;   // Footer

const TOTAL_SCROLL_HEIGHT = ACT1_HEIGHT + ACT2_HEIGHT + ACT3_HEIGHT + ACT4_HEIGHT + ACT5_HEIGHT;
// = 400 + 200 + 1200 + 300 + 200 = 2300vh

// ── Drink data ──────────────────────────────────────────────────────────
const DRINKS = [
  {
    name: "Signature Iced Cream Latte",
    origin: "Yirgacheffe, Ethiopia",
    price: "$6.75",
    tag: "House Signature",
    tastingNotes: ["Velvet Sweet Cream", "Stone Fruit", "Dark Cocoa"],
    description:
      "Our headline creation: double-shot espresso poured through cold-aerated sweet cream and served over slow-melt crystal ice. The layers cascade into a silky gradient of bold and smooth.",
    temp: "Iced" as const,
    image: "/drinks/drink_latte.jpg",
  },
  {
    name: "Dark Mocha Velvet",
    origin: "Huila, Colombia",
    price: "$6.50",
    tag: "Rich & Complex",
    tastingNotes: ["Dark Chocolate", "Toasted Hazelnut", "Brown Sugar"],
    description:
      "Single-origin Colombian espresso fused with house-tempered dark chocolate ganache and steamed organic whole milk. Finished with a dusting of Valrhona cocoa.",
    temp: "Hot" as const,
    image: "/drinks/drink_mocha.jpg",
  },
  {
    name: "Classic Americano",
    origin: "Tarrazú, Costa Rica",
    price: "$4.75",
    tag: "Pure & Minimal",
    tastingNotes: ["Bright Citrus", "Caramel Body", "Clean Finish"],
    description:
      "Two perfectly pulled ristretto shots extended with filtered hot water. The purest expression of our Costa Rican single-estate — no distractions, no noise.",
    temp: "Hot" as const,
    image: "/drinks/drink_americano.jpg",
  },
  {
    name: "Silky Cappuccino",
    origin: "Sidama, Ethiopia",
    price: "$5.50",
    tag: "Artisan Foam",
    tastingNotes: ["Blueberry Jam", "Honey Butter", "Toasted Almond"],
    description:
      "Micro-aerated steamed milk creates a dense velvet cloud atop our Ethiopian espresso. Each cup features hand-poured latte art by our resident baristas.",
    temp: "Hot" as const,
    image: "/drinks/drink_cappuccino.jpg",
  },
  {
    name: "Obsidian Cold Brew",
    origin: "Gesha Village, Ethiopia",
    price: "$5.75",
    tag: "18-Hour Extraction",
    tastingNotes: ["Bittersweet Chocolate", "Toasted Pecan", "Black Cherry"],
    description:
      "Steeped cold for 18 hours using filtered reverse-osmosis mineral water. Ultra-smooth body with zero astringency, served over a hand-cut directional-freeze ice sphere.",
    temp: "Iced" as const,
    image: "/drinks/drink_coldbrew.jpg",
  },
  {
    name: "Citrus Espresso Tonic",
    origin: "Sidama, Ethiopia",
    price: "$6.25",
    tag: "Sparkling Botanicals",
    tastingNotes: ["Meyer Lemon Peel", "Crisp Quinine", "Jasmine Flower"],
    description:
      "Artisanal botanical tonic over cracked ice, topped with a suspended floating shot of bright Ethiopian espresso. Garnished with a fresh citrus peel spiral.",
    temp: "Iced" as const,
    image: "/drinks/drink_tonic.jpg",
  },
];

// ── Craft pillars data ──────────────────────────────────────────────────
const CRAFT_PILLARS = [
  {
    num: "01",
    subtitle: "High-Altitude Terroir",
    title: "Single-Estate Bean Origin",
    description:
      "Direct-trade cherries handpicked at 2,000+ meters above sea level in Yirgacheffe and Huila. Roasted in micro-batches to honor each origin's distinctive floral and stone fruit profile.",
    metric: "2,150m",
    metricLabel: "Average Elevation",
  },
  {
    num: "02",
    subtitle: "Time Over Temperature",
    title: "18-Hour Cold Extraction",
    description:
      "Filtered mineral water gently extracts sweet aromatics through an 18-hour cold contact cycle. The result is pure, silky clarity with zero bitter tannins and natural cocoa undertones.",
    metric: "18 hrs",
    metricLabel: "Steep Duration",
  },
  {
    num: "03",
    subtitle: "Micro-Aerated Perfection",
    title: "House-Made Sweet Cream",
    description:
      "Cultured whole cream cold-infused with split Tahitian and Madagascar Bourbon vanilla pods. Gently aerated to create a dense cloud that cascades gracefully into the dark espresso.",
    metric: "100%",
    metricLabel: "Raw Ingredients",
  },
];

export default function CinematicScrollPage() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Image preloading
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Scroll-driven animation state
  const targetScrollRef = useRef(0);
  const currentScrollRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const rafIdRef = useRef<number | null>(null);

  // State for overlay progress values (drives React re-renders for overlay components)
  const [heroProgress, setHeroProgress] = useState(0);
  const [settleProgress, setSettleProgress] = useState(0);
  const [drinkProgresses, setDrinkProgresses] = useState<number[]>(
    new Array(NUM_DRINKS).fill(0)
  );
  const [craftProgress, setCraftProgress] = useState(0);
  const [footerProgress, setFooterProgress] = useState(0);

  // ── Frame path helper ───────────────────────────────────────────────
  const getFrameSrc = useCallback((index: number) => {
    const frameNum = index + 1;
    return `${FRAME_PREFIX}${String(frameNum).padStart(PAD_LENGTH, "0")}${FRAME_EXT}`;
  }, []);

  // ── Canvas draw with object-fit: cover ──────────────────────────────
  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(window.innerWidth * dpr);
    const targetH = Math.round(window.innerHeight * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const cW = canvas.width, cH = canvas.height;
    const iW = img.naturalWidth, iH = img.naturalHeight;
    const canvasAspect = cW / cH, imageAspect = iW / iH;

    let drawW: number, drawH: number, offsetX: number, offsetY: number;

    if (canvasAspect > imageAspect) {
      drawW = cW; drawH = cW / imageAspect;
      offsetX = 0; offsetY = (cH - drawH) / 2;
    } else {
      drawH = cH; drawW = cH * imageAspect;
      offsetX = (cW - drawW) / 2; offsetY = 0;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnFrameRef.current = index;
  }, []);

  // ── Step 1: Preload all frames ──────────────────────────────────────
  useEffect(() => {
    let active = true;
    const imgs: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFrameSrc(i);
      img.onload = () => {
        if (!active) return;
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (i === 0 && lastDrawnFrameRef.current === -1) renderFrame(0);
        if (loadedCount === TOTAL_FRAMES) { setIsLoaded(true); renderFrame(0); }
      };
      img.onerror = () => {
        if (!active) return;
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) setIsLoaded(true);
      };
      imgs.push(img);
    }
    imagesRef.current = imgs;
    return () => { active = false; };
  }, [getFrameSrc, renderFrame]);

  // ── Step 2: Scroll tracking ─────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      targetScrollRef.current = Math.min(Math.max(-rect.top / scrollable, 0), 1);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ── Step 3: RAF loop — lerp + compute all act progresses ────────────
  useEffect(() => {
    let lastOverlayUpdate = 0;

    const loop = (timestamp: number) => {
      const target = targetScrollRef.current;
      const current = currentScrollRef.current;
      const delta = target - current;

      if (Math.abs(delta) > 0.00005) {
        currentScrollRef.current += delta * LERP_FACTOR;
      } else {
        currentScrollRef.current = target;
      }

      const globalProgress = currentScrollRef.current;

      // Convert global progress (0–1) into vh-based position
      const totalVh = TOTAL_SCROLL_HEIGHT;
      const scrollVh = globalProgress * totalVh;

      // ── ACT 1: Explosion (0 → ACT1_HEIGHT) ───────────────────
      const act1End = ACT1_HEIGHT;
      const act1Progress = Math.min(Math.max(scrollVh / act1End, 0), 1);

      // Map act1 progress to frame index
      const targetFrame = Math.min(
        Math.max(Math.round(act1Progress * (TOTAL_FRAMES - 1)), 0),
        TOTAL_FRAMES - 1
      );

      if (targetFrame !== lastDrawnFrameRef.current) {
        renderFrame(targetFrame);
      }

      // ── ACT 2: Settle (ACT1_HEIGHT → ACT1_HEIGHT + ACT2_HEIGHT)
      const act2Start = act1End;
      const act2End = act2Start + ACT2_HEIGHT;
      const act2Progress = Math.min(Math.max((scrollVh - act2Start) / ACT2_HEIGHT, 0), 1);

      // ── ACT 3: Drinks (per-drink progress) ────────────────────
      const act3Start = act2End;
      const newDrinkProgresses: number[] = [];
      for (let i = 0; i < NUM_DRINKS; i++) {
        const drinkStart = act3Start + i * DRINK_HEIGHT;
        const dp = Math.min(Math.max((scrollVh - drinkStart) / DRINK_HEIGHT, 0), 1);
        newDrinkProgresses.push(dp);
      }

      // ── ACT 4: Craft ──────────────────────────────────────────
      const act4Start = act3Start + ACT3_HEIGHT;
      const act4Progress = Math.min(Math.max((scrollVh - act4Start) / ACT4_HEIGHT, 0), 1);

      // ── ACT 5: Footer ─────────────────────────────────────────
      const act5Start = act4Start + ACT4_HEIGHT;
      const act5Progress = Math.min(Math.max((scrollVh - act5Start) / ACT5_HEIGHT, 0), 1);

      // Update React state at ~60fps for overlays
      if (timestamp - lastOverlayUpdate > 16) {
        setHeroProgress(act1Progress);
        setSettleProgress(act2Progress);
        setDrinkProgresses(newDrinkProgresses);
        setCraftProgress(act4Progress);
        setFooterProgress(act5Progress);
        lastOverlayUpdate = timestamp;
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    rafIdRef.current = requestAnimationFrame(loop);
    return () => { if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current); };
  }, [renderFrame]);

  // ── Step 4: Resize handler ──────────────────────────────────────────
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const idx = lastDrawnFrameRef.current >= 0 ? lastDrawnFrameRef.current : 0;
        renderFrame(idx);
      }, 60);
    };
    window.addEventListener("resize", handleResize);
    return () => { window.removeEventListener("resize", handleResize); clearTimeout(timer); };
  }, [renderFrame]);

  // ── Act 2 canvas transform calculations ─────────────────────────────
  const settleScale = 1 - settleProgress * 0.65; // 1.0 → 0.35
  const settleTranslateX = -settleProgress * 35; // shift left
  const settleTranslateY = -settleProgress * 10;
  const canvasOpacity = settleProgress > 0.9 ? 1 - (settleProgress - 0.9) / 0.1 : 1;

  // "Our Signature Collection" title
  const collectionTitleOpacity = Math.min(
    Math.max((settleProgress - 0.3) / 0.3, 0),
    1
  );
  const collectionLineWidth = Math.min(
    Math.max((settleProgress - 0.4) / 0.3, 0),
    1
  ) * 100;

  // ── Craft section animation ─────────────────────────────────────────
  // Enters 0.0 → 0.18, holds 0.18 → 0.70, fades out and slides up 0.70 → 0.95
  const craftEnter = Math.min(Math.max(craftProgress / 0.18, 0), 1);
  const craftExit = Math.min(Math.max((craftProgress - 0.70) / 0.25, 0), 1);
  const craftSectionOpacity =
    Math.min(craftEnter, 1 - craftExit) *
    (footerProgress > 0.05 ? Math.max(0, 1 - (footerProgress - 0.05) * 6) : 1);
  const craftSectionTranslateY = (1 - craftEnter) * 30 - craftExit * 60;

  // ── Footer animation ────────────────────────────────────────────────
  // Enters as Craft cleanly vacates: 0.0 → 0.25, holds 0.25 → 1.0
  const footerEnter = Math.min(Math.max(footerProgress / 0.25, 0), 1);
  const footerOpacity = footerEnter;
  const footerTranslateY = (1 - footerEnter) * 40;

  return (
    <div
      ref={trackRef}
      className="relative w-full bg-espresso-black"
      style={{ height: `${TOTAL_SCROLL_HEIGHT}vh` }}
    >
      {/* Scroll anchor targets for navbar */}
      <div id="experience" className="absolute top-0 left-0 w-1 h-1 pointer-events-none" />
      <div id="menu" className="absolute left-0 w-1 h-1 pointer-events-none" style={{ top: `${ACT1_HEIGHT + ACT2_HEIGHT}vh` }} />
      <div id="craft" className="absolute left-0 w-1 h-1 pointer-events-none" style={{ top: `${ACT1_HEIGHT + ACT2_HEIGHT + ACT3_HEIGHT}vh` }} />
      <div id="location" className="absolute left-0 w-1 h-1 pointer-events-none" style={{ top: `${TOTAL_SCROLL_HEIGHT - 100}vh` }} />
      {/* ════════════════════════════════════════════════════════════
          STICKY VIEWPORT — Everything renders inside this 100vh container
      ════════════════════════════════════════════════════════════ */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {/* ── CANVAS (Acts 1 & 2) ────────────────────────────────── */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            transform: `scale(${settleScale}) translateX(${settleTranslateX}%) translateY(${settleTranslateY}%)`,
            opacity: canvasOpacity,
            transformOrigin: "center center",
            willChange: "transform",
            transition: "none",
          }}
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full block bg-espresso-black touch-none"
          />
        </div>

        {/* ── Dark backdrop behind drinks (fades in during Act 2) ── */}
        <div
          className="absolute inset-0 bg-espresso-black"
          style={{
            opacity: settleProgress > 0.5
              ? Math.min((settleProgress - 0.5) / 0.3, 1) * 0.95
              : 0,
            pointerEvents: "none",
          }}
        />

        {/* ── ACT 1: Hero Overlay Typography ──────────────────────── */}
        {settleProgress < 0.25 && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              opacity: Math.max(0, 1 - settleProgress * 5),
              display: settleProgress >= 0.2 ? "none" : "block",
            }}
          >
            <HeroOverlay progress={heroProgress} />
          </div>
        )}

        {/* ── ACT 2: "Our Signature Collection" Title ─────────────── */}
        {settleProgress > 0.2 && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none"
            style={{
              opacity: collectionTitleOpacity * (1 - Math.max((drinkProgresses[0] - 0.1) / 0.2, 0)),
            }}
          >
            <div className="text-center px-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-latte-gold/30 bg-espresso-black/80 backdrop-blur-sm mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-latte-gold animate-pulse" />
                <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
                  Curated Roastery Selections
                </span>
              </div>

              <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-cream-white leading-tight">
                OUR SIGNATURE
                <br />
                <span className="gold-gradient-text">COLLECTION.</span>
              </h2>

              <p className="mt-5 text-sm sm:text-base text-cream-white/60 font-light tracking-wide max-w-lg mx-auto">
                Six artisan drinks, each crafted with intention and obsession.
                Scroll to explore.
              </p>

              {/* Animated horizontal line */}
              <div className="mt-8 mx-auto max-w-xs h-[1px] bg-dark-roast relative overflow-hidden">
                <div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-transparent via-latte-gold to-transparent"
                  style={{ width: `${collectionLineWidth}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* ── ACT 3: Drink Reveals (6 sections) ───────────────────── */}
        {drinkProgresses.map((dp, i) => (
          <DrinkRevealSection
            key={i}
            drink={DRINKS[i]}
            imageSrc={DRINKS[i].image}
            direction={i % 2 === 0 ? "left" : "right"}
            progress={dp}
            index={i}
          />
        ))}

        {/* ── ACT 4: Craft & Origin ───────────────────────────────── */}
        {craftProgress > 0 && craftSectionOpacity > 0.001 && (
          <div
            className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
            style={{
              opacity: craftSectionOpacity,
              transform: `translateY(${craftSectionTranslateY}px)`,
              display: craftSectionOpacity <= 0.001 ? "none" : "flex",
            }}
          >
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-latte-gold/5 rounded-full blur-[140px] pointer-events-none" />

            <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-8">
              {/* Section header */}
              <div className="text-center mb-14">
                <div
                  className="transition-none"
                  style={{
                    opacity: Math.min(Math.max(craftProgress / 0.15, 0), 1),
                    transform: `translateY(${(1 - Math.min(craftProgress / 0.15, 1)) * 30}px)`,
                  }}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-latte-gold/30 bg-espresso-black/80 backdrop-blur-sm mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-latte-gold" />
                    <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
                      The Philosophy
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-cream-white leading-tight">
                    ENGINEERED FOR <br />
                    <span className="gold-gradient-text">PURITY & TEXTURE.</span>
                  </h2>
                </div>
              </div>

              {/* 3-Column Cards with staggered scroll-reveal */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
                {CRAFT_PILLARS.map((pillar, i) => {
                  const pillarDelay = 0.15 + i * 0.08;
                  const pillarOpacity = Math.min(
                    Math.max((craftProgress - pillarDelay) / 0.15, 0),
                    1
                  );
                  const pillarTranslateY =
                    (1 - Math.min(Math.max((craftProgress - pillarDelay) / 0.15, 0), 1)) * 50;

                  return (
                    <div
                      key={pillar.num}
                      className="relative p-8 rounded-3xl bg-dark-roast/80 border border-latte-gold/15 hover:border-latte-gold/40 transition-colors duration-300 flex flex-col justify-between"
                      style={{
                        opacity: pillarOpacity,
                        transform: `translateY(${pillarTranslateY}px)`,
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                          <span className="font-mono text-sm font-semibold text-latte-gold">
                            {pillar.num}
                          </span>
                          <span className="text-[10px] tracking-ultra text-cream-white/50 uppercase font-medium">
                            {pillar.subtitle}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl text-cream-white font-medium">
                          {pillar.title}
                        </h3>
                        <p className="mt-4 text-xs sm:text-sm text-cream-white/70 leading-relaxed font-light">
                          {pillar.description}
                        </p>
                      </div>
                      <div className="mt-8 pt-5 border-t border-white/5 flex items-baseline justify-between">
                        <div>
                          <div className="font-serif text-3xl font-bold text-latte-gold">
                            {pillar.metric}
                          </div>
                          <div className="text-[10px] tracking-widest text-cream-white/50 uppercase">
                            {pillar.metricLabel}
                          </div>
                        </div>
                        <div className="w-8 h-8 rounded-full border border-latte-gold/20 flex items-center justify-center text-latte-gold">
                          ↗
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── ACT 5: Brand Finale & Footer ────────────────────────── */}
        {footerProgress > 0 && footerOpacity > 0.001 && (
          <div
            className="absolute inset-0 z-20 flex flex-col justify-between overflow-y-auto bg-gradient-to-t from-espresso-black via-espresso-black/98 to-espresso-black"
            style={{
              opacity: footerOpacity,
              transform: `translateY(${footerTranslateY}px)`,
              display: footerOpacity <= 0.001 ? "none" : "flex",
            }}
          >
            {/* ── Center Stage: Brand Logo Finale with animations ── */}
            <div className="flex-1 flex flex-col items-center justify-center relative px-6 select-none pt-20 sm:pt-24 pb-6">
              {/* Pulsating ambient gold back-glow */}
              <div className="absolute w-[400px] h-[400px] sm:w-[520px] sm:h-[520px] rounded-full bg-latte-gold/10 blur-[100px] animate-pulse-glow pointer-events-none" />

              {/* Orbital Ring System */}
              <div className="relative flex items-center justify-center">
                {/* Outer counter-rotating dashed ring */}
                <div className="absolute w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] rounded-full border border-dashed border-latte-gold/25 animate-spin-slow pointer-events-none">
                  {/* Orbiting gold satellite dot */}
                  <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-latte-gold shadow-[0_0_15px_#D4A373]" />
                </div>

                {/* Inner reverse-rotating fine ring */}
                <div className="absolute w-56 h-56 sm:w-72 sm:h-72 md:w-[320px] md:h-[320px] rounded-full border border-dotted border-latte-gold/20 animate-reverse-spin-slow pointer-events-none">
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-latte-gold/80 shadow-[0_0_10px_#D4A373]" />
                </div>

                {/* The Brand Logo Card with gentle floating animation */}
                <div
                  className="relative group animate-float-gentle"
                  style={{
                    transform: `scale(${0.88 + footerEnter * 0.12}) rotate(${(1 - footerEnter) * -6}deg)`,
                    transition: "transform 0.4s ease-out",
                  }}
                >
                  {/* Glowing frame backdrop */}
                  <div className="absolute -inset-3 rounded-3xl bg-gradient-to-b from-latte-gold/25 via-latte-gold/10 to-transparent blur-lg opacity-80 group-hover:opacity-100 transition-opacity" />

                  <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-3xl overflow-hidden border border-latte-gold/40 shadow-[0_25px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(212,163,115,0.2)] bg-espresso-black">
                    <img
                      src="/brand/coffy_logo.png"
                      alt="COFFY Brand Logo"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Subtle gold sheen overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-latte-gold/5 to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Brand tagline badge below emblem */}
              <div className="mt-8 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-latte-gold/30 bg-dark-roast/90 backdrop-blur-md mb-2 shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-latte-gold animate-ping" />
                  <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
                    EST. 2026 • SEATTLE COLD ATELIER
                  </span>
                </div>
                <p className="text-xs tracking-widest text-cream-white/70 uppercase font-light">
                  Crafted in Motion · Served in Perfection
                </p>
              </div>
            </div>

            {/* ── Footer Information Section ── */}
            <div className="bg-espresso-black/95 backdrop-blur-xl border-t border-latte-gold/20 text-cream-white w-full">
              <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 sm:py-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
                  {/* Roastery Location */}
                  <div className="flex flex-col">
                    <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold mb-3">
                      Flagship Roastery
                    </span>
                    <h4 className="font-serif text-lg text-cream-white font-medium mb-2">
                      COFFY Arts & Roasting Bar
                    </h4>
                    <p className="text-xs sm:text-sm text-cream-white/70 leading-relaxed">
                      442 Roastery Lane, Artisan District
                      <br />
                      Seattle, WA 98101
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-latte-gold font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Open Today • 06:30 AM — 08:00 PM</span>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex flex-col">
                    <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold mb-3">
                      Tasting Bar Hours
                    </span>
                    <div className="space-y-2 text-xs sm:text-sm text-cream-white/70">
                      <div className="flex justify-between border-b border-white/5 pb-1">
                        <span>Monday – Friday</span>
                        <span className="text-cream-white font-mono">
                          06:30 – 19:00
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 pb-1">
                        <span>Saturday – Sunday</span>
                        <span className="text-cream-white font-mono">
                          07:30 – 20:00
                        </span>
                      </div>
                      <div className="flex justify-between pt-1">
                        <span>Cold Lab Cupping</span>
                        <span className="text-latte-gold font-mono">
                          Thurs @ 16:00
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Newsletter */}
                  <div className="flex flex-col">
                    <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold mb-3">
                      Roast Allocations
                    </span>
                    <p className="text-xs sm:text-sm text-cream-white/70 leading-relaxed mb-4">
                      Receive early access to seasonal single-origin Geisha
                      drops and cold drip allocations.
                    </p>
                    <div className="flex items-center gap-2 pointer-events-auto">
                      <input
                        type="email"
                        placeholder="your.email@domain.com"
                        className="w-full px-4 py-2.5 rounded-full bg-dark-roast border border-latte-gold/25 focus:border-latte-gold text-xs text-cream-white placeholder-cream-white/30 focus:outline-none transition-colors"
                      />
                      <button className="px-5 py-2.5 rounded-full bg-latte-gold text-espresso-black font-semibold text-xs tracking-wider uppercase hover:bg-latte-gold-light transition-all whitespace-nowrap active:scale-95">
                        Join
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom bar */}
              <div className="max-w-7xl mx-auto px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-white/50 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <span className="font-serif tracking-widest font-semibold text-cream-white">
                    COFFY
                  </span>
                  <span>© 2026 COFFY Artisan Roasters. All rights reserved.</span>
                </div>
                <div className="flex items-center gap-6 text-[11px] tracking-widest uppercase font-medium pointer-events-auto">
                  <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="hover:text-latte-gold transition-colors text-latte-gold/80">
                    Back to Top ↑
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── PRELOADER ───────────────────────────────────────────── */}
        {!isLoaded && (
          <div className="absolute inset-0 z-50 bg-espresso-black flex flex-col items-center justify-center p-8 transition-opacity duration-700">
            <div className="font-serif text-3xl sm:text-4xl tracking-widest text-cream-white font-semibold mb-6 flex items-center gap-2">
              COFFY
              <span className="w-2 h-2 rounded-full bg-latte-gold animate-ping" />
            </div>
            <div className="w-56 sm:w-64 h-[2px] bg-dark-roast rounded-full overflow-hidden border border-latte-gold/20">
              <div
                className="h-full bg-latte-gold transition-all duration-150 ease-out shadow-[0_0_12px_#D4A373]"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between w-56 sm:w-64 text-[10px] tracking-ultra text-cream-white/50 uppercase font-medium">
              <span>Loading Motion</span>
              <span className="text-latte-gold font-mono">{loadProgress}%</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
