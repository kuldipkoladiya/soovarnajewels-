"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useSiteVisuals } from "@/context/SiteVisualsContext";

export default function FullWidthLook() {
  const { visuals } = useSiteVisuals();
  const [videoError, setVideoError] = useState(true);

  return (
    <section className="bg-[#F8F7F4] py-8 md:py-12 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto relative overflow-hidden bg-neutral-100 aspect-[16/8] md:aspect-[16/7]">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full"
        >
          {!videoError ? (
            <video
              src="/videos/look-jewelry.mp4"
              poster={visuals.fullWidthLookImage || "/THE BEAUTY OF SIMPLICITY.jpg"}
              autoPlay
              loop
              muted
              playsInline
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={visuals.fullWidthLookImage || "/THE BEAUTY OF SIMPLICITY.jpg"}
              alt="Delicate fine jewelry pendant detail"
              className="w-full h-full object-cover"
            />
          )}
        </motion.div>

        {/* Overlay copy */}
        <div className="absolute inset-0 bg-black/15 flex flex-col justify-end p-8 md:p-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-white text-left max-w-md space-y-2"
          >
            <p className="text-[10px] tracking-[0.3em] uppercase font-light text-white/80">
              A NEW ICON
            </p>
            <h4 className="font-serif text-2xl md:text-4xl tracking-wide font-light text-white">
              {visuals.fullWidthLookTitle || "THE BEAUTY OF SIMPLICITY"}
            </h4>
            <p className="text-xs md:text-sm text-white/90 font-light tracking-wide leading-relaxed">
              {visuals.fullWidthLookSubtitle || "A continuous flow of pure radiance."}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
