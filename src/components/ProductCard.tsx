"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/data/jewelryData";
import { useCart } from "@/context/CartContext";
import { Star, Heart } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  idx: number;
}

export default function ProductCard({ product, idx }: ProductCardProps) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const isWishlisted = wishlist.includes(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      product,
      quantity: 1,
      selectedMetal: (product.metals && product.metals[0]) || "Antique Gold Finish",
      selectedCarat: (product.carats && product.carats[0]) || "Standard",
      selectedSize: "Standard",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: idx * 0.06 }}
      className="group relative flex flex-col bg-[#F8F7F4] overflow-hidden"
    >
      {/* Product Image Area */}
      <div className="aspect-[4/5] relative overflow-hidden bg-neutral-100" data-cursor="VIEW">
        <Link href={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.images?.[0] || "/editorial_left.jpg"}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-104"
          />
        </Link>

        {/* Favorite Icon */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-4 right-4 p-2 bg-[#F8F7F4]/80 backdrop-blur-xs rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#F8F7F4]"
          aria-label="Add to wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-900"}`} />
        </button>

        {/* Quick Add Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black/20 to-transparent">
          <button
            onClick={handleQuickAdd}
            className="w-full bg-[#F8F7F4] text-neutral-900 py-2.5 text-[9px] tracking-[0.2em] font-semibold uppercase hover:bg-neutral-900 hover:text-white transition-colors duration-300"
          >
            QUICK ADD
          </button>
        </div>
      </div>

      {/* Info details */}
      <div className="pt-4 pb-2 space-y-1.5 flex flex-col items-start text-left">
        <span className="text-[9px] tracking-[0.25em] text-[#77736D] uppercase">
          {product.category}
        </span>
        <Link href={`/products/${product.id}`} className="block group-hover:underline">
          <h4 className="font-serif text-sm tracking-wide text-neutral-900 font-light truncate w-full max-w-[280px]">
            {product.name}
          </h4>
        </Link>
        <div className="flex items-center justify-between w-full">
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-medium text-neutral-900">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span className="text-[11px] text-[#77736D] line-through font-light">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
                <span className="text-[9px] tracking-wider uppercase font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5">
                  {product.discountPercent ||
                    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}
                  % OFF
                </span>
              </>
            )}
          </div>
          <div className="flex items-center space-x-1 text-neutral-400">
            <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
            <span className="text-[9px] tracking-wider text-neutral-500">
              {product.rating}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
