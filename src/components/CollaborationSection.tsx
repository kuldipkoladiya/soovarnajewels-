"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSiteVisuals } from "@/context/SiteVisualsContext";

export default function CollaborationSection() {
  const { visuals } = useSiteVisuals();

  return (
    <section className="bg-[#F8F7F4] pt-2 pb-8 md:pt-4 md:pb-12 px-6 relative overflow-hidden">
      {/* Giant Background typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <h2 className="font-serif text-[12vw] md:text-[14vw] text-neutral-900/[0.02] tracking-[0.1em] uppercase font-light whitespace-nowrap">
          ATELIER SPECIAL
        </h2>
      </div>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left spacing or label on desktop */}
        <div className="lg:col-span-4 space-y-6 lg:pr-8">
          <p className="text-[10px] tracking-[0.3em] text-[#77736D] uppercase">
            EXCLUSIVE COLLABORATION
          </p>
          <h3 className="font-serif text-2xl md:text-4xl text-neutral-900 font-light leading-tight">
            {visuals.collaborationTitle || "SOOVARNA × BROOKE GREGSON"}
          </h3>
          <p className="text-xs md:text-sm tracking-wider text-[#77736D] leading-relaxed font-light">
            {visuals.collaborationSubtitle || "An organic union of master craftsmanship and cosmic design. Sculpted details featuring hand-chosen rough gemstones."}
          </p>
          <div className="pt-4">
            <a
              href="/collections/all-jewelry"
              className="inline-block relative text-[10px] md:text-xs tracking-[0.2em] text-neutral-900 uppercase py-2 group font-semibold"
            >
              DISCOVER
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-neutral-900 transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100" />
            </a>
          </div>
        </div>

        {/* Center / Right portrait */}
        <div className="lg:col-span-8 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[550px] aspect-[4/5] overflow-hidden bg-neutral-100"
          >
            <img
              src={visuals.collaborationImage || "/001.jpg"}
              alt="Model wearing jewelry from collaboration"
              className="w-full h-full object-cover transition-transform duration-[1200ms] hover:scale-103"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
