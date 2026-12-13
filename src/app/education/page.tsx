"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Award, BookOpen, CheckCircle2, Sparkles, Diamond, Eye, ShieldCheck, ArrowRight, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function EducationCenterPage() {
  const [active4CTab, setActive4CTab] = useState<"cut" | "color" | "clarity" | "carat">("cut");

  const FOUR_CS = {
    cut: {
      title: "HANDCRAFTED DETAILING & FINISH",
      subtitle: "Artisan Polish & Setting",
      description: "Every Soovarna handcrafted piece is shaped, smoothed, and stone-set by hand so edges feel comfortable on the skin and reflect light evenly from every angle.",
      grades: [
        { name: "Antique & Matte Gold Tone", desc: "Rich heritage patina crafted for traditional bridal chokers, jhumkas, and kadas." },
        { name: "Mirror Rose & Rhodium Tone", desc: "Sleek, high-shine contemporary plating designed for modern statement pieces." },
        { name: "Oxidised Artisan Finish", desc: "Hand-darkened silver-tone detailing that brings out intricate floral engravings." },
      ],
      tip: "Store each piece individually in a soft dry pouch after wear to keep its surface sheen fresh for years.",
    },
    color: {
      title: "POLKI, KUNDAN & PEARL ACCENTS",
      subtitle: "Curated Stone Craft",
      description: "We select luminous faux pearls, uncut polki stones, and hand-painted meenakari accents to pair effortlessly with festive and everyday outfits.",
      grades: [
        { name: "Royal Polki & Kundan", desc: "Foil-backed stones hand-set for grand bridal and festive brilliance." },
        { name: "Luminous Pearl Drops", desc: "Smooth, creamy pearl accents that add classic grace to earrings and chokers." },
        { name: "Crystal & CZ Pavé", desc: "Fine precision-cut stones delivering bright sparkle for evening wear." },
      ],
      tip: "Apply perfume, hairspray, and lotions before putting on your jewelry to preserve stone luster.",
    },
    clarity: {
      title: "SKIN-FRIENDLY & ANTI-TARNISH CARE",
      subtitle: "Comfort & Longevity",
      description: "Our handcrafted jewelry uses nickel-free, lead-free base alloys sealed with a protective anti-tarnish coat for comfortable extended wear.",
      grades: [
        { name: "Nickel-Free Comfort", desc: "Gentle on sensitive skin, suitable for all-day festive and daily wear." },
        { name: "Protective Lacquer Seal", desc: "Shields micron plating from everyday air oxidation and dullness." },
        { name: "Featherweight Balance", desc: "Engineered so statement earrings and bridal collars feel light and balanced." },
      ],
      tip: "Gently wipe your jewelry with a soft dry microfiber cloth after each wear before storing.",
    },
    carat: {
      title: "STYLING PROPORTIONS & FIT",
      subtitle: "Choosing the Right Silhouette",
      description: "From delicate everyday studs to layered bridal necklaces, choosing the right scale brings your whole outfit into harmony.",
      grades: [
        { name: "Everyday Minimal", desc: "Lightweight hoops, stackable bands, and slender chains for daily elegance." },
        { name: "Festive Statement", desc: "Medium chandbalis, cuffs, and pendant sets for celebrations and dinners." },
        { name: "Grand Bridal", desc: "Layered polki chokers, matha patti, and matching jhumkas for weddings." },
      ],
      tip: "Pair a bold statement choker with delicate studs, or let long drop earrings shine with a bare neckline.",
    },
  };

  const COMPARISON_ROWS = [
    { factor: "Surface Finish", lab: "Multi-layer micron plating", mined: "Single-coat basic finish", verdict: "Lasting Shine" },
    { factor: "Skin Comfort", lab: "Nickel-free & hypoallergenic", mined: "Often harsh raw alloys", verdict: "Sensitive-Skin Safe" },
    { factor: "Weight Balance", lab: "Featherweight ergonomic build", mined: "Heavy rigid castings", verdict: "All-Day Comfort" },
    { factor: "Stone Setting", lab: "Hand-checked prong & kundan set", mined: "Loose glued settings", verdict: "Secure Hold" },
    { factor: "Packaging", lab: "Cushioned pouch & protective box", mined: "Basic plastic sleeve", verdict: "Ready to Gift & Store" },
  ];

  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
      
      {/* 1. HERO HEADER */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-16 text-center space-y-4">
        <div className="flex items-center justify-center space-x-2 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#77736D] mb-2">
          <Link href="/" className="hover:text-black transition-colors">ATELIER</Link>
          <span>/</span>
          <span className="text-black font-medium">CRAFT &amp; CARE GUIDE</span>
        </div>

        <p className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-[#77736D]">
          ATELIER CRAFT &amp; LONGEVITY
        </p>
        <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.05em] uppercase text-neutral-900 max-w-4xl mx-auto">
          THE ART &amp; CARE OF HANDCRAFTED JEWELRY
        </h1>
        <p className="text-xs md:text-sm text-[#77736D] font-light max-w-2xl mx-auto leading-relaxed">
          Explore our finishing standards, stone artistry, plating care tips, and ring sizing guide so every piece stays radiant.
        </p>
      </section>

      {/* 2. THE INTERACTIVE 4Cs MASTERCLASS */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-24">
        <div className="bg-white border border-black/[0.08] p-8 md:p-14">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-black/[0.08] gap-4">
            <div>
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">PILLARS OF ARTISANRY</p>
              <h2 className="font-serif text-2xl md:text-4xl font-light text-neutral-900 uppercase">
                CRAFT, FINISH &amp; STYLING
              </h2>
            </div>

            {/* Guide Tabs */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {([
                { id: "cut", label: "FINISH" },
                { id: "color", label: "STONES" },
                { id: "clarity", label: "CARE" },
                { id: "carat", label: "STYLING" },
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActive4CTab(tab.id)}
                  className={`px-5 py-2.5 text-xs tracking-[0.2em] uppercase font-semibold transition-all ${
                    active4CTab === tab.id
                      ? "bg-[#111111] text-white shadow-xs"
                      : "bg-[#F8F7F4] text-[#77736D] hover:text-black"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Active 4C Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] tracking-[0.25em] uppercase text-amber-700 font-semibold">
                  {FOUR_CS[active4CTab].subtitle}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-light text-neutral-900">
                  {FOUR_CS[active4CTab].title}
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 font-light leading-relaxed">
                  {FOUR_CS[active4CTab].description}
                </p>
              </div>

              {/* Expert tip callout */}
              <div className="bg-[#F8F7F4] border-l-2 border-neutral-950 p-5 space-y-1">
                <p className="text-[9px] tracking-[0.2em] uppercase font-semibold text-neutral-900">ATELIER CARE TIP</p>
                <p className="text-xs text-[#77736D] font-light leading-relaxed">
                  {FOUR_CS[active4CTab].tip}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium">GRADING SCALE & BREAKDOWN</p>
              <div className="space-y-3">
                {FOUR_CS[active4CTab].grades.map((g, idx) => (
                  <div key={idx} className="p-4 bg-[#F8F7F4] border border-black/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-serif text-base text-neutral-900 font-medium">{g.name}</h4>
                      {idx === 0 && (
                        <span className="text-[8px] tracking-[0.2em] uppercase bg-[#111111] text-white px-2 py-0.5 font-medium">
                          SOOVARNA STANDARD
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#77736D] font-light leading-relaxed">{g.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. LAB-GROWN VS MINED COMPARISON MATRIX */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-24">
        <div className="text-center space-y-2 mb-12">
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">QUALITY DIFFERENCE</p>
          <h2 className="font-serif text-2xl md:text-4xl font-light text-neutral-900 uppercase">
            SOOVARNA HANDCRAFTED VS. ORDINARY IMITATION
          </h2>
          <p className="text-xs text-[#77736D] font-light max-w-xl mx-auto">
            See why our hand-finished micron-plated jewelry looks richer, feels lighter, and lasts longer.
          </p>
        </div>

        <div className="bg-white border border-black/[0.08] overflow-x-auto shadow-xs">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#111111] text-white text-[9px] tracking-[0.25em] uppercase font-medium">
                <th className="py-4 px-6">Criteria / Property</th>
                <th className="py-4 px-6 text-amber-200">Soovarna Handcrafted</th>
                <th className="py-4 px-6">Mass-Market Pieces</th>
                <th className="py-4 px-6">Atelier Advantage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] font-light text-neutral-700">
              {COMPARISON_ROWS.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#F8F7F4] transition-colors">
                  <td className="py-4 px-6 font-medium text-neutral-900">{row.factor}</td>
                  <td className="py-4 px-6 text-neutral-900 font-medium">{row.lab}</td>
                  <td className="py-4 px-6 text-[#77736D]">{row.mined}</td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 text-[10px] tracking-wider uppercase font-semibold text-emerald-800 bg-emerald-50 px-2 py-1 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      {row.verdict}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. RING SIZING HELPER & WHATSAPP SIZER */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="bg-[#111111] text-white p-10 md:p-16 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[9px] tracking-[0.3em] uppercase text-amber-200">PRECISION SIZING CONSULTANT</p>
            <h2 className="font-serif text-2xl md:text-4xl font-light uppercase tracking-wide">
              HOW TO DETERMINE YOUR EXACT RING SIZE
            </h2>
            <div className="space-y-3 text-xs text-white/70 font-light leading-relaxed">
              <p>• <strong>Evening Measurement:</strong> Fingers swell slightly throughout the day. Always measure your finger in the evening for the most comfortable fit.</p>
              <p>• <strong>Knuckle Clearance:</strong> Make sure the sizing measurement slides gently over your knuckle without forcing.</p>
              <p>• <strong>Sizing Support:</strong> If you are unsure between two ring sizes, choose the larger size or reach out to our team for an adjustable fit option.</p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-[#111111] p-8 space-y-4 text-center">
            <BookOpen className="w-8 h-8 mx-auto text-neutral-800" />
            <h3 className="font-serif text-xl uppercase font-light">Need a Free Ring Sizer Kit?</h3>
            <p className="text-xs text-[#77736D] font-light leading-relaxed">
              Message our Surat concierge on WhatsApp and we will courier a complimentary physical multi-sizer ring belt directly to your address.
            </p>
            <a
              href="https://wa.me/919638470305?text=Hi! I would like to request a complimentary ring sizer kit to my address."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-[#111111] text-white py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold hover:bg-black transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-green-500" />
              <span>REQUEST SIZER KIT</span>
            </a>
          </div>

        </div>
      </section>

    </div>
  );
}
