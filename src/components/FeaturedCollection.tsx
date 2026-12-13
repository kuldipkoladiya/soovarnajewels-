"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useSiteVisuals } from "@/context/SiteVisualsContext";

export default function FeaturedCollection() {
  const { visuals } = useSiteVisuals();
  const [videoError, setVideoError] = useState(true);

  return (
    <section className="bg-[#F8F7F4] pt-8 pb-4 md:pt-12 md:pb-6 px-6">
      <div className="max-w-[1200px] mx-auto text-center space-y-6">
        <div className="space-y-3">
          <p className="text-[10px] tracking-[0.3em] text-[#77736D] uppercase">FEATURED COLLECTION</p>
          <h2 className="font-serif text-3xl md:text-5xl tracking-[0.1em] font-light text-neutral-900">
            {visuals.featuredCollectionTitle || "THE VOYAGE COLLECTION"}
          </h2>
          <p className="text-xs md:text-sm tracking-wider text-[#77736D] max-w-md mx-auto font-light">
            {visuals.featuredCollectionSubtitle || "A study in movement, form and light."}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full aspect-[16/10] max-h-[70vh] mx-auto overflow-hidden bg-neutral-100"
        >
          <img
            src={visuals.featuredCollectionImage || "/THE VOYAGE COLLECTION.jpg"}
            alt="Featured Collection showcase"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div>
          <a
            href="/collections/all-jewelry"
            className="inline-block relative text-[10px] md:text-xs tracking-[0.2em] text-neutral-900 uppercase py-2 group font-semibold"
          >
            DISCOVER
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-neutral-900 transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100" />
          </a>
        </div>
      </div>
    </section>
  );
}
