import React from "react";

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

export default function CraftStrip() {
  return (
    <section
      id="craft"
      className="relative py-28 sm:py-36 bg-espresso-black border-t border-latte-gold/15 overflow-hidden"
    >
      {/* Background subtle radial texture */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-latte-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-latte-gold/30 bg-dark-roast mb-4">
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

        {/* 3-Column Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {CRAFT_PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              className="relative p-8 rounded-3xl bg-dark-roast/80 border border-latte-gold/15 hover:border-latte-gold/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Header with Step Number & Subtitle */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <span className="font-mono text-sm font-semibold text-latte-gold">
                    {pillar.num}
                  </span>
                  <span className="text-[10px] tracking-ultra text-cream-white/50 uppercase font-medium">
                    {pillar.subtitle}
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-cream-white font-medium group-hover:text-latte-gold-light transition-colors duration-200">
                  {pillar.title}
                </h3>

                <p className="mt-4 text-xs sm:text-sm text-cream-white/70 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>

              {/* Metric Footer */}
              <div className="mt-8 pt-5 border-t border-white/5 flex items-baseline justify-between">
                <div>
                  <div className="font-serif text-3xl font-bold text-latte-gold">
                    {pillar.metric}
                  </div>
                  <div className="text-[10px] tracking-widest text-cream-white/50 uppercase">
                    {pillar.metricLabel}
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full border border-latte-gold/20 flex items-center justify-center text-latte-gold group-hover:border-latte-gold group-hover:bg-latte-gold/10 transition-colors">
                  ↗
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

