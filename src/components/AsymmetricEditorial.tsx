"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSiteVisuals } from "@/context/SiteVisualsContext";

export default function AsymmetricEditorial() {
  const { visuals } = useSiteVisuals();

  return (
    <section className="bg-[#F8F7F4] py-10 md:py-14 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Left Column (stacked rings macro) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-3 aspect-[3/4] overflow-hidden bg-neutral-100 shadow-xs"
        >
          <img
            src={visuals.editorialLeftImage || "/editorial_left.jpg"}
            alt="Macro textured jewelry detail"
            className="w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-103"
          />
        </motion.div>

        {/* Center Column (model wearing jewelry) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="md:col-span-6 relative aspect-square md:aspect-[4/5] overflow-hidden bg-neutral-100 z-10 md:-translate-y-4 shadow-sm"
        >
          <img
            src={visuals.editorialCenterImage || "/login.jpg"}
            alt="Editorial model wearing fine jewelry"
            className="w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-103"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6 text-white text-left z-20">
            <p className="text-[10px] tracking-[0.2em] uppercase font-light">
              {visuals.editorialBadgeTitle || "THE ART OF"}
            </p>
            <p className="font-serif text-lg md:text-xl tracking-wider font-light">
              {visuals.editorialBadgeSubtitle || "GEOMETRY"}
            </p>
          </div>
        </motion.div>

        {/* Right Column (macro details) */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="md:col-span-3 aspect-[3/4] overflow-hidden bg-neutral-100 md:translate-y-6 shadow-xs"
        >
          <img
            src={visuals.editorialRightImage || "/necklace_product.jpg"}
            alt="Sculptural necklace detail"
            className="w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-103"
          />
        </motion.div>
      </div>
    </section>
  );
}
