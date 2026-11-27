"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import HeroOverlay from "./HeroOverlay";

/* ─────────────────────────────────────────────────────────────────────────────
   CONFIGURABLE HERO ANIMATION CONSTANTS
───────────────────────────────────────────────────────────────────────────── */
export const TOTAL_FRAMES = 148;
export const FRAME_PREFIX = "/frames/frame_";
export const PAD_LENGTH = 4;
export const FRAME_EXT = ".jpg";
export const SCROLL_HEIGHT_VH = 400; // 400vh scroll distance for full animation
export const LERP_FACTOR = 0.09; // Silky-smooth interpolation factor

export default function ScrollSequenceHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Images cache
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Animation values tracked in refs to prevent render lag
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const lastDrawnFrameIndexRef = useRef(-1);
  const rafIdRef = useRef<number | null>(null);

  // State to drive typography overlays
  const [overlayProgress, setOverlayProgress] = useState(0);

  // Helper to format frame path
  const getFrameSrc = useCallback((index: number) => {
    const frameNum = index + 1; // 1-indexed: frame_0001.jpg to frame_0148.jpg
    const padded = String(frameNum).padStart(PAD_LENGTH, "0");
    return `${FRAME_PREFIX}${padded}${FRAME_EXT}`;
  }, []);

  // Draw a frame onto the canvas using object-fit: cover math scaled for devicePixelRatio
  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2 for performance
    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;

    const targetWidth = Math.round(displayWidth * dpr);
    const targetHeight = Math.round(displayHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    const cW = canvas.width;
    const cH = canvas.height;
    const iW = img.naturalWidth;
    const iH = img.naturalHeight;

    const canvasAspect = cW / cH;
    const imageAspect = iW / iH;

    let drawW: number;
    let drawH: number;
    let offsetX: number;
    let offsetY: number;

    // object-fit: cover calculation
    if (canvasAspect > imageAspect) {
      drawW = cW;
      drawH = cW / imageAspect;
      offsetX = 0;
      offsetY = (cH - drawH) / 2;
    } else {
      drawH = cH;
      drawW = cH * imageAspect;
      offsetX = (cW - drawW) / 2;
      offsetY = 0;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnFrameIndexRef.current = index;
  }, []);

  // Step 1: Preload all frames on mount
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
        const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
        setLoadProgress(pct);

        // Draw initial frame as soon as frame 0 loads
        if (i === 0 && lastDrawnFrameIndexRef.current === -1) {
          renderFrame(0);
        }

        if (loadedCount === TOTAL_FRAMES) {
          setIsLoaded(true);
          renderFrame(0);
        }
      };

      img.onerror = () => {
        if (!active) return;
        loadedCount++;
        const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
        setLoadProgress(pct);
        if (loadedCount === TOTAL_FRAMES) {
          setIsLoaded(true);
        }
      };

      imgs.push(img);
    }

    imagesRef.current = imgs;

    return () => {
      active = false;
    };
  }, [getFrameSrc, renderFrame]);

  // Step 2: Scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      // Calculate progress 0 to 1
      const progress = Math.min(Math.max(-rect.top / scrollableDistance, 0), 1);
      targetProgressRef.current = progress;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Step 3: RAF animation loop with linear interpolation (LERP)
  useEffect(() => {
    let lastOverlayUpdate = 0;

    const loop = (timestamp: number) => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const delta = target - current;

      if (Math.abs(delta) > 0.0002) {
        currentProgressRef.current += delta * LERP_FACTOR;
      } else {
        currentProgressRef.current = target;
      }

      // Map progress to frame index
      const targetFrame = Math.min(
        Math.max(Math.round(currentProgressRef.current * (TOTAL_FRAMES - 1)), 0),
        TOTAL_FRAMES - 1
      );

      if (targetFrame !== lastDrawnFrameIndexRef.current) {
        renderFrame(targetFrame);
      }

      // Update overlay progress at reasonable frame rate for smooth transitions
      if (timestamp - lastOverlayUpdate > 16) {
        setOverlayProgress(currentProgressRef.current);
        lastOverlayUpdate = timestamp;
      }

      rafIdRef.current = requestAnimationFrame(loop);
    };

    rafIdRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [renderFrame]);

  // Step 4: Clean window resize handler
  useEffect(() => {
    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const frameToRedraw =
          lastDrawnFrameIndexRef.current >= 0
            ? lastDrawnFrameIndexRef.current
            : 0;
        renderFrame(frameToRedraw);
      }, 60);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, [renderFrame]);

  return (
    <section
      id="experience"
      ref={trackRef}
      className="relative w-full bg-espresso-black"
      style={{ height: `${SCROLL_HEIGHT_VH}vh` }}
    >
      {/* Sticky 100vh viewport container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block bg-espresso-black touch-none"
          style={{ willChange: "transform" }}
        />

        {/* Ambient Dark Gradient Edge Vignette */}
        <div className="absolute inset-0 pointer-events-none bg-radial-vignette opacity-70" />

        {/* Scroll-Synced Overlay Typography */}
        <HeroOverlay progress={overlayProgress} />

        {/* Minimalist Dark Preloader */}
        {!isLoaded && (
          <div className="absolute inset-0 z-40 bg-espresso-black flex flex-col items-center justify-center p-8 transition-opacity duration-700">
            {/* Logo */}
            <div className="font-serif text-3xl sm:text-4xl tracking-widest text-cream-white font-semibold mb-6 flex items-center gap-2">
              COFFY
              <span className="w-2 h-2 rounded-full bg-latte-gold animate-ping" />
            </div>

            {/* Dark Progress Bar */}
            <div className="w-56 sm:w-64 h-[2px] bg-dark-roast rounded-full overflow-hidden border border-latte-gold/20 relative">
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
    </section>
  );
}

