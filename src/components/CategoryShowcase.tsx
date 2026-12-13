"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSiteVisuals } from "@/context/SiteVisualsContext";

export default function CategoryShowcase() {
  const { visuals } = useSiteVisuals();

  const categories = [
    {
      title: "STATEMENT RINGS",
      href: "/collections/rings",
      image: visuals.categoryRingsImage || "/ENGAGEMENT RINGS.jpg",
    },
    {
      title: "ARTISAN EARRINGS",
      href: "/collections/earrings",
      image: visuals.categoryEarringsImage || "/DIAMOND EARRINGS.jpg",
    },
  ];

  return (
    <section id="category-showcase" className="w-full bg-[#F8F7F4] py-1">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-2">
        {categories.map((cat, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: idx * 0.15 }}
            key={cat.title}
            className="relative h-[60vh] md:h-[80vh] overflow-hidden group"
          >
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-104"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-500" />
            <div className="absolute bottom-12 inset-x-0 text-center text-white px-4">
              <h3 className="font-serif text-xl md:text-2xl tracking-[0.15em] font-light mb-3">
                {cat.title}
              </h3>
              <a
                href={cat.href}
                className="inline-block text-[10px] tracking-[0.2em] font-medium uppercase border-b border-white pb-1 hover:border-transparent transition-colors duration-300"
              >
                SHOP NOW
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
