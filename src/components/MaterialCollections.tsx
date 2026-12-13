"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Shield, Gem } from "lucide-react";
import { useSiteVisuals } from "@/context/SiteVisualsContext";

export default function MaterialCollections() {
  const { visuals } = useSiteVisuals();

  const materials = [
    {
      id: "handcrafted",
      title: visuals.materialGoldTitle || "HANDCRAFTED JEWELRY",
      subtitle: visuals.materialGoldSubtitle || "Artisan Hand-Finished",
      description:
        "Meticulously hand-finished jewelry crafted in Surat with rich micron plating, luminous pearl accents, and lasting radiance.",
      image: visuals.materialGoldImage || "/editorial_left.jpg",
      href: "/collections/handcrafted",
      icon: Gem,
      badge: "Atelier Handcraft",
    },
    {
      id: "statement",
      title: visuals.materialSilverTitle || "EVERYDAY STATEMENT",
      subtitle: visuals.materialSilverSubtitle || "Tarnish-Resistant Finish",
      description:
        "Featherweight sculptural rings, cuffs, and drop earrings engineered for effortless daily wear and modern elegance.",
      image: visuals.materialSilverImage || "/earrings_product.jpg",
      href: "/collections/statement",
      icon: Sparkles,
      badge: "Everyday Elegance",
    },
    {
      id: "bridal",
      title: visuals.materialImitationTitle || "BRIDAL & POLKI",
      subtitle: visuals.materialImitationSubtitle || "Royal Kundan & Heritage",
      description:
        "Exquisite bridal chokers, uncut polki suites, and heritage festive silhouettes crafted with intricate micro-detailing.",
      image: visuals.materialImitationImage || "/001.jpg",
      href: "/collections/bridal",
      icon: Shield,
      badge: "Bridal Couture",
    },
  ];

  return (
    <section className="bg-[#F8F7F4] py-12 md:py-16 px-6 md:px-12 border-t border-black/[0.04]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <div className="text-center space-y-3 mb-10 md:mb-12">
          <p className="text-[10px] tracking-[0.3em] text-[#77736D] uppercase">
            ATELIER SPECIALIZATION
          </p>
          <h2 className="font-serif text-2xl md:text-4xl text-neutral-900 font-light tracking-wide">
            HANDCRAFTED ARTISAN COLLECTIONS
          </h2>
          <p className="text-xs md:text-sm tracking-wider text-[#77736D] max-w-xl mx-auto font-light leading-relaxed">
            From intricate bridal polki suites to lightweight everyday statements, discover handcrafted jewelry made for every occasion.
          </p>
        </div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {materials.map((mat, idx) => {
            const Icon = mat.icon;
            return (
              <motion.a
                key={mat.id}
                href={mat.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: idx * 0.12 }}
                className="group block relative bg-white border border-black/[0.06] overflow-hidden shadow-2xs hover:shadow-md transition-all duration-500"
              >
                {/* Image Container */}
                <div className="aspect-[4/4] overflow-hidden bg-neutral-100 relative">
                  <img
                    src={mat.image}
                    alt={mat.title}
                    className="w-full h-full object-cover transition-transform duration-[1000ms] group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs px-3 py-1 text-[9px] tracking-[0.2em] uppercase font-medium text-neutral-900 border border-black/5">
                    {mat.badge}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 space-y-3">
                  <div className="flex items-center gap-2 text-[#77736D]">
                    <Icon className="w-3.5 h-3.5 text-neutral-700" />
                    <span className="text-[10px] tracking-[0.25em] uppercase font-medium">
                      {mat.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg md:text-xl text-neutral-900 font-normal tracking-wide group-hover:text-neutral-600 transition-colors">
                    {mat.title}
                  </h3>

                  <p className="text-xs text-[#77736D] font-light leading-relaxed">
                    {mat.description}
                  </p>

                  <div className="pt-3 flex items-center gap-2 text-[10px] tracking-[0.2em] font-semibold text-neutral-900 uppercase">
                    <span>EXPLORE COLLECTION</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
