"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSiteVisuals } from "@/context/SiteVisualsContext";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [videoError, setVideoError] = useState(true);
  const { visuals } = useSiteVisuals();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0px", "-40px"]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[85vh] md:h-[95vh] overflow-hidden bg-[#F8F7F4] flex items-center justify-center"
    >
      {/* Background Media Container */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 w-full h-full"
      >
        {!videoError && visuals.heroVideo ? (
          <video
            src={visuals.heroVideo}
            poster={visuals.heroImage}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={visuals.heroImage || "/hero2.png"}
            alt="Luxury campaign editorial model wearing custom jewelry"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>

      {/* Floating Content */}
      <div className="relative z-10 max-w-5xl w-full text-center px-6">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <p className="text-[10px] md:text-xs tracking-[0.35em] text-white uppercase font-light">
            {visuals.heroTagline || "THE ART OF FINE JEWELRY"}
          </p>
          <h2 className="font-serif text-5xl md:text-8xl text-white font-extralight tracking-widest leading-none">
            {visuals.heroHeadingLine1 || "TIMELESS"}
            <br />
            {visuals.heroHeadingLine2 || "ELEGANCE"}
          </h2>
          <div className="pt-8">
            <a
              href="#category-showcase"
              className="inline-block relative text-[10px] md:text-xs tracking-[0.2em] text-white uppercase py-2 group"
            >
              {visuals.heroButtonText || "DISCOVER COLLECTION"}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transition-transform duration-500 origin-left scale-x-0 group-hover:scale-x-100" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
