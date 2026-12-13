"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Gem, Shield } from "lucide-react";
import { BRAND_CONFIG } from "@/data/jewelryData";
import { motion } from "framer-motion";

const EDITORIAL_COLLECTIONS = [
  {
    title: "HANDCRAFTED JEWELRY",
    subtitle: "ARTISAN HAND-FINISHED",
    slug: "handcrafted",
    image: "/editorial_left.jpg",
    description: "Meticulously hand-finished jewelry crafted in Surat with rich micron plating and timeless artisanal luster.",
  },
  {
    title: "EVERYDAY STATEMENT",
    subtitle: "TARNISH-RESISTANT FINISH",
    slug: "statement",
    image: "/earrings_product.jpg",
    description: "Featherweight sculptural rings, cuffs, and drop earrings engineered for effortless daily elegance.",
  },
  {
    title: "BRIDAL & POLKI",
    subtitle: "ROYAL KUNDAN & HERITAGE",
    slug: "bridal",
    image: "/001.jpg",
    description: "Exquisite bridal chokers, uncut polki suites, and heritage festive jewelry with intricate hand-crafted detailing.",
  },
  {
    title: "STATEMENT RINGS",
    subtitle: "SCULPTURAL ELEGANCE",
    slug: "rings",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&auto=format&fit=crop&q=85",
    description: "Sculptural artisan rings and classic stackable bands finished in rich antique and rose tones.",
  },
  {
    title: "ARTISAN BRACELETS",
    subtitle: "FLUID GRACE",
    slug: "bracelets",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&auto=format&fit=crop&q=85",
    description: "Delicate cuffs and hand-strung bracelets designed to drape effortlessly on the wrist.",
  },
  {
    title: "EARRINGS & DROP STUDS",
    subtitle: "SCULPTED GLOW",
    slug: "earrings",
    image: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=1200&auto=format&fit=crop&q=85",
    description: "Luminous pearl drops, festive jhumkas, and minimalist studs framing every silhouette.",
  },
  {
    title: "NECKLACES & CHOKERS",
    subtitle: "PURE RADIANCE",
    slug: "necklaces",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&auto=format&fit=crop&q=85",
    description: "Layered cascades, bridal chokers, and delicate pendants catching every gentle movement.",
  },
  {
    title: "COMPLETE ATELIER ARCHIVE",
    subtitle: "THE FULL COLLECTION",
    slug: "all-jewelry",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&auto=format&fit=crop&q=85",
    description: "Explore the comprehensive catalog of handcrafted artisan jewelry from our Surat studio.",
  },
];

export default function CollectionsIndexPage() {
  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
      
      {/* 1. Header Hero */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-16 text-center space-y-4">
        <div className="flex items-center justify-center space-x-2 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#77736D] mb-2">
          <Link href="/" className="hover:text-black transition-colors">ATELIER</Link>
          <span>/</span>
          <span className="text-black font-medium">CURATED COLLECTIONS</span>
        </div>

        <p className="text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-[#77736D]">
          HANDCRAFTED • BRIDAL &amp; POLKI • EVERYDAY STATEMENT
        </p>
        <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.05em] uppercase text-neutral-900 max-w-4xl mx-auto">
          COLLECTIONS &amp; ARTISAN ARCHIVES
        </h1>
        <p className="text-xs md:text-sm text-[#77736D] font-light max-w-2xl mx-auto leading-relaxed">
          Explore our specialized craftsmanship across hand-finished statement jewelry, festive kundan sets, and royal bridal polki creations.
        </p>
      </section>

      {/* 2. Editorial Collections Grid */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {EDITORIAL_COLLECTIONS.map((col, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              key={col.slug}
              className="group relative bg-[#111111] overflow-hidden aspect-[4/5] flex flex-col justify-end p-8 md:p-10 border border-black/[0.06]"
            >
              {/* Background Image */}
              <img
                src={col.image}
                alt={col.title}
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-85 group-hover:scale-105 transition-all duration-[1500ms]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/40 to-transparent" />

              {/* Content */}
              <div className="relative z-10 text-white space-y-2.5">
                <p className="text-[9px] tracking-[0.3em] uppercase text-amber-200/90 font-light">
                  {col.subtitle}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl font-light tracking-wide">
                  {col.title}
                </h3>
                <p className="text-xs text-white/70 font-light leading-relaxed max-w-sm">
                  {col.description}
                </p>

                <div className="pt-4">
                  <Link
                    href={`/collections/${col.slug}`}
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase font-medium text-white border-b border-white/40 pb-1 group-hover:border-white transition-colors"
                  >
                    <span>EXPLORE COLLECTION</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Bespoke CTA */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mt-24">
        <div className="bg-white border border-black/[0.08] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left">
            <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D] font-medium">SURAT ATELIER SPECIALIZATION</p>
            <h2 className="font-serif text-2xl md:text-4xl font-light text-neutral-900">
              CUSTOM HANDCRAFTED &amp; BRIDAL COMMISSIONS
            </h2>
            <p className="text-xs md:text-sm text-[#77736D] font-light max-w-xl">
              From bespoke bridal chokers to custom festive sets, our Surat workshop crafts every piece with delicate hand-finishing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              href="/contact"
              className="bg-[#111111] text-white px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold hover:bg-black transition-colors text-center"
            >
              BOOK CONSULTATION
            </Link>
            <a
              href="https://wa.me/919638470305?text=Hi! I would like to inquire about handcrafted and bridal jewelry from Soovarna Jewels."
              target="_blank"
              rel="noopener noreferrer"
              className="border border-black/[0.15] text-[#111111] hover:bg-black/[0.03] px-8 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold transition-colors text-center"
            >
              WHATSAPP ATELIER
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
