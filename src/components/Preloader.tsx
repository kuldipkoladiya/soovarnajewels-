"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 bg-[#F8F7F4] z-[99999] flex flex-col items-center justify-center overflow-hidden px-6"
        >
          {/* Subtle ambient champagne-gold radial glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 0.65, 0.45], scale: [0.8, 1.05, 1] }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="pointer-events-none absolute w-[420px] h-[220px] rounded-full bg-gradient-to-r from-amber-200/35 via-amber-100/20 to-amber-300/30 blur-3xl"
          />

          <div className="relative flex flex-col items-center">
            {/* Animated Logo Reveal + Metallic Shimmer Sweep */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.92, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative select-none"
            >
              <img
                src="/soovarna-logo.png"
                alt="Soovarna Jewels"
                className="h-16 sm:h-20 md:h-24 w-auto object-contain block"
              />

              {/* Shimmer sweep masked strictly to the logo silhouette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  WebkitMaskImage: "url('/soovarna-logo.png')",
                  maskImage: "url('/soovarna-logo.png')",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                }}
              >
                <motion.div
                  initial={{ x: "-120%" }}
                  animate={{ x: "140%" }}
                  transition={{
                    duration: 1.15,
                    delay: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-amber-300/85 to-transparent -skew-x-12"
                />
              </div>
            </motion.div>

            {/* Expanding luxury hairline */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="w-36 sm:w-44 h-[1px] bg-gradient-to-r from-transparent via-amber-700/50 to-transparent mt-5 origin-center"
            />

            {/* Atelier Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 6, letterSpacing: "0.25em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.42em" }}
              transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
              className="text-[9px] sm:text-[10px] text-[#77736D] uppercase mt-3 font-light"
            >
              ATELIER FINE JEWELRY
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
