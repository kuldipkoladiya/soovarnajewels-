"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, Grid2X2, Grid3X3, LayoutGrid, Heart, ArrowRight, Sparkles, X } from "lucide-react";
import { CATEGORIES, BRAND_CONFIG, Product } from "@/data/jewelryData";
import { useCart } from "@/context/CartContext";
import { productApi } from "@/services/api";
import { motion } from "framer-motion";
import ComingSoonState from "@/components/ComingSoonState";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";

function CatalogContent() {
  const { toggleWishlist, wishlist } = useCart();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  const [productsList, setProductsList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedMaterial, setSelectedMaterial] = useState("all");
  const [selectedMetal, setSelectedMetal] = useState("all");
  const [sortBy, setSortBy] = useState("relevant");
  const [cols, setCols] = useState<2 | 3 | 4>(4);

  useEffect(() => {
    // Fetch live catalog directly from Backend REST API
    setLoading(true);
    productApi
      .getAll()
      .then((res) => {
        if (res && res.data) {
          setProductsList(res.data);
        }
      })
      .catch((err) => {
        console.warn("Catalog fetch error:", err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (urlQuery) {
      setSearchTerm(urlQuery);
    }
  }, [urlQuery]);

  const filteredProducts = useMemo(() => {
    let list = productsList;

    // Search query
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.materialCategory.toLowerCase().includes(q)
      );
    }

    // Material filter (Gold / Silver / Imitation)
    if (selectedMaterial !== "all") {
      list = list.filter((p) => p.materialCategory === selectedMaterial);
    }

    // Category filter
    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Metal filter
    if (selectedMetal !== "all") {
      list = list.filter((p) => p.metals.some((m) => m.toLowerCase().includes(selectedMetal.toLowerCase())));
    }

    // Sorting
    return [...list].sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [productsList, searchTerm, selectedMaterial, selectedCategory, selectedMetal, sortBy]);

  const materialsList = [
    { label: "ALL COLLECTIONS", value: "all" },
    { label: "HANDCRAFTED JEWELRY", value: "handcrafted" },
    { label: "BRIDAL & POLKI", value: "bridal" },
    { label: "EVERYDAY STATEMENT", value: "statement" },
  ];

  const categoriesList = ["all", "Rings", "Bracelets", "Earrings", "Necklaces"];

  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
      
      {/* 1. HEADER HERO */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mb-12 text-center space-y-3">
        <p className="text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-[#77736D]">
          SOOVARNA HANDCRAFTED JEWELRY CATALOG
        </p>
        <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.05em] uppercase text-neutral-900">
          ALL ATELIER CREATIONS
        </h1>
        <p className="text-xs md:text-sm text-[#77736D] font-light max-w-xl mx-auto leading-relaxed">
          Browse our curated catalog of handcrafted artisan jewelry, bridal polki suites, and everyday statement pieces.
        </p>
      </section>

      {/* 2. SEARCH & FILTER STRIP */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-10">
        <div className="bg-white border border-black/[0.08] p-5 md:px-8 space-y-4">
          
          {/* Top row: Search input & Category Tabs */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <input
                type="text"
                placeholder="SEARCH PIECES OR STONES..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#F8F7F4] border border-black/[0.08] py-2.5 pl-10 pr-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 tracking-wider uppercase focus:outline-none focus:border-neutral-900"
              />
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3.5 top-3.5" />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto">
              {categoriesList.map((cat) => {
                const isSel = selectedCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 text-[10px] tracking-[0.2em] uppercase font-medium transition-all whitespace-nowrap ${
                      isSel ? "bg-[#111111] text-white shadow-xs" : "bg-[#F8F7F4] text-neutral-600 hover:bg-neutral-200"
                    }`}
                  >
                    {cat === "all" ? "ALL JEWELRY" : cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Material Specialization Filter Row */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-black/[0.04]">
            <span className="text-[9px] tracking-[0.2em] uppercase text-[#77736D] font-semibold shrink-0 mr-2">
              COLLECTION STYLE:
            </span>
            {materialsList.map((mat) => {
              const isSel = selectedMaterial === mat.value;
              return (
                <button
                  key={mat.value}
                  onClick={() => setSelectedMaterial(mat.value)}
                  className={`px-3 py-1.5 text-[9px] tracking-[0.2em] uppercase font-medium transition-all whitespace-nowrap border ${
                    isSel
                      ? "bg-[#111111] text-white border-[#111111] shadow-xs"
                      : "bg-[#F8F7F4] text-neutral-700 hover:border-black/30 border-black/[0.06]"
                  }`}
                >
                  {mat.label}
                </button>
              );
            })}
          </div>

          {/* Bottom row: Metal filter, Sort dropdown, and Layout toggle */}
          <div className="pt-3 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium">
                {filteredProducts.length} CREATIONS FOUND
              </span>
              
              <div className="flex items-center gap-2">
                <span className="text-[10px] tracking-[0.15em] uppercase text-[#77736D]">Finish:</span>
                <select
                  value={selectedMetal}
                  onChange={(e) => setSelectedMetal(e.target.value)}
                  className="bg-transparent border border-black/[0.1] text-xs py-1 px-3 uppercase tracking-wider text-[#111111] focus:outline-none cursor-pointer"
                >
                  <option value="all">All Finishes</option>
                  <option value="antique">Antique Gold Tone</option>
                  <option value="rose">Rose Tone</option>
                  <option value="rhodium">Rhodium Silver Tone</option>
                  <option value="polki">Kundan &amp; Polki</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-6">
              {/* Layout Switcher */}
              <div className="hidden lg:flex items-center gap-2 border-r border-black/10 pr-6">
                <button
                  onClick={() => setCols(2)}
                  className={`p-1.5 transition-colors ${cols === 2 ? "text-black bg-black/5" : "text-black/30 hover:text-black"}`}
                >
                  <Grid2X2 className="w-4 h-4 stroke-[1.5]" />
                </button>
                <button
                  onClick={() => setCols(3)}
                  className={`p-1.5 transition-colors ${cols === 3 ? "text-black bg-black/5" : "text-black/30 hover:text-black"}`}
                >
                  <Grid3X3 className="w-4 h-4 stroke-[1.5]" />
                </button>
                <button
                  onClick={() => setCols(4)}
                  className={`p-1.5 transition-colors ${cols === 4 ? "text-black bg-black/5" : "text-black/30 hover:text-black"}`}
                >
                  <LayoutGrid className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>

              {/* Sort By */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] tracking-[0.15em] uppercase text-[#77736D]">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border border-black/[0.1] text-xs py-1 px-3 uppercase tracking-wider text-[#111111] focus:outline-none cursor-pointer"
                >
                  <option value="relevant">Curated Editorial</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 3. PRODUCT GRID */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {loading ? (
          <ProductGridSkeleton cols={cols} />
        ) : filteredProducts.length === 0 ? (
          <ComingSoonState
            selectionLabel={
              [
                selectedCategory !== "all" ? selectedCategory.toUpperCase() : null,
                selectedMaterial !== "all"
                  ? materialsList.find((m) => m.value === selectedMaterial)?.label
                  : null,
                selectedMetal !== "all" ? `${selectedMetal.toUpperCase()} METAL` : null,
                searchTerm.trim() ? `"${searchTerm.trim().toUpperCase()}"` : null,
              ]
                .filter(Boolean)
                .join(" • ") || "ALL ATELIER CREATIONS"
            }
            onReset={
              searchTerm || selectedCategory !== "all" || selectedMaterial !== "all" || selectedMetal !== "all"
                ? () => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                    setSelectedMaterial("all");
                    setSelectedMetal("all");
                  }
                : undefined
            }
            resetLabel="CLEAR FILTERS"
          />
        ) : (
          <div
            className={`grid gap-x-8 gap-y-14 transition-all duration-300 ${
              cols === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : cols === 3
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {filteredProducts.map((p, idx) => {
              const isWishlisted = wishlist.includes(p.id);
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  key={p.id}
                  className="group flex flex-col justify-between"
                >
                  <div className="aspect-[4/5] w-full bg-[#EAE8E3] overflow-hidden relative border border-black/[0.04] mb-5">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                    />

                    {p.images[1] && (
                      <img
                        src={p.images[1]}
                        alt={p.name}
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      />
                    )}

                    <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-2.5 py-1 text-[8px] tracking-[0.25em] uppercase text-[#111111] font-medium border border-black/[0.05]">
                      {p.category}
                    </div>

                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white p-2.5 backdrop-blur-md shadow-xs hover:scale-110 transition-all text-neutral-700"
                      aria-label="Add to Wishlist"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${
                          isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-700 hover:text-black"
                        }`}
                      />
                    </button>

                    <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <Link
                        href={`/products/${p.id}`}
                        className="w-full bg-[#111111]/95 hover:bg-black text-white py-3 text-[10px] tracking-[0.25em] uppercase font-medium flex items-center justify-center gap-2 backdrop-blur-xs transition-colors"
                      >
                        <span>CUSTOMIZE PIECE</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[9px] tracking-[0.2em] uppercase text-[#77736D]">
                        {p.metals.slice(0, 2).join(" • ")}
                      </p>

                      <h3 className="font-serif text-lg text-neutral-900 leading-snug font-light mt-1 group-hover:text-[#77736D] transition-colors">
                        <Link href={`/products/${p.id}`}>
                          {p.name}
                        </Link>
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-black/[0.04] flex items-center justify-between">
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-sm font-medium text-neutral-900 tracking-wide">
                          ₹{p.price.toLocaleString("en-IN")}
                        </span>
                        {p.originalPrice && p.originalPrice > p.price && (
                          <>
                            <span className="text-xs text-[#77736D] line-through font-light">
                              ₹{p.originalPrice.toLocaleString("en-IN")}
                            </span>
                            <span className="text-[9px] tracking-wider uppercase font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5">
                              {p.discountPercent ||
                                Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}
                              % OFF
                            </span>
                          </>
                        )}
                      </div>

                      <span className="text-[10px] tracking-[0.15em] uppercase text-[#77736D] font-light">
                        {p.carats[0]}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}

export default function ProductsCatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center pt-32">
        <p className="text-xs uppercase tracking-[0.25em] text-[#77736D]">Loading Atelier Catalog...</p>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}
