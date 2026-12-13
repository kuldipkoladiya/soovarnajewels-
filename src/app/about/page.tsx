"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ShieldCheck, Heart, ArrowRight, Compass, Gem, Award, Flame } from "lucide-react";
import { motion } from "framer-motion";
import { useSiteVisuals } from "@/context/SiteVisualsContext";

export default function AboutPage() {
  const { visuals } = useSiteVisuals();
  const PILLARS = [
    {
      icon: Gem,
      title: "SURAT ARTISAN HERITAGE",
      subtitle: "THE CRAFTING CAPITAL",
      description: "Rooted in Surat's centuries-old jewelry craftsmanship, our creations are sculpted and finished by multi-generational artisans whose attention to detail defines every silhouette.",
    },
    {
      icon: Flame,
      title: "HANDCRAFTED PRECISION",
      subtitle: "THOUGHTFUL ARTISANRY",
      description: "From delicate kundan and polki settings to modern sculptural rings, every piece is hand-assembled and polished for effortless beauty without inflated luxury markups.",
    },
    {
      icon: Compass,
      title: "SKIN-FRIENDLY FINISHING",
      subtitle: "MICRON-LEVEL PLATING",
      description: "Our pieces feature multi-layered tarnish-resistant micron plating in antique gold, rose, and rhodium tones, crafted in nickel-free, hypoallergenic compositions.",
    },
    {
      icon: Award,
      title: "FEATHERWEIGHT COMFORT",
      subtitle: "ALL-DAY WEARABILITY",
      description: "Whether worn for a grand wedding celebration or an everyday outing, every necklace, cuff, and pair of earrings is balanced for comfortable all-day wear.",
    },
  ];

  const ATELIER_STEPS = [
    { num: "01", step: "SKETCH & DESIGN", text: "Each collection begins with hand-drawn bridal and contemporary motifs inspired by Indian heritage." },
    { num: "02", step: "HANDCRAFTED SHAPING", text: "Surat artisans cast and shape every base frame with clean proportions and balanced weight." },
    { num: "03", step: "MICRON PLATING", text: "Multi-layer antique gold, rose, or rhodium plating sealed for lasting luster and tarnish resistance." },
    { num: "04", step: "STONE SETTING & CARE", text: "Every kundan, polki, and pearl accent is hand-set, polished, and cushioned for pan-India dispatch." },
  ];

  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
      
      {/* 1. EDITORIAL HERO STATEMENT */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-20 text-center">
        <div className="flex items-center justify-center space-x-2 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#77736D] mb-4">
          <Link href="/" className="hover:text-black transition-colors">ATELIER</Link>
          <span>/</span>
          <span className="text-black font-medium">OUR STORY & HERITAGE</span>
        </div>

        <p className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-[#77736D] mb-2">
          THE HOUSE OF SOOVARNA
        </p>
        <h1 className="font-serif text-3xl md:text-5xl lg:text-7xl font-light tracking-[0.05em] uppercase text-neutral-900 max-w-4xl mx-auto leading-tight">
          WHERE HERITAGE MEETS HANDCRAFTED ARTISTRY
        </h1>
        <p className="text-xs md:text-base text-[#77736D] font-light max-w-2xl mx-auto leading-relaxed mt-4">
          Rooted in Surat, India. We are redefining accessible luxury by uniting time-honored Indian handcraft with modern, tarnish-resistant statement jewelry.
        </p>
      </section>

      {/* 2. FULL-BLEED EDITORIAL IMAGE & QUOTE */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-24">
        <div className="relative h-[400px] md:h-[580px] w-full overflow-hidden bg-[#111111] border border-black/[0.08]">
          <img
            src={visuals.aboutHeroImage || "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1800&auto=format&fit=crop&q=85"}
            alt="Master Jeweler crafting custom ring in Surat"
            className="w-full h-full object-cover opacity-75 scale-105 transition-transform duration-[3000ms] hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/30 to-transparent" />
          
          <div className="absolute inset-x-0 bottom-0 p-8 md:p-16 text-white max-w-3xl">
            <p className="text-[9px] tracking-[0.3em] uppercase text-amber-200 font-light mb-2">SURAT ATELIER PHILOSOPHY</p>
            <blockquote className="font-serif text-2xl md:text-4xl font-light leading-snug">
              &ldquo;We don&apos;t just craft jewelry—we shape stories in light and detail. Every creation honors the artisan&apos;s hands and timeless beauty.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. SPLIT NARRATIVE: SURAT & CONSCIOUS LUXURY */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <div className="space-y-6">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#77736D]">ATELIER ORIGINS</p>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-neutral-900 uppercase leading-tight">
              THE SURAT CRAFTSMANSHIP PROMISE
            </h2>
            <div className="space-y-4 text-xs md:text-sm text-neutral-700 font-light leading-relaxed">
              <p>
                Surat has long been celebrated as a vibrant heart of Indian jewelry artistry. For generations, artisans here have passed down techniques of delicate stone setting, meenakari detailing, and radiant hand-polishing.
              </p>
              <p>
                By positioning our design studio directly in Surat, Soovarna Jewels works side-by-side with master craftsmen. Every necklace, ring, bracelet, and earring undergoes careful hand-finishing, plating inspection, and mirror buffing.
              </p>
              <p>
                There are no unnecessary retail markups—just thoughtful handcrafted jewelry, direct from the artisan&apos;s bench to your collection.
              </p>
            </div>

            <div className="pt-4 flex items-center gap-6 text-xs text-neutral-900 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#111111] rounded-full" />
                <span>Hand-Finished Craft</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#111111] rounded-full" />
                <span>Generational Artisans</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#111111] rounded-full" />
                <span>Skin-Friendly Plating</span>
              </div>
            </div>
          </div>

          <div className="relative aspect-[4/5] bg-[#EAE8E3] border border-black/[0.08] overflow-hidden">
            <img
              src={visuals.aboutStoryImage || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1000&auto=format&fit=crop&q=85"}
              alt="Fine diamond jewelry craft"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-6 border border-black/[0.06] space-y-1">
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#77736D]">DIRECT ATELIER ACCESS</p>
              <p className="font-serif text-base text-neutral-900">Surat Workshop, Gujarat, India</p>
              <p className="text-xs text-[#77736D] font-light">Custom CAD renderings dispatched to clients within 48 hours.</p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. THE 4 PILLARS OF SOOVARNA */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-24">
        <div className="text-center space-y-2 mb-14">
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">OUR FOUNDATIONAL CODE</p>
          <h2 className="font-serif text-2xl md:text-4xl font-light text-neutral-900 uppercase">
            THE FOUR PILLARS OF SOOVARNA
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                key={p.title}
                className="bg-white border border-black/[0.08] p-8 flex flex-col justify-between space-y-6 group hover:border-black transition-colors"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-[#F8F7F4] border border-black/[0.06] flex items-center justify-center text-neutral-900 group-hover:bg-[#111111] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5 stroke-[1.25]" />
                  </div>
                  <p className="text-[9px] tracking-[0.25em] uppercase text-[#77736D] font-medium">
                    {p.subtitle}
                  </p>
                  <h3 className="font-serif text-lg font-light text-neutral-900 leading-snug">
                    {p.title}
                  </h3>
                </div>

                <p className="text-xs text-neutral-600 font-light leading-relaxed">
                  {p.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. STEP-BY-STEP ATELIER TIMELINE */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-24">
        <div className="bg-[#111111] text-white p-10 md:p-16 border border-white/10 space-y-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <p className="text-[9px] tracking-[0.3em] uppercase text-amber-200/90">FROM REACTOR TO HEIRLOOM</p>
            <h2 className="font-serif text-2xl md:text-4xl font-light uppercase tracking-wide">
              THE ATELIER CREATION PROCESS
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {ATELIER_STEPS.map((step) => (
              <div key={step.num} className="pt-6 sm:pt-0 sm:px-6 first:px-0 space-y-3">
                <span className="font-serif text-3xl text-amber-200/80 font-light">{step.num}</span>
                <h4 className="font-serif text-base tracking-wider uppercase">{step.step}</h4>
                <p className="text-xs text-white/60 font-light leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FOUNDER SIGNATURE & BESPOKE CTA */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="bg-white border border-black/[0.08] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="space-y-4 max-w-2xl text-center md:text-left">
            <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">DIRECT CLIENT COMMISSION</p>
            <h3 className="font-serif text-2xl md:text-4xl font-light text-neutral-900 uppercase">
              EXPERIENCE A PRIVATE ATELIER CONSULTATION
            </h3>
            <p className="text-xs md:text-sm text-[#77736D] font-light leading-relaxed">
              Whether you are styling a bridal suite or looking for custom handcrafted designs, our Surat atelier team is available for private consultations and personalized recommendations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/contact"
              className="bg-[#111111] text-white px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold hover:bg-black transition-colors text-center"
            >
              SCHEDULE CONSULTATION
            </Link>
            <Link
              href="/collections/all-jewelry"
              className="border border-black/[0.15] text-[#111111] hover:bg-black/[0.03] px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold transition-colors text-center"
            >
              VIEW ATELIER PIECES
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
