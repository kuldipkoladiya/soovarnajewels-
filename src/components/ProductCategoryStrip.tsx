"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductCategoryStrip() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const categories = [
    { name: "RINGS", image: "/ring_product.jpg", modelImage: "/ring_model.jpg", href: "/collections/rings" },
    { name: "BRACELETS", image: "/bracelet_product.jpg", modelImage: "/bracelet_model.jpg", href: "/collections/bracelets" },
    { name: "EARRINGS", image: "/earrings_product.jpg", modelImage: "/earrings_model.jpg", href: "/collections/earrings" },
    { name: "NECKLACES", image: "/necklace_product.jpg", modelImage: "/necklace_model.jpg", href: "/collections/necklaces" },
    { name: "WATCHES", image: "/watch_product.jpg", modelImage: "/watch_model.jpg", href: "/collections/watches" },
    { name: "FINE JEWELRY", image: "/fine_jewelry_product.jpg", modelImage: "/fine_jewelry_model.jpg", href: "/collections/fine-jewelry" },
  ];

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = 320;
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Mouse Drag to Slide support
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeftState(sliderRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    sliderRef.current.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  return (
    <section className="bg-[#F8F7F4] py-10 md:py-14 border-t border-black/[0.04] relative">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Horizontal Slider container */}
        <div
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className={`flex overflow-x-auto no-scrollbar gap-8 pb-4 scroll-smooth ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((cat, idx) => (
            <motion.a
              href={cat.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: idx * 0.08 }}
              key={cat.name}
              className="flex-shrink-0 w-[240px] md:w-[280px] group cursor-pointer block select-none"
            >
              <div className="aspect-[4/5] overflow-hidden bg-neutral-100 relative pointer-events-none">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover absolute inset-0 transition-opacity duration-700 ease-in-out group-hover:opacity-0"
                />
                <img
                  src={cat.modelImage}
                  alt={`${cat.name} on model`}
                  className="w-full h-full object-cover absolute inset-0 transition-all duration-700 ease-in-out opacity-0 scale-105 group-hover:opacity-100 group-hover:scale-100"
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11px] tracking-[0.2em] font-medium text-neutral-900">
                  {cat.name}
                </span>
                <span className="opacity-0 translate-x-[-8px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-900" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Small Navigation Arrows in bottom corner */}
        <div className="mt-8 flex items-center justify-end gap-3">
          <button
            onClick={() => scroll("left")}
            aria-label="Previous Category"
            className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center text-neutral-800 hover:border-black hover:bg-neutral-900 hover:text-white transition-all duration-300 active:scale-95 shadow-2xs"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Next Category"
            className="w-9 h-9 rounded-full border border-black/20 flex items-center justify-center text-neutral-800 hover:border-black hover:bg-neutral-900 hover:text-white transition-all duration-300 active:scale-95 shadow-2xs"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
