"use client";

import React, { useState } from "react";

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer
      id="location"
      className="bg-espresso-black border-t border-latte-gold/20 text-cream-white relative overflow-hidden"
    >
      {/* Top Location & Roastery Detail Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 sm:py-20 border-b border-white/5">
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
                <span className="text-cream-white font-mono">06:30 – 19:00</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Saturday – Sunday</span>
                <span className="text-cream-white font-mono">07:30 – 20:00</span>
              </div>
              <div className="flex justify-between pt-1">
                <span>Cold Lab Cupping</span>
                <span className="text-latte-gold font-mono">Thurs @ 16:00</span>
              </div>
            </div>
          </div>

          {/* Newsletter / Direct Allocation */}
          <div className="flex flex-col">
            <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold mb-3">
              Roast Allocations
            </span>
            <p className="text-xs sm:text-sm text-cream-white/70 leading-relaxed mb-4">
              Receive early access to seasonal single-origin Geisha drops and
              cold drip allocations.
            </p>
            {subscribed ? (
              <div className="p-3 rounded-2xl bg-latte-gold/10 border border-latte-gold text-latte-gold text-xs flex items-center gap-2 animate-in fade-in">
                <span>✓</span>
                <span>You are on the reserve allocation list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@domain.com"
                  required
                  className="w-full px-4 py-2.5 rounded-full bg-dark-roast border border-latte-gold/25 focus:border-latte-gold text-xs text-cream-white placeholder-cream-white/30 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-latte-gold text-espresso-black font-semibold text-xs tracking-wider uppercase hover:bg-latte-gold-light transition-all whitespace-nowrap active:scale-95"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Clean Bottom Single-Row Bar */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-white/50">
        <div className="flex items-center gap-3">
          <span className="font-serif tracking-widest font-semibold text-cream-white">
            COFFY
          </span>
          <span>© {new Date().getFullYear()} COFFY Artisan Roasters. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6 text-[11px] tracking-widest uppercase font-medium">
          <a
            href="#experience"
            className="hover:text-latte-gold transition-colors"
          >
            The Motion
          </a>
          <a href="#menu" className="hover:text-latte-gold transition-colors">
            Menu
          </a>
          <a href="#craft" className="hover:text-latte-gold transition-colors">
            Craft
          </a>
          <a
            href="#"
            className="hover:text-latte-gold transition-colors text-latte-gold/80"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
