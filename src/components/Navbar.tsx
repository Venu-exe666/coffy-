"use client";

import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-espresso-black/85 backdrop-blur-md border-b border-latte-gold/15 py-3.5 shadow-2xl"
          : "bg-gradient-to-b from-espresso-black/80 to-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-2.5 transition-transform duration-300 hover:scale-[1.02]"
        >
          <span className="font-serif text-2xl sm:text-3xl tracking-widest text-cream-white font-semibold flex items-center">
            COFFY
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-latte-gold ml-1.5 animate-pulse" />
          </span>
          <span className="hidden sm:inline-block text-[10px] tracking-ultra text-latte-gold/80 border-l border-latte-gold/25 pl-2.5 uppercase font-medium">
            Artisan Motion
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase font-medium text-cream-white/70">
          <a
            href="#experience"
            className="hover:text-latte-gold transition-colors duration-200"
          >
            The Motion
          </a>
          <a
            href="#menu"
            className="hover:text-latte-gold transition-colors duration-200"
          >
            Signature Menu
          </a>
          <a
            href="#craft"
            className="hover:text-latte-gold transition-colors duration-200"
          >
            Craft & Origin
          </a>
          <a
            href="#location"
            className="hover:text-latte-gold transition-colors duration-200"
          >
            Hours & Location
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a
            href="#menu"
            className="relative inline-flex items-center justify-center px-4 sm:px-5 py-2 text-xs tracking-wider uppercase font-semibold text-espresso-black bg-latte-gold rounded-full overflow-hidden transition-all duration-300 hover:bg-latte-gold-light hover:shadow-[0_0_20px_rgba(212,163,115,0.4)] active:scale-95"
          >
            Order Ahead
          </a>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-cream-white p-2 rounded-lg hover:text-latte-gold transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 7h16M4 12h16M4 17h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-espresso-black/95 backdrop-blur-xl border-b border-latte-gold/20 px-6 py-6 transition-all">
          <nav className="flex flex-col gap-4 text-xs tracking-widest uppercase font-medium text-cream-white/80">
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-latte-gold border-b border-white/5"
            >
              The Motion
            </a>
            <a
              href="#menu"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-latte-gold border-b border-white/5"
            >
              Signature Menu
            </a>
            <a
              href="#craft"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-latte-gold border-b border-white/5"
            >
              Craft & Origin
            </a>
            <a
              href="#location"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 hover:text-latte-gold"
            >
              Hours & Location
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

