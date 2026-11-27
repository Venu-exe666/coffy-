#!/usr/bin/env node
/**
 * COFFY — Regenerate missing drink images
 * 
 * Run this script after the AI image generation quota resets
 * to replace placeholder images with unique AI-generated ones.
 * 
 * Usage: node scripts/regenerate-drinks.mjs
 * 
 * Currently using placeholder copies of the latte image for:
 * - drink_mocha.jpg
 * - drink_americano.jpg  
 * - drink_coldbrew.jpg
 * - drink_tonic.jpg
 * 
 * Already generated (AI):
 * - drink_latte.jpg ✅
 * - drink_cappuccino.jpg ✅
 */

console.log("=== COFFY Drink Image Status ===");
console.log("");
console.log("✅ drink_latte.jpg      — AI Generated");
console.log("✅ drink_cappuccino.jpg — AI Generated");
console.log("⏳ drink_mocha.jpg      — Placeholder (copy of latte)");
console.log("⏳ drink_americano.jpg  — Placeholder (copy of latte)");
console.log("⏳ drink_coldbrew.jpg   — Placeholder (copy of latte)");
console.log("⏳ drink_tonic.jpg      — Placeholder (copy of latte)");
console.log("");
console.log("To regenerate, ask the AI assistant:");
console.log('  "Generate the 4 missing drink images for COFFY"');
console.log("");
console.log("Required prompts for each:");
console.log("  - Mocha: Dark chocolate mocha, ceramic cup, cocoa dusting, dark wood surface");
console.log("  - Americano: Black americano, white porcelain cup, steam wisps, minimalist");
console.log("  - Cold Brew: Pitch-dark cold brew, ice sphere, condensation, tall glass");
console.log("  - Tonic: Espresso tonic, rocks glass, bubbles, lemon peel, backlit");
