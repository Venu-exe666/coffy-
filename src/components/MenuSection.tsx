"use client";

import React, { useState } from "react";

interface MenuItem {
  id: string;
  name: string;
  category: "cold" | "latte" | "espresso";
  price: string;
  tag: string;
  origin: string;
  tastingNotes: string[];
  description: string;
  temp: "Iced" | "Hot" | "Iced / Hot";
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "iced-cream-latte",
    name: "Signature Iced Cream Latte",
    category: "latte",
    price: "$6.75",
    tag: "House Signature",
    origin: "Yirgacheffe, Ethiopia",
    tastingNotes: ["Velvet Sweet Cream", "Stone Fruit", "Dark Cocoa"],
    description:
      "Our headline creation: double-shot espresso poured through cold-aerated sweet cream and served over slow-melt crystal ice.",
    temp: "Iced",
  },
  {
    id: "obsidian-cold-brew",
    name: "18-Hour Obsidian Cold Brew",
    category: "cold",
    price: "$5.75",
    tag: "Slow Extraction",
    origin: "Huila, Colombia",
    tastingNotes: ["Bittersweet Chocolate", "Toasted Pecan", "Black Cherry"],
    description:
      "Steeped cold for 18 hours using filtered reverse-osmosis mineral water. Ultra-smooth body with zero astringency.",
    temp: "Iced",
  },
  {
    id: "salted-caramel-cloud",
    name: "Salted Caramel Macchiato Cloud",
    category: "latte",
    price: "$6.95",
    tag: "Artisan Blend",
    origin: "Antigua, Guatemala",
    tastingNotes: ["Smoked Sea Salt", "Raw Cane Caramel", "Brown Butter"],
    description:
      "House-caramelized raw turbinado sugar, flaky Maldon salt, and velvety microfoam kissed with espresso.",
    temp: "Iced / Hot",
  },
  {
    id: "espresso-tonic",
    name: "Citrus Espresso Tonic",
    category: "cold",
    price: "$6.25",
    tag: "Sparkling Botanicals",
    origin: "Sidama, Ethiopia",
    tastingNotes: ["Meyer Lemon Peel", "Crisp Quinine", "Jasmine Flower"],
    description:
      "Artisanal botanical tonic over cracked ice, topped with a suspended floating shot of bright Ethiopian espresso.",
    temp: "Iced",
  },
  {
    id: "smoked-cortado",
    name: "Smoked Vanilla Cortado",
    category: "espresso",
    price: "$5.25",
    tag: "Equal Balance",
    origin: "Tarrazú, Costa Rica",
    tastingNotes: ["Charred Vanilla", "Toasted Brioche", "Creamy Nutmeg"],
    description:
      "A 1:1 proportion of intense ristretto and textured warm milk infused with lightly smoked Madagascar bourbon vanilla.",
    temp: "Hot",
  },
  {
    id: "kyoto-slow-drip",
    name: "Kyoto Slow-Drip Reserve",
    category: "cold",
    price: "$7.50",
    tag: "Limited Reserve",
    origin: "Gesha Village, Ethiopia",
    tastingNotes: ["Bergamot Tea", "White Peach", "Honey Blossom"],
    description:
      "Extracted at one drop every three seconds through our custom glass drip towers. Ultra-clarity of rare Geisha terroir.",
    temp: "Iced",
  },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [orderedItem, setOrderedItem] = useState<string | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleOrder = (name: string) => {
    setOrderedItem(name);
    setTimeout(() => {
      setOrderedItem(null);
    }, 2500);
  };

  return (
    <section
      id="menu"
      className="relative py-28 sm:py-36 bg-dark-roast border-t border-latte-gold/15"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-latte-gold/10 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-latte-gold/30 bg-espresso-black/80 backdrop-blur-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-latte-gold" />
            <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
              Curated Roastery Selections
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-cream-white">
            SIGNATURE COLD & HOT
          </h2>

          <p className="mt-4 text-sm sm:text-base text-cream-white/70 leading-relaxed font-light">
            Every pour is balanced to reveal natural varietal sweetness,
            uncompromised aroma, and decadent texture.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Items" },
              { id: "cold", label: "Cold Extraction" },
              { id: "latte", label: "Signature Lattes" },
              { id: "espresso", label: "Pure Espresso" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-full text-xs tracking-wider uppercase font-medium transition-all duration-300 ${
                  activeCategory === tab.id
                    ? "bg-latte-gold text-espresso-black font-semibold shadow-[0_0_15px_rgba(212,163,115,0.3)]"
                    : "bg-espresso-black/60 text-cream-white/70 hover:text-cream-white border border-latte-gold/15 hover:border-latte-gold/40"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Cards Grid (Responsive 1 -> 2 -> 3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-cafe-card/90 border border-latte-gold/15 hover:border-latte-gold/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
            >
              {/* Card Top / Tag & Price */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] tracking-ultra text-latte-gold uppercase font-semibold">
                    {item.tag}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] tracking-wider uppercase font-medium border border-white/10 bg-white/5 text-cream-white/70">
                    {item.temp}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 mt-2">
                  <h3 className="font-serif text-xl sm:text-2xl text-cream-white font-medium group-hover:text-latte-gold-light transition-colors duration-200">
                    {item.name}
                  </h3>
                  <span className="font-mono text-lg font-semibold text-latte-gold">
                    {item.price}
                  </span>
                </div>

                <p className="mt-1 text-xs text-latte-gold/75 tracking-wider uppercase font-medium">
                  {item.origin}
                </p>

                <p className="mt-4 text-xs sm:text-sm text-cream-white/70 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              {/* Card Bottom / Tasting Notes & Order CTA */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-4">
                {/* Tasting Notes Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {item.tastingNotes.map((note, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 text-[10px] tracking-wide rounded-md bg-espresso-black border border-latte-gold/20 text-cream-white/80"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Add to Order Button */}
                <button
                  onClick={() => handleOrder(item.name)}
                  className="w-full py-2.5 px-4 rounded-xl border border-latte-gold/30 hover:border-latte-gold bg-latte-gold/5 hover:bg-latte-gold hover:text-espresso-black text-xs font-semibold tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 group/btn"
                >
                  <span>Add to Order</span>
                  <svg
                    className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1"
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
          ))}
        </div>

        {/* Order feedback notification toast */}
        {orderedItem && (
          <div className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-espresso-black/95 border border-latte-gold text-cream-white shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <span className="w-2 h-2 rounded-full bg-latte-gold" />
            <div className="text-xs">
              <span className="font-semibold text-latte-gold">{orderedItem}</span>{" "}
              added to order tray.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

