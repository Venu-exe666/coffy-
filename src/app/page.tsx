import React from "react";
import Navbar from "@/components/Navbar";
import CinematicScrollPage from "@/components/CinematicScrollPage";

export default function Home() {
  return (
    <main className="min-h-screen bg-espresso-black text-cream-white selection:bg-latte-gold selection:text-espresso-black">
      {/* Floating Glass Navigation */}
      <Navbar />

      {/* Full-Page Cinematic Scroll Experience
          Act 1: Coffee Explosion (frames 1-148)
          Act 2: Cup Settles & Shrinks → "Our Signature Collection"
          Act 3: 6 Signature Drinks parade in with alternating L/R reveals
          Act 4: Craft & Origin (scroll-triggered parallax)
          Act 5: Footer (fade-in) */}
      <CinematicScrollPage />
    </main>
  );
}
